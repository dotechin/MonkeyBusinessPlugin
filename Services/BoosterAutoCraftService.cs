using System.Text.Json;
using ArchiSteamFarm.Core;
using MonkeyBusinessPlugin.Models;

namespace MonkeyBusinessPlugin.Services;

public sealed class BoosterAutoCraftService {
	private readonly string path;
	private readonly object gate = new();

	public BoosterAutoCraftService(string path) {
		ArgumentException.ThrowIfNullOrEmpty(path);
		this.path = path;
	}

	public BoosterAutoCraftConfiguration Load() {
		lock (gate) {
			return LoadUnsafe();
		}
	}

	internal bool SetBotEnabled(string botName, bool enabled) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			List<BoosterAutoCraftRule> rules = configuration.Rules.Where(rule => rule.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase)).ToList();

			if (rules.Count == 0) {
				return false;
			}

			foreach (BoosterAutoCraftRule rule in rules) {
				rule.Enabled = enabled;
			}

			SaveUnsafe(configuration);
			return true;
		}
	}

	internal (bool Added, bool BotEnabled) AddRule(string botName, uint appID, string name) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			bool botEnabled = configuration.Rules.Any(rule => rule.Enabled && rule.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));
			BoosterAutoCraftRule? existing = configuration.Rules.FirstOrDefault(rule => rule.AppID == appID && rule.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));

			if (existing != null) {
				if (!string.IsNullOrEmpty(name)) {
					existing.Name = name;
				}

				SaveUnsafe(configuration);
				return (false, existing.Enabled);
			}

			configuration.Rules.Add(new BoosterAutoCraftRule {
				BotName = botName,
				AppID = appID,
				Name = name,
				Enabled = botEnabled
			});
			SaveUnsafe(configuration);
			return (true, botEnabled);
		}
	}

	internal bool RemoveRule(string botName, uint appID) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			BoosterAutoCraftRule? existing = configuration.Rules.FirstOrDefault(rule => rule.AppID == appID && rule.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));

			if (existing == null) {
				return false;
			}

			configuration.Rules.Remove(existing);
			SaveUnsafe(configuration);
			return true;
		}
	}

	internal BoosterGemSharingSetting? GetGemSharingSetting(string botName) {
		lock (gate) {
			return CloneGemSharing(FindGemSharing(LoadUnsafe(), botName));
		}
	}

	internal void SetGemSharingEnabled(string botName, bool enabled) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			BoosterGemSharingSetting setting = FindOrAddGemSharing(configuration, botName);
			setting.Enabled = enabled;

			if (!enabled) {
				ClearPending(setting);
			}

			SaveUnsafe(configuration);
		}
	}

	internal void SetPendingGemShare(string botName, string donorName, uint amount, DateTimeOffset until) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			BoosterGemSharingSetting setting = FindOrAddGemSharing(configuration, botName);
			setting.PendingFromBot = donorName;
			setting.PendingAmount = amount;
			setting.PendingUntil = until;
			SaveUnsafe(configuration);
		}
	}

	internal void ClearPendingGemShare(string botName) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			BoosterGemSharingSetting? setting = FindGemSharing(configuration, botName);

			if ((setting == null) || (string.IsNullOrEmpty(setting.PendingFromBot) && (setting.PendingAmount == 0) && !setting.PendingUntil.HasValue)) {
				return;
			}

			ClearPending(setting);
			SaveUnsafe(configuration);
		}
	}

	internal bool SetCooldown(string botName, uint appID, DateTimeOffset until) {
		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			BoosterAutoCraftRule? existing = configuration.Rules.FirstOrDefault(rule => rule.AppID == appID && rule.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));

			if (existing == null) {
				return false;
			}

			if (!existing.CooldownUntil.HasValue || (existing.CooldownUntil.Value < until)) {
				existing.CooldownUntil = until;
				SaveUnsafe(configuration);
			}

			return true;
		}
	}

	internal void RecordRun(string botName, IReadOnlyList<BoosterAutoCraftUpdate> updates) {
		if (updates.Count == 0) {
			return;
		}

		lock (gate) {
			BoosterAutoCraftConfiguration configuration = LoadUnsafe();
			bool changed = false;

			foreach (BoosterAutoCraftUpdate update in updates) {
				BoosterAutoCraftRule? rule = configuration.Rules.FirstOrDefault(candidate =>
					candidate.AppID == update.AppID && candidate.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));

				if (rule == null) {
					continue;
				}

				if (!string.IsNullOrEmpty(update.Name)) {
					rule.Name = update.Name!;
				}

				rule.LastCheckedAt = update.CheckedAt;
				rule.LastResult = update.Result;

				if (update.CooldownUntil.HasValue) {
					rule.CooldownUntil = update.CooldownUntil;
				} else if (rule.CooldownUntil.HasValue && (rule.CooldownUntil.Value <= update.CheckedAt)) {
					rule.CooldownUntil = null;
				}

				if (update.Crafted) {
					rule.CraftedCount++;
					rule.LastCraftedAt = update.CheckedAt;
				}

				changed = true;
			}

			if (changed) {
				SaveUnsafe(configuration);
			}
		}
	}

	private static BoosterGemSharingSetting? FindGemSharing(BoosterAutoCraftConfiguration configuration, string botName) =>
		configuration.GemSharing.FirstOrDefault(setting => setting.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));

	private static BoosterGemSharingSetting FindOrAddGemSharing(BoosterAutoCraftConfiguration configuration, string botName) {
		BoosterGemSharingSetting? existing = FindGemSharing(configuration, botName);

		if (existing != null) {
			return existing;
		}

		BoosterGemSharingSetting setting = new() { BotName = botName };
		configuration.GemSharing.Add(setting);
		return setting;
	}

	private static BoosterGemSharingSetting? CloneGemSharing(BoosterGemSharingSetting? setting) => setting == null ? null : new BoosterGemSharingSetting {
		BotName = setting.BotName,
		Enabled = setting.Enabled,
		PendingFromBot = setting.PendingFromBot,
		PendingAmount = setting.PendingAmount,
		PendingUntil = setting.PendingUntil
	};

	private static void ClearPending(BoosterGemSharingSetting setting) {
		setting.PendingFromBot = string.Empty;
		setting.PendingAmount = 0;
		setting.PendingUntil = null;
	}

	private BoosterAutoCraftConfiguration LoadUnsafe() {
		if (!File.Exists(path)) {
			return new BoosterAutoCraftConfiguration();
		}

		try {
			string json = File.ReadAllText(path);
			BoosterAutoCraftConfiguration? configuration = JsonSerializer.Deserialize<BoosterAutoCraftConfiguration>(json, JsonPersistence.JsonOptions);
			return configuration ?? new BoosterAutoCraftConfiguration();
		} catch (Exception exception) when (exception is JsonException or IOException or UnauthorizedAccessException) {
			ASF.ArchiLogger.LogGenericWarningException(exception);
			JsonPersistence.BackupCorruptFile(path);
			return new BoosterAutoCraftConfiguration();
		}
	}

	private void SaveUnsafe(BoosterAutoCraftConfiguration configuration) {
		JsonPersistence.WriteAtomically(path, JsonSerializer.Serialize(configuration, JsonPersistence.JsonOptions));
	}
}

internal sealed record BoosterAutoCraftUpdate(uint AppID, string? Name, string Result, bool Crafted, DateTimeOffset CheckedAt, DateTimeOffset? CooldownUntil = null);
