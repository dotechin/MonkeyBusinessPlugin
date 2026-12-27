using ArchiSteamFarm.Steam;
using ArchiSteamFarm.Steam.Data;
using MonkeyBusinessPlugin.Models;

namespace MonkeyBusinessPlugin.Services;

public sealed class InventoryService {
	private const ulong GemsClassID = 667924416;
	private const ulong SackOfGemsClassID = 667933237;

	private static readonly IReadOnlyDictionary<string, IReadOnlySet<EAssetType>> ModeMappings = new Dictionary<string, IReadOnlySet<EAssetType>>(StringComparer.OrdinalIgnoreCase) {
		["all"] = new HashSet<EAssetType> { EAssetType.TradingCard, EAssetType.FoilTradingCard, EAssetType.ProfileBackground, EAssetType.Emoticon, EAssetType.BoosterPack },
		["cards"] = new HashSet<EAssetType> { EAssetType.TradingCard, EAssetType.FoilTradingCard },
		["bgs"] = new HashSet<EAssetType> { EAssetType.ProfileBackground },
		["ems"] = new HashSet<EAssetType> { EAssetType.Emoticon },
		["boosters"] = new HashSet<EAssetType> { EAssetType.BoosterPack },
		["bps"] = new HashSet<EAssetType> { EAssetType.BoosterPack }
	};

	public bool TryResolveModes(IEnumerable<string> requestedModes, out HashSet<EAssetType> assetTypes, out List<string> normalizedModes, out List<string> invalidModes) {
		ArgumentNullException.ThrowIfNull(requestedModes);

		assetTypes = [];
		normalizedModes = [];
		invalidModes = [];

		foreach (string mode in requestedModes.SelectMany(static mode => mode.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))) {
			if (!ModeMappings.TryGetValue(mode, out IReadOnlySet<EAssetType>? mappedTypes)) {
				invalidModes.Add(mode);
				continue;
			}

			normalizedModes.Add(mode.ToLowerInvariant());
			assetTypes.UnionWith(mappedTypes);
		}

		if (normalizedModes.Count == 0 && invalidModes.Count == 0) {
			normalizedModes.Add("all");
			assetTypes.UnionWith(ModeMappings["all"]);
		}

