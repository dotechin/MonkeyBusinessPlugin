namespace MonkeyBusinessPlugin.Models;

public sealed class BoosterAutoCraftConfiguration {
	public List<BoosterAutoCraftRule> Rules { get; set; } = [];
	public List<BoosterGemSharingSetting> GemSharing { get; set; } = [];
}

public sealed class BoosterGemSharingSetting {
	public string BotName { get; set; } = string.Empty;
	public bool Enabled { get; set; }
	public string PendingFromBot { get; set; } = string.Empty;
	public uint PendingAmount { get; set; }
	public DateTimeOffset? PendingUntil { get; set; }
}

public sealed class BoosterAutoCraftRule {
	public string BotName { get; set; } = string.Empty;
	public uint AppID { get; set; }
	public string Name { get; set; } = string.Empty;
	public bool Enabled { get; set; }
	public DateTimeOffset? LastCheckedAt { get; set; }
	public string LastResult { get; set; } = string.Empty;
	public DateTimeOffset? LastCraftedAt { get; set; }
	public DateTimeOffset? CooldownUntil { get; set; }
	public uint CraftedCount { get; set; }
}
