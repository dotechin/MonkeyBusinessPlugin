using System.Text;
using System.Text.Json;
using ArchiSteamFarm.Core;

namespace MonkeyBusinessPlugin.Services;

public sealed class PanelDataService {
	private const int MaxBytes = 4 * 1024 * 1024;
	private readonly string panelDataPath;
	private readonly Action<Exception> logWarning;
	private readonly object panelDataLock = new();

	public PanelDataService(string panelDataPath) : this(panelDataPath, static exception => ASF.ArchiLogger.LogGenericWarningException(exception)) { }

	internal PanelDataService(string panelDataPath, Action<Exception> logWarning) {
		ArgumentException.ThrowIfNullOrEmpty(panelDataPath);
		ArgumentNullException.ThrowIfNull(logWarning);
		this.panelDataPath = panelDataPath;
		this.logWarning = logWarning;
	}

	public string Load() {
		lock (panelDataLock) {
			if (!File.Exists(panelDataPath)) {
				return "{}";
			}

			try {
				string json = File.ReadAllText(panelDataPath);
				using JsonDocument document = JsonDocument.Parse(json);
				if (document.RootElement.ValueKind != JsonValueKind.Object) {
					throw new JsonException("Panel data must be a JSON object.");
				}

				return json;
			} catch (Exception exception) when (exception is JsonException or IOException or UnauthorizedAccessException) {
				logWarning(exception);
				JsonPersistence.BackupCorruptFile(panelDataPath);
				return "{}";
			}
		}
	}

	public void Save(string json) {
		ArgumentNullException.ThrowIfNull(json);

		if (Encoding.UTF8.GetByteCount(json) > MaxBytes) {
			throw new ArgumentException("Panel data is too large.", nameof(json));
		}

		using (JsonDocument document = JsonDocument.Parse(json)) {
			if (document.RootElement.ValueKind != JsonValueKind.Object) {
				throw new JsonException("Panel data must be a JSON object.");
			}
		}

		lock (panelDataLock) {
			JsonPersistence.WriteAtomically(panelDataPath, json);
		}
	}
}