		return invalidModes.Count == 0;
	}

	public async Task<InventorySelectionResult> GetUniqueItemsToTransferAsync(Bot sourceBot, Bot targetBot, IReadOnlySet<EAssetType> allowedTypes, IReadOnlySet<AssetMatchKey> whitelistedItems, bool force, uint? gameAppID = null) {
		ArgumentNullException.ThrowIfNull(sourceBot);
		ArgumentNullException.ThrowIfNull(targetBot);
		ArgumentNullException.ThrowIfNull(allowedTypes);
		ArgumentNullException.ThrowIfNull(whitelistedItems);

		HashSet<AssetMatchKey> targetOwnedKeys = [];

		if (!force && (allowedTypes.Count != 1 || !allowedTypes.Contains(EAssetType.BoosterPack))) {
			await foreach (Asset asset in targetBot.ArchiHandler.GetMyInventoryAsync(Asset.SteamAppID, Asset.SteamCommunityContextID)) {
				if (!IsEligibleAsset(asset, allowedTypes, requireTradable: false, gameAppID: gameAppID)) {
					continue;
				}

				targetOwnedKeys.Add(AssetMatchKey.FromAsset(asset));
			}
		}

		HashSet<AssetMatchKey> selectedKeys = [];
		HashSet<AssetMatchKey> whitelistedKeysSeen = [];
		List<Asset> uniqueItems = [];

		await foreach (Asset asset in sourceBot.ArchiHandler.GetMyInventoryAsync(Asset.SteamAppID, Asset.SteamCommunityContextID, tradableOnly: true)) {
			if (!IsEligibleAsset(asset, allowedTypes, requireTradable: true, gameAppID: gameAppID)) {
				continue;
			}

			if (asset.Type == EAssetType.BoosterPack) {
				uniqueItems.Add(new Asset(asset.AppID, asset.ContextID, asset.ClassID, 1, asset.Description?.DeepClone(), asset.AssetID, asset.InstanceID));
				continue;
			}

			AssetMatchKey key = AssetMatchKey.FromAsset(asset);

			if (whitelistedItems.Contains(key)) {
				whitelistedKeysSeen.Add(key);
				continue;
			}

			if (force) {
				uniqueItems.Add(new Asset(asset.AppID, asset.ContextID, asset.ClassID, 1, asset.Description?.DeepClone(), asset.AssetID, asset.InstanceID));
				continue;
			}

			if (targetOwnedKeys.Contains(key) || !selectedKeys.Add(key)) {
				continue;
			}

			uniqueItems.Add(new Asset(asset.AppID, asset.ContextID, asset.ClassID, 1, asset.Description?.DeepClone(), asset.AssetID, asset.InstanceID));
		}

		return new InventorySelectionResult {
			Items = uniqueItems
				.OrderBy(static item => item.RealAppID)
				.ThenBy(static item => item.Type)
				.ThenBy(static item => item.Description?.Name ?? item.Description?.MarketName ?? string.Empty, StringComparer.OrdinalIgnoreCase)
				.ToList(),
			WhitelistedUniqueItemCount = whitelistedKeysSeen.Count
		};
	}

	public async Task<GemTransferSelection> GetGemItemsToTransferAsync(Bot sourceBot, uint amount) {
		ArgumentNullException.ThrowIfNull(sourceBot);

		List<Asset> looseStacks = [];
		List<Asset> sacks = [];
		ulong availableLoose = 0;
		ulong availableSacks = 0;

		await foreach (Asset asset in sourceBot.ArchiHandler.GetMyInventoryAsync(Asset.SteamAppID, Asset.SteamCommunityContextID, tradableOnly: true)) {
			if ((asset.AppID != Asset.SteamAppID) || (asset.ContextID != Asset.SteamCommunityContextID) || !asset.Tradable || (asset.Amount == 0)) {
				continue;
			}

			if (asset.ClassID == GemsClassID) {
				looseStacks.Add(asset);
				availableLoose += asset.Amount;
			} else if (asset.ClassID == SackOfGemsClassID) {
				sacks.Add(asset);
				availableSacks += asset.Amount;
			}
		}

		if (amount == 0) {
			return new GemTransferSelection(false, [], availableLoose, availableSacks);
		}

		ulong remaining = amount;
		List<Asset> items = [];

		foreach (Asset stack in looseStacks.OrderByDescending(static stack => stack.Amount).ThenBy(static stack => stack.AssetID)) {
			if (remaining == 0) {
				break;
			}

			uint take = (uint) Math.Min(remaining, stack.Amount);
			items.Add(CloneAssetWithAmount(stack, take));
			remaining -= take;
		}

		if (remaining > 0) {
			if ((remaining % 1000) != 0) {
				return new GemTransferSelection(false, [], availableLoose, availableSacks);
			}

			ulong sacksNeeded = remaining / 1000;

			foreach (Asset sack in sacks.OrderBy(static sack => sack.AssetID)) {
				if (sacksNeeded == 0) {
					break;
				}

				uint take = (uint) Math.Min(sacksNeeded, sack.Amount);
				items.Add(CloneAssetWithAmount(sack, take));
				sacksNeeded -= take;
			}

			if (sacksNeeded > 0) {
				return new GemTransferSelection(false, [], availableLoose, availableSacks);
			}
		}

		return new GemTransferSelection(true, items, availableLoose, availableSacks);
	}

	private static Asset CloneAssetWithAmount(Asset asset, uint amount) =>
		new(asset.AppID, asset.ContextID, asset.ClassID, amount, asset.Description?.DeepClone(), asset.AssetID, asset.InstanceID);

	private static bool IsEligibleAsset(Asset asset, IReadOnlySet<EAssetType> allowedTypes, bool requireTradable, uint? gameAppID = null) {
		ArgumentNullException.ThrowIfNull(asset);
		ArgumentNullException.ThrowIfNull(allowedTypes);

		return (asset.AppID == Asset.SteamAppID) &&
			(asset.ContextID == Asset.SteamCommunityContextID) &&
			(!requireTradable || asset.Tradable) &&
			!asset.IsSteamPointsShopItem &&
			(asset.RealAppID != 0) &&
			(!gameAppID.HasValue || (asset.RealAppID == gameAppID.Value)) &&
			allowedTypes.Contains(asset.Type);
	}
}

public sealed record GemTransferSelection(bool Success, IReadOnlyList<Asset> Items, ulong AvailableLoose, ulong AvailableSacks);
