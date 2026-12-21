using System.Text.Json;
using ArchiSteamFarm.Core;
using MonkeyTransferPlugin.Models;

namespace MonkeyTransferPlugin.Services;

public sealed class WhitelistService {
	private readonly string whitelistPath;
	private readonly Action<Exception> logWarning;
	private readonly object whitelistLock = new();

	public WhitelistService(string whitelistPath) : this(whitelistPath, static exception => ASF.ArchiLogger.LogGenericWarningException(exception)) { }

	internal WhitelistService(string whitelistPath, Action<Exception> logWarning) {
		ArgumentException.ThrowIfNullOrEmpty(whitelistPath);
		ArgumentNullException.ThrowIfNull(logWarning);
		this.whitelistPath = whitelistPath;
		this.logWarning = logWarning;
	}

	public void Save(WhitelistConfiguration configuration) {
		ArgumentNullException.ThrowIfNull(configuration);

		lock (whitelistLock) {
			JsonPersistence.WriteAtomically(whitelistPath, JsonSerializer.Serialize(configuration, JsonPersistence.WhitelistJsonOptions));
		}
	}

	public WhitelistConfiguration Load() {
		lock (whitelistLock) {
			if (!File.Exists(whitelistPath)) {
				return new WhitelistConfiguration();
			}

			try {
				string whitelistJson = File.ReadAllText(whitelistPath);
				WhitelistConfiguration? config = JsonSerializer.Deserialize<WhitelistConfiguration>(whitelistJson, JsonPersistence.WhitelistJsonOptions);

				if ((config == null) || (config.Entries is null) || config.Entries.Any(static entry => entry is null)) {
					throw new JsonException("Whitelist configuration must contain a non-null entries list with no null entries.");
				}

				return config;
			} catch (Exception exception) {
				logWarning(exception);
				JsonPersistence.BackupCorruptFile(whitelistPath);
				return new WhitelistConfiguration();
			}
		}
	}
}
