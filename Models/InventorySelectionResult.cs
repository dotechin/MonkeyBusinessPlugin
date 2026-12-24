using ArchiSteamFarm.Steam.Data;

namespace MonkeyBusinessPlugin.Models;

public sealed class InventorySelectionResult {
	public required IReadOnlyList<Asset> Items { get; init; }
	public required int WhitelistedUniqueItemCount { get; init; }
}
