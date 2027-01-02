# Anycubic Cloud

[Deutsch](README.md) | [English](README.en.md)

[![Latest release](https://img.shields.io/github/v/release/ljschmitt/hass-anycubic_cloud_v3?label=release)](https://github.com/ljschmitt/hass-anycubic_cloud_v3/releases/latest)
[![GitHub stars](https://img.shields.io/github/stars/ljschmitt/hass-anycubic_cloud_v3)](https://github.com/ljschmitt/hass-anycubic_cloud_v3/stargazers)
[![License: GPL-3.0](https://img.shields.io/github/license/ljschmitt/hass-anycubic_cloud_v3)](LICENSE)

[![In HACS oeffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ljschmitt&repository=hass-anycubic_cloud_v3&category=integration)

Home-Assistant-Integration fuer Anycubic-Cloud-Drucker mit Statussensoren, MQTT-Echtzeitupdates, Druck- und Dateifunktionen, ACE-/Materialverwaltung und optionaler Kameraansicht.

> **Inoffizielles Community-Projekt.** Diese Integration läuft in Home Assistant. Sie wird unabhängig von Anycubic entwickelt und betreut. Sie verändert weder die Druckerfirmware noch die Anycubic-App oder den Slicer. Prüfe vor der Einrichtung die [Nutzungsbedingungen von Anycubic](https://www.anycubic.com/en/termsService) und die [Hinweise zum Cloud-Zugriff](#cloud-zugriff).

**0.5.7-beta.6 (Testversion) – Cloud-Upload [#58](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/58#issuecomment-8283838284).** Beim Drucken mit Speicherung in der Cloud ordnet die Integration den Upload anhand der bestätigten Datei-ID zu. Sie wartet bis zu 30 Sekunden auf passende Projektdaten und gegebenenfalls die Materialzuordnung. Bleiben die Daten aus, wird kein Druck angefordert. Prüfe vor einem weiteren Upload die Cloud-Bibliothek.

Bei fehlender Auftragsbestätigung wird der Druckstart nicht automatisch wiederholt. Prüfe in diesem Fall zuerst den Drucker. Aktualisiere die Integration nach Abschluss laufender Drucke über Marketplace und starte Home Assistant neu. Die Card ist enthalten.

**0.5.7-beta.5 (Testversion) – Bettnivellierung in Panel und Card.** Bei „Leveling“ bleiben die Druckdetails auch dann sichtbar, wenn „Immer anzeigen“ ausgeschaltet ist. Der Punkt ist wie beim Vorheizen gelb. Die Zeitgeber laufen bei gültigen Werten weiter. Das gilt für alle Modelle, die „Leveling“ melden. Der Wechsel zurück zu „Preheating“ oder weiter zu „Printing“ klappt die Anzeige nicht mehr ein. Die Einstellung zur automatischen Nivellierung beim Druckstart bleibt unverändert.

Nach Abschluss laufender Drucke die Integration über Marketplace aktualisieren und Home Assistant neu starten. Die enthaltene Card wird dabei aktualisiert. Wer das eigenständige Modul nutzt, aktualisiert anschließend die [separate Card auf 0.5.7-beta.5](https://github.com/ljschmitt/hass-anycubic_card/releases/tag/v0.5.7-beta.5). Bei Bedarf das Dashboard neu laden.

**0.5.7-beta.4 (Testversion) – Leerlaufanzeige in Panel und Card.** Ist der Drucker online und verfügbar, fehlt der Auftragsstatus und ist kein laufender oder pausierter Auftrag gemeldet, erscheint „Bereit“ mit grünem Punkt. Ein gemeldeter Auftragsstatus wie „Finished“ bleibt sichtbar. Fehlende Temperatur-, Projekt-, Schicht- und Lüfterwerte erscheinen als Strich. Echte Nullwerte bleiben erhalten. Die Anzeige ändert keine Sensorwerte oder Druckbefehle.

In Marketplace die Integration aktualisieren und Home Assistant neu starten. Die enthaltene Card wird mitgeliefert. Wer das eigenständige Modul nutzt, aktualisiert zusätzlich die [separate Card auf 0.5.7-beta.4](https://github.com/ljschmitt/hass-anycubic_card/releases/tag/v0.5.7-beta.4). Bei einer veralteten Anzeige die Dashboard-Seite neu laden. Bestehende Einstellungen und Entity-IDs bleiben erhalten.

**0.5.7-beta.3 (Testversion) – Cloud-Anmeldung und MQTT.** Die Integration prüft bei der erneuten Anmeldung und Druckerauswahl, ob das Konto zum Eintrag passt. Bei einer Abweichung bleibt der bisherige Eintrag erhalten. Verwende dann das ursprüngliche Konto. Bei zu vielen Anfragen bitte warten. Ein zeitweise nicht erreichbarer Dienst erfordert keinen neuen Token.

Die Integration verwendet den alten gemeinsamen Sitzungsspeicher nicht mehr. Eine vorhandene Datei aus früheren Versionen kann auf der Installation und in Backups verbleiben. Behandle sie wie andere Zugangsdaten. Die einmalige Übergabe beim Neuladen bleibt auf das Konto beschränkt. Protokolle und Diagnosen geben weniger Daten aus. Für lokale und USB-Dateilisten sowie gezielte ACE-Abfragen wartet die Integration auf bestätigte MQTT-Abonnements. Die Cloud-Abfragen über HTTP bleiben auch bei einem MQTT-Ausfall möglich.

Die mitgelieferten Cloud-Zugangswerte und das TLS-Schlüsselpaar bleiben unverändert. Die Weitergabefrage ist offen, siehe [Cloud-Zugriff](#cloud-zugriff). Über Marketplace die Integration aktualisieren und Home Assistant neu starten. Bestehende Konten und Drucker beibehalten. Die separate Dashboard-Karte **0.5.7-beta.2** bleibt kompatibel. Für diese Beta ist kein separates Kartenupdate erforderlich.

**0.5.7-beta.2 (Testversion) – Offline-Anzeige:** Panel und Card zeigen bei fehlenden, unbekannten oder ungültigen Fortschritts- und Zeitwerten `-` statt `NaN`, `invalid duration` oder erfundener Nullwerte. Gültige 0 % und 0 Sekunden bleiben sichtbar. Die Animation bleibt bei fehlendem Fortschritt an einer endlichen Grundposition. Zeitgeber starten erst mit gültigen Daten und laufen nach einer Unterbrechung wieder an. ACE-Zuordnung, Entity-IDs, Karteneinstellungen, Platte und Düse bleiben unverändert. Integration und enthaltene/optionale Card: 0.5.7-beta.2. Nach der Installation über Marketplace Home Assistant neu starten.

**0.5.7-beta.1 (Testversion)** übernimmt [PR #58](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/58): optionale Druckstart-Einstellungen für Nivellierung, KI-Erkennung, Flow-Kalibrierung, Vibrationskompensation und Zeitraffer sowie den Upload-Fix für skalare Filamentmengen. Ohne explizite Auswahl bleiben die bisherigen Task-Standardwerte erhalten. Lokale/USB-Druckvorbereitungen werden beim Druckerwechsel einschließlich laufender Anfragen verworfen; verspätete Antworten beeinflussen keinen neuen Dialog. ACE-Zuordnung, Entity-IDs, Karteneinstellungen, Platte und Düse bleiben erhalten. Die Wirkung neuer Optionen hängt von Modell und Firmware ab und ist nicht durch einen Testdruck bestätigt. Integration und passende enthaltene/optionale Card: 0.5.7-beta.1. Zum Testen die Beta in Marketplace auswählen und HA nach der Installation neu starten. [Projektwebsite](https://schmittapps.de/anycubic_ha_cloud/).

**0.5.6 stabil** ergaenzt die erneute Anmeldung um eine einmalige Uebergabe der bereits geprueften Cloud-Sitzung an denselben Kontoeintrag. Anycubic kann einen sofortigen zweiten Token-Austausch beim Neustart mit „Requests are too frequent“ ablehnen. Die Uebergabe bleibt nur im Speicher, passt ausschliesslich zu denselben Zugangsdaten und wird beim Start erneut geprueft. Damit wird nach der Erfolgsmeldung kein zweiter Login ausgeloest; ungueltige Anmeldungen bleiben Fehler. Druckerauswahl, Entity-IDs, Karteneinstellungen sowie Platte und Duese bleiben erhalten. Integration, Panel und enthaltene/optionale separate Card sind auf 0.5.6 abgestimmt. Aktualisiere ueber Marketplace und starte HA neu.

**0.5.5 stabil** laedt den bestehenden Kontoeintrag nach erfolgreicher erneuter Token-Eingabe immer neu, auch wenn der gueltige Token bereits unveraendert gespeichert war. Damit bleibt die Verbindung nach „falscher Token → richtiger Token“ nicht trotz Erfolgsmeldung im Fehlerzustand. Druckerauswahl, Entity-IDs, Karteneinstellungen sowie Platte und Duese bleiben erhalten. Optionsaenderungen verwenden den nativen HA-Reload ohne doppelten Listener. Integration, Panel und enthaltene/optionale separate Card sind auf 0.5.5 abgestimmt. Aktualisiere ueber Marketplace und starte HA neu.

**0.5.4 stabil** beseitigt die DeviceInfo-Warnung beim Registrieren der Anycubic-3D-Drucker unter HA 2026.12 und laedt das Agora-Kamera-SDK erst beim Oeffnen einer passenden Cloudkamera. Das SDK wird als separate Datei von der Integration mitgeliefert; es wird kein externer Download im Browser benoetigt. Die normale Karten- und Panelansicht initialisiert keine Agora-Kamera. Auf HTTP bleibt die Meldung zum erforderlichen sicheren Kontext beim tatsaechlichen Agora-Kamerastart erhalten; Kobra-2-Max/Kinesis und lokale Kameras behalten ihren bisherigen Weg. Integration, Panel und enthaltene/optionale separate Card sind auf 0.5.4 abgestimmt. Bestehende Entity-IDs, Karteneinstellungen, Materialzuordnungen sowie Platte und Duese bleiben erhalten. Aktualisiere ueber Marketplace und starte HA neu.

**0.5.3 stabil** korrigiert die gesendeten Druckindizes beim **Kobra X ohne externe ACE** ([#52](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/52)): Spulen 1–4 werden als `ams_index` 0–3 gesendet. Die internen Regalindizes -4 bis -1 bleiben fuer die Auswahl der richtigen Farbe und des Materials erhalten. Version 0.5.2 hatte diese internen Indizes unveraendert gesendet; ein Melder beobachtete damit bei -4 einen Druckabbruch mit Code 10111 und bestaetigte mit 0–3 zwei vollstaendige Zweifarbdrucke. Die Korrektur gilt ausschliesslich ohne externe ACE. Mit ACE bleiben interne Spulen 1–3, erste ACE 4–7, zweite ACE 8–11 und die reservierte Zuleitung unveraendert. Andere Druckermodelle behalten ihre bisherige Zuordnung. Regressionstests pruefen fertige Druckbefehle, Farben, Materialien, wiederholte Zuweisungen und Cloud-/Upload-/Lokal-/USB-Druck. Der Melder hat Cloud-Druckstarts mit allen vier Rack-Slots (1+4 und 2+3) unter 0.5.3 ohne Fehler 10111 bestaetigt. Integration, Panel und optionale separate Card werden gemeinsam als 0.5.3 veroeffentlicht; bestehende Karten und Einstellungen bleiben erhalten. Aktualisiere ueber Marketplace und starte Home Assistant neu.

**0.5.1 stabil** bündelt die Slicer-Anmelde- und Kopierhilfen aus #48/#49, die automatische ACE-Aktualisierung aus #45 und die Kobra-2-Max-Kamerakorrekturen aus der 0.5.1-Betaserie. Unbekannte Spulenfüllstände werden in Karte und Panel ausgeblendet. MQTT, Cloud-Abruf und ACE-Daten wurden nach dem HA-Neustart am Kobra X und Kobra 3 Combo V2 geprüft; hierfür wurde kein Druck- oder Heizzyklus gestartet. Das Kobra-2-Max-Livebild wurde vom Melder bestätigt; die Rückmeldung zum automatischen Neuversuch beim ersten Kamerastart steht noch aus (#31).

**Hilf mit, weitere Drucker und Firmware-Versionen zu unterstützen.** Die bebilderte Diagnoseanleitung zeigt, wie du in Home Assistant eine Aufzeichnung startest und den geprüften Abschnitt `data` teilst. Nenne Druckermodell, Firmware, Zubehör und den Ablauf während der Aufzeichnung. [Diagnoseanleitung](https://schmittapps.de/anycubic_ha_cloud/druckerdiagnose.html) · [Deutsche Testdiskussion #43](https://github.com/ljschmitt/hass-anycubic_cloud_v3/discussions/43)

[Beta 0.4.9-beta.4](https://github.com/ljschmitt/hass-anycubic_cloud_v3/releases/tag/v0.4.9-beta.4) ergänzt im Seitenleisten-Panel **Anycubic Cloud** den Reiter **Druckstatistik** neben **Hauptansicht** und **Nebenansicht**. Er erscheint, sobald für den ausgewählten Drucker mindestens einer der drei Werte aus der Cloud vorliegt. Die Integration legt dafür die Sensoren **Print Count**, **Total Print Time** und **Total Material Used** an. Der Druckzähler verwendet den Wert aus der Anycubic-Druckerliste. Getestet mit Kobra X und Kobra 3 Combo V2. Bei weiteren Modellen hängt die Anzeige von den gemeldeten Werten ab.

Der Anzeigename lautet ab **0.4.5-beta.1** **Anycubic Cloud**, die optionale Dashboard-Karte **Anycubic Cloud Card**. Zuvor hiessen die Eintraege **Anycubic HA Integration** und **Anycubic Frontend Card**. Repository-Adressen, Integration-Domain `anycubic_ha_integration`, vorhandene Entity-IDs und der Card-Typ `custom:anycubic-card` bleiben erhalten.

**0.4.5** kombiniert die ACE-Trocknungskorrektur aus #23, die Entwickler-Helfer-Bereinigung und die MQTT-Korrekturen aus #10 und dem Kobra-X-Praxistest. Verwende Integration und optionale Dashboard-Card in derselben Version.

Die Integration wurde am 02.11.2026 in den [standardmaessigen HACS-Katalog aufgenommen](https://github.com/hacs/default/pull/8869). Eine bestehende Installation als benutzerdefiniertes Repository kann weiterverwendet werden.

> 🗓️ **Aktuelles Release: 0.5.7-beta.6**
>
> - Kobra X meldet Druckplatte, Duesenmaterial und Durchmesser beim ersten erfolgreichen Cloud-Abruf.
> - Platten- und Duesenauswahl in Home Assistant und der passenden Card fuer den Kobra X im Leerlauf.
> - Zentrierte Vorschauen in Spulengroesse. Die Integration liefert die originalen Slicer-Bilder fuer Panel und Dashboard-Card mit.
> - ACE-2-Pro-Fuellstaende bleiben in HA bei fehlenden verifizierten Daten unbekannt; Karte und Panel zeigen dann keine Fuellstandszeile ([#18](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/18)).
> - Beim Entladen des letzten Kontos werden Aktionen und Seitenleisten-Panel abgemeldet. Beim Neuladen werden sie wieder registriert.
> - Das Power-Symbol zeigt den Zustand der hinterlegten Entitaet.
> - Das Anycubic-Cloud-Panel zeigt Druckanzahl, Gesamtdruckzeit und Filamentverbrauch im Reiter **Druckstatistik**.
> - Nachfüllen verwendet den registrierten ACE-Schalter. Beim Kobra X hat die MQTT-Rückmeldung der ACE Vorrang vor dem älteren Cloud-Wert. Der Trocknungsdialog verweist bei fehlenden Vorgaben auf die Integrationsoptionen.
> - Die Dashboard-Card ist in der Integration enthalten. Die Umstellung ist unter [Frontend-Card](#-frontend-card) beschrieben.
> - Jede ACE 2 Pro mit gültigem Messwert erhält einen eigenen Luftfeuchtigkeitssensor. [Issue #32](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/32)
> - Dashboard-Card und Panel zeigen die gemeldete ACE-Luftfeuchtigkeit direkt neben der ACE-Temperatur an.
>
> **Home Assistant 2026.11.0 / Marketplace** mit der 0.4.5-Beta geprueft. Mindestversion **Home Assistant 2025.10.0**.
> MQTT-Echtzeitupdates benoetigen **Slicer Next (Windows oder macOS)** und dessen **Access-Token**.

➡️ Eigener Fork mit:
- Fehlerkorrekturen
- deutschen Texten
- MQTT-Erweiterungen
- verbessertem MQTT-Fallback bei Verbindungsproblemen

---

## 📚 Inhalt

- [🧵 Kompatible Drucker](#-kompatible-drucker)
- [⚙️ Funktionsweise](#-funktionsweise)
- [🎨 Frontend-Card](#-frontend-card)
- [🖼️ Galerie](#-galerie)
- [🧩 Features](#-features)
- [📷 Kamera / Nebenansicht](#-kamera--nebenansicht)
- [📦 Installation über HACS (empfohlen)](#-installation-über-hacs-empfohlen)
- [🖐️ Manuelle Installation](#-manuelle-installation)
- [⚠️ Sicherheit und Haftung](#️-sicherheit-und-haftung)
- [🔐 Token auslesen (Slicer Next)](#-token-auslesen-slicer-next)
- [🌐 Web-Login (ohne MQTT, nur Polling)](#-web-login-ohne-mqtt-nur-polling)
- [📥 Releases](#-releases)
- [🙌 Mitwirkende](#-mitwirkende)
- [📄 Lizenz](#-lizenz)
- [💬 Feedback / Probleme](#-feedback--probleme)
- [✅ Kompatibilität](#-kompatibilität)

---

## 🧵 Kompatible Drucker

### Getestet / rueckgemeldet

- ✅ Kobra 3 Combo
- Kobra 3 Max + ACE 1 Pro: Basisfunktionen, Spulen-/Trocknungsstatus und Cloudkamera rueckgemeldet; Trocknungssteuerung siehe [#23](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/23) und Hinweis unten.
- ✅ Kobra X (Basisfunktionen; ACE-/Materialanzeige fuer bekannte 4-Farben-Setups verbessert; Kameralicht-Entity getestet)
- ✅ Kobra S1 (Basisfunktionen rueckgemeldet; Kamera und Chamber-Light noch offen)
- ✅ Kobra 2, 2 Max, 2 Pro
- ✅ Photon Mono M5s (Basis)
- ✅ Anycubic M7 Pro (Basis)

### Zum Testen / Rueckmeldung gesucht

- 🧪 Weitere noch nicht bestaetigte Modelle

Wenn du ein noch nicht bestaetigtes Modell testest, bitte Rueckmeldung geben: Wird das Geraet angelegt, welche Entitaeten funktionieren, gibt es MQTT- oder Kamera-Auffaelligkeiten? Bitte keine Tokens, privaten IPs, Seriennummern oder persoenlichen Daten in Issues hochladen.

### Druckerdaten für neue Firmware und Entitäten beitragen

Eine bebilderte Schritt-für-Schritt-Anleitung erklärt den Diagnoseexport und das Teilen des bereinigten Berichts.
[Textanleitung im Repository](docs/druckerdiagnose.md) · [Anleitung auf der Projektwebsite](https://schmittapps.de/anycubic_ha_cloud/druckerdiagnose.html)

Ab **0.4.9-beta.5**: Über das **Zahnrad** des Anycubic-Cloud-Eintrags kannst du **Druckerdiagnose starten** und einen Drucker auswählen.
Warte etwa fünf Minuten. Öffne dann den ausgewählten Drucker unter **Geräte** und wähle unter **Geräte-Informationen**
**Diagnosedaten herunterladen**. Home Assistant ergänzt Systeminformationen und lokale IDs im Dateinamen.
Teile nach der Prüfung den Inhalt des Abschnitts `data` in [deutsche Testdiskussion #43](https://github.com/ljschmitt/hass-anycubic_cloud_v3/discussions/43).
Bei längeren Berichten kannst du diesen Abschnitt als `anycubic-diagnose.json` anhängen.
Der Bericht ist ab dem Start 30 Minuten verfügbar. Die Diagnose im Kontomenü dient der allgemeinen Fehlersuche.

Ab **0.4.9-beta.2** kann ein Administrator pro Anycubic-Konto einen Drucker für eine kurze Aufzeichnung auswählen. Auch Meldungen von Geräten, die bereits funktionieren, helfen dabei, neue Firmware-Felder zu finden.

1. Öffne in Home Assistant **Entwicklerwerkzeuge → Aktionen**. Wähle **Druckerdiagnose starten** und dann das Anycubic-Cloud-Konto und den Drucker.
2. Benutze den Drucker wie gewohnt. Warte möglichst fünf Minuten, damit mindestens ein regulärer Cloud-Abruf stattfinden kann. MQTT-Daten erscheinen, wenn der Drucker in dieser Zeit über eine aktive MQTT-Verbindung meldet.
3. Wähle **Druckerdiagnose exportieren** für dasselbe Gerät. Prüfe die Antwort und teile sie in [deutsche Testdiskussion #43](https://github.com/ljschmitt/hass-anycubic_cloud_v3/discussions/43). Bei längeren Berichten kopierst du die Antwort in eine `.txt`-Datei und ziehst sie in das Kommentarfeld. Nenne Druckermodell, Zubehör und den Ablauf während der Aufzeichnung.

Der Bericht enthält Firmware, Modellcode, registrierte Entitätsschlüssel, Feldpfade und Datentypen sowie freigegebene Messwerte wie Temperaturen oder Feuchtigkeit. Unbekannte Felder erscheinen mit ihrem Datentyp. Der Bericht kommt aus der Aktion **Druckerdiagnose exportieren**. Teile nur diese Antwort. Sie ist bis 30 Minuten nach dem Start abrufbar. Ein erneuter Start für dasselbe Konto ersetzt die vorherige Aufzeichnung.

---

## ⚙️ Funktionsweise

- Cloud-Polling: alle **1 Minute**
- MQTT (Echtzeit): **mehrfach pro Sekunde**
- Erfordert **Slicer Next Token** für MQTT-Zugriff

Unter **Einstellungen → Geräte & Dienste → Anycubic Cloud → Geräte** stehen **Print Count**, **Total Print Time**
und **Total Material Used** bereit, sobald die Cloud für den jeweiligen Drucker einen gültigen Gesamtwert liefert.
Der Druckzähler übernimmt den Wert aus der Anycubic-Druckerliste. Druckzeit und Materialverbrauch werden
als numerische Sensoren aus den Gerätedetails gelesen.
Öffne einen Drucker im Seitenleisten-Panel **Anycubic Cloud**. Oben neben **Hauptansicht** und **Nebenansicht**
erscheint der Reiter **Druckstatistik**, sobald mindestens einer der drei Sensoren einen Wert liefert.
Die Ansicht zeigt die verfügbaren Gesamtwerte und das vorhandene Druckerbild, sofern eines verfügbar ist.
Getestet wurde der Reiter mit Kobra X und Kobra 3 Combo V2. Weitere Modelle können ihn nutzen, wenn Anycubic
für sie gültige Gesamtwerte meldet.

### Optionen beim Druckstart

**Cloud-Upload ab 0.5.7-beta.6 ([#58](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/58)).**
Bei `print_and_upload_save_in_cloud` kann Anycubic die Datei schon anzeigen, während die Projektdaten noch fehlen.
Die Integration sucht die bestätigte Datei-ID und prüft die zugehörigen G-Code-Daten in bis zu fünf Versuchen
innerhalb von maximal 30 Sekunden nach dem Upload. Fehlen die benötigten Daten weiterhin, bleibt die Datei in
der Cloud und es wird kein Druck angefordert. Prüfe vor einem erneuten Upload die Cloud-Bibliothek.
Fehlt nach dem Senden die Auftragsbestätigung, prüfe zuerst den Drucker. Der Start wird bei unklarem Ergebnis
nicht automatisch wiederholt.

Beim Hochladen sowie beim Drucken aus dem internen Speicher oder von USB stehen fünf Optionen
pro Druckauftrag zur Verfügung. In Home Assistant kannst du einzelne Felder unter `data` bei
`print_and_upload_save_in_cloud`, `print_and_upload_no_cloud_save`, `print_file_local` oder
`print_file_udisk` ergänzen. Die Auswahl von Drucker, Datei und Materialschacht bleibt erhalten.

```yaml
auto_leveling: true
ai_detect: true
flow_calibration: true
vibration_compensation: true
camera_timelapse: false
```

Aktiviere nur Funktionen, die Drucker und Firmware unterstützen. KI-Erkennung und Zeitraffer
nutzen die Kamera. Ohne die fünf Felder bleibt die bisherige Anfrage unverändert. KI-Erkennung
und Zeitraffer sind dann aus und die Anfrage enthält keine Vorgaben zur Kalibrierung.
Die Annahme des Auftrags durch die Cloud bestätigt nicht, dass der Drucker alle Schritte ausgeführt hat.

Beim Druckerwechsel wird eine offene lokale/USB-Druckvorbereitung verworfen, auch wenn ihre
Anfrage noch läuft. Datei, Slotzuordnung und Druckoptionen müssen für den neu gewählten Drucker
erneut ausgewählt werden. Verspätete Antworten der vorherigen Anfrage verändern die neue
Vorbereitung nicht. Ein bereits gesendeter Druckauftrag wird dadurch nicht abgebrochen.
Beim erneuten Versuch am selben Drucker bleibt die gewählte ACE-Slotreihenfolge erhalten.

### Druckzeit beim Kobra S1 Max

Ab Version **0.4.4** ist die Druckzeit-Korrektur zu [#17](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/17) enthalten: Beim Kobra S1 Max (Modell 20029) wird die verstrichene Druckzeit in Sekunden gemeldet. Die Integration rechnet ausschliesslich diesen Wert in die weiterhin vom Sensor `job_time_elapsed`, Panel und Dashboard-Card erwarteten Minuten um; Sekunden bleiben als Nachkommastellen erhalten. Beispielsweise werden `2601` Sekunden als `43.35` Minuten und damit als 43 Minuten 21 Sekunden angezeigt.

Cloud-Polling und MQTT verwenden dieselbe Umrechnung, ohne die Rohwerte zu veraendern oder mehrfach zu teilen. Die Restzeit bleibt in Minuten und die daraus berechnete ETA unveraendert. Andere Druckermodelle behalten die bisherige Verarbeitung; es gibt keine automatische Einheitenschaetzung anhand der Druckdauer oder des Fortschritts. Bestehende Entity-IDs und die Card muessen dafuer nicht geaendert werden. Die Korrektur ist automatisiert geprueft; die Bestaetigung am betroffenen S1 Max steht noch aus.

Hintergrund: Neben dem Fehlerbericht dokumentiert eine [Messung am S1 Max](https://github.com/chrisfore/anycubic_ha_local/blob/376bf5546ce9cfbc1f8d52e8f14685e08ae7d051/research/PROTOCOL-VALIDATED.md#info-report-data-master-object) verstrichene Sekunden bei weiterhin minutenbasierter Restzeit. Diese Ausnahme wird nicht auf andere Modelle uebertragen.

### MQTT-Berichte neuerer Firmware (0.4.5)

Die Integration behandelt die in [#10](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/10) und in Logs beobachteten Vorbereitungsphasen, darunter `nozzle_purging`, `nozzle_cooling_off` und `hotbed_cooling_off`. Ein laufender Druck bleibt aktiv. Vorbereitende Phasen verwenden den bestehenden Status `Preheating`. Erst die ausdrueckliche Fertig-/Abbruchmeldung beendet den Auftrag. Verspaetete Phasenmeldungen lassen einen bereits beendeten Auftrag abgeschlossen.

Ein Kobra-X-Testdruck mit Firmware 2.0.2.2 zeigte zusaetzlich `print/start/auto_leveling` und Meldungen fuer Schneiden, Entladen und Zufuehren beim Filamentwechsel. Die Integration behandelt sie als Teil des Druckablaufs. Meldet die Cloud `leveling`, bleibt `job_in_progress` waehrend des Nivellierens aktiv. Die Cloud-Codes `19`, `27`, `29` und `30` werden beim beschaeftigten Kobra X vor der ersten Schicht und bei 0 % als Vorbereitung angezeigt. Bei den Codes `19` und `26` waehrend eines laufenden Filamentwechsels bleibt der Druck aktiv. Der Rohcode bleibt in `current_status` sichtbar.

Luefterantworten mit `action: query` aktualisieren dieselben Werte wie bisherige `auto`-Berichte. Bekannte `extrudeControl/getInfo`- und neue `extfilbox`-Metadaten werden erkannt; daraus werden keine Materialspulen, Slotzuordnungen oder mehrdeutigen Zieltemperaturen geraten. Fehlt bei `feedFilament` das optionale `feed_status`, bleibt der zuletzt bekannte Status erhalten. Unbekannte Felder werden weiterhin gemeldet. `video/startCapture/pushFailed` bleibt ein echter Kamerafehler mit Hersteller-Code und wird nicht als Erfolg verschluckt.

Der Kobra X absolvierte mit der Beta einen vollstaendigen Druck bis zum Abkuehlen und bestaetigte einen aus Home Assistant ausgeloesten ACE-Stop. Die beobachteten Parserfehler wurden mit Regressionstests nachgestellt und behoben. Rueckmeldungen zu Preset-Anzeige, Start, Status und Stop am S1 Max und Kobra 3 Max sind weiterhin willkommen. Bei zwei ACEs bitte auch pruefen, ob die jeweils andere weiterlaeuft. Neue Meldungen vor dem Teilen bereinigen.

### Home-Assistant-Kompatibilitaet: DeviceInfo

Die Warnung `DeviceInfo.keys()` betrifft die Registrierung der Anycubic-3D-Drucker, nicht Papierdrucker oder deren Druckauftraege. Home Assistant 2026.12 meldet den alten Dictionary-Zugriff als veraltet; ab 2027.12 entfaellt er. Ab 0.5.4 verwendet die Integration auf aktuellen HA-Versionen `async_get_or_create_from_info` und behaelt fuer aeltere unterstuetzte Versionen den bisherigen Dictionary-Pfad. Geraete- und Entity-IDs, Druckerzuordnung, Platten- und Dueseneinstellungen bleiben erhalten.

### Hardware-Diagnose und Firmware-Meldungen beim Kobra X

Ab **0.4.6-beta.1** erscheinen **Build Plate Type**, **Nozzle Diameter** und **Nozzle Material** unter den Diagnose-Entitaeten, sobald der Drucker die jeweiligen MQTT-Werte meldet. Beim Kobra X stehen die Plattencodes `1`, `2` und `3` fuer texturierte PEI-, glatte Transfer- und Niedertemperatur-Platten. Die Duesenmaterial-Codes `1` und `2` stehen fuer Messing und gehaerteten Stahl. Die Zuordnungen gelten fuer den Kobra X. Unbekannte Codes bleiben im Attribut `material_code` sichtbar. Der Duesendurchmesser wird in Millimetern angezeigt, einschliesslich Werten wie 0,25 mm.

In der ausgeklappten Druckeransicht unter den Statuswerten zeigen das integrierte Panel und die passende Dashboard-Card die gemeldete Druckplatte und Duese an. Eintraege ohne gemeldete Werte werden ausgeblendet.

Ab **0.4.6** liefert die Integration die originalen Slicer-Bilder fuer Druckplatte und Duese mit. Das Anycubic-Cloud-Panel und die passende Dashboard-Card zeigen sie automatisch und zentriert in Spulengroesse an. Die Card kann mit `hardwareImagePath` weiterhin eigene Bilder bevorzugen. [Bilder in der Dashboard-Card](https://github.com/ljschmitt/hass-anycubic_card/tree/v0.4.6#optional-local-hardware-images)

Seit [0.4.7](CHANGELOG.md#047) meldet die Integration die gemeinsamen Aktionen und das Seitenleisten-Panel ab, sobald das letzte Anycubic-Cloud-Konto entladen wurde. Beim Neuladen eines Kontos registriert Home Assistant beides erneut.

Ab **0.4.6-beta.2** liest die Integration die Hardwarewerte des erreichbaren Kobra X beim ersten Abruf ueber die Cloud. Tippe in der ausgeklappten Card auf den Plattentyp oder oeffne **Build Plate Selection** unter **Einstellungen → Geraete & Dienste → Anycubic Cloud → Kobra X → Konfiguration**. Die Auswahl erscheint fuer unterstuetzte Drucker und ist im Leerlauf bedienbar. Waehle die tatsaechlich montierte Platte. Nach einem Wechsel empfiehlt Anycubic eine Bettnivellierung. Die Anzeige uebernimmt den neuen Wert nach Bestaetigung durch den Cloud-Abruf.

Ab **0.4.6-beta.3** gibt es zusaetzlich **Nozzle Selection** fuer den Kobra X. Verfuegbar sind Messing (0,2, 0,25, 0,4, 0,6 und 0,8 mm) und gehaerteter Stahl (0,4, 0,6 und 0,8 mm). Waehle die montierte Duese. Anycubic empfiehlt nach einem Duesenwechsel PID-Tuning und Bettnivellierung.

Bei verfuegbaren Bildern zeigt die Uebersicht nur die Vorschaubilder. Ohne Bild bleibt die Bezeichnung sichtbar. Ein Klick auf die Druckplatte oder Duese oeffnet die Auswahl mit Namen und den vorhandenen Bildern. Erst **Uebernehmen** sendet die Aenderung. Die Integration liest den Wert zur Bestaetigung zurueck.

Der letzte Kalibrierstatus aus `calibration/getInfo` erscheint als Diagnoseattribut in **Current Status**. Firmware-Berichte aktualisieren die vorhandene Update-Entitaet, einschliesslich gemeldetem Schritt und Fortschritt. Temperaturantworten aktualisieren die vorhandenen Sensoren. Erfolgreiche Datei- und Vorschau-Antworten werden als Bestaetigungen verarbeitet und lassen die Dateiliste erhalten.

---

## 🎨 Frontend-Card

Die Integration stellt die Dashboard-Card unter `/anycubic-cloud-card.js` bereit. Unter **Einstellungen → Dashboards → ⋮ → Ressourcen** kannst du sie als **JavaScript-Modul** hinzufügen. Das Seitenleisten-Panel **Anycubic Cloud** ist ebenfalls Teil der Integration.

Seit Version **0.5.0** stehen die ACE-Temperatur und die gemeldete Luftfeuchtigkeit in der Dashboard-Card und im Panel direkt über den Spulen der jeweiligen ACE. Meldet die ACE keine Luftfeuchtigkeit, bleibt dieser Wert ausgeblendet.

Bei einem bestehenden Dashboard öffne die Ressource für `anycubic-card.js` und ersetze ihre URL durch `/anycubic-cloud-card.js`. Entferne gegebenenfalls weitere Einträge für dieselbe Card und lade das Dashboard neu. Die Karten verwenden weiterhin `custom:anycubic-card` und ihre gespeicherten Einstellungen. Sobald sie über die integrierte Ressource laden, kannst du das separate Card-Paket in HACS entfernen. Bei YAML-Ressourcen ändere die URL unter `lovelace.resources` und behalte `type: module` bei.

Ab [0.4.8](CHANGELOG.md#048) zeigt das Power-Symbol den Zustand der ueber `powerEntityId` hinterlegten Entitaet. **An** verwendet die Erfolgsfarbe des Themes, **Aus** erscheint als Ring. **Unbekannt** und **Nicht verfuegbar** werden neutral dargestellt. Der Tooltip nennt den von Home Assistant gemeldeten Zustand.

### Entity-IDs und externe Karten

Home Assistant kann Entity-IDs aus lokalisierten Anzeigenamen erzeugen. Dadurch konnten auf deutsch eingestellten Systemen z. B. Entity-IDs mit deutschen Begriffen entstehen, waehrend externe Dashboard-Karten haeufig englische Standardnamen erwarten.

Ab Version **0.2.5** schlagen neue Anycubic-Entities stabile englische Entity-IDs vor. Entity-Anzeigenamen bleiben ebenfalls Englisch und orientieren sich an den vom Anycubic-/Dashboard-Card-Umfeld erwarteten Namen. Deutsche Uebersetzungen werden fuer Konfiguration, Services, Panel-/Card-UI und Dokumentation verwendet, aber nicht fuer Entity-Namen.

Ab Version **0.2.6** bleiben die Print-Button-Entity-IDs bewusst beim vom Dashboard-Plugin erwarteten Format `pause_print`, `resume_print` und `cancel_print`. Die Sensor-Kompatibilitaet bleibt davon unberuehrt.

Bestehende Entity-IDs werden bewusst **nicht automatisch** umbenannt, weil das vorhandene Dashboards, Automationen oder Skripte brechen koennte. Wer bestehende lokalisierte Entity-IDs auf die stabilen englischen Namen umstellen moechte, kann den Dienst `anycubic_ha_integration.migrate_entity_ids` verwenden:

1. In Home Assistant **Entwicklerwerkzeuge -> Dienste** oeffnen
2. Dienst `anycubic_ha_integration.migrate_entity_ids` auswaehlen
3. Zuerst mit `dry_run: true` ausfuehren und die geplanten Umbenennungen im Home-Assistant-Log pruefen
4. Nur wenn die geplanten Aenderungen passen, erneut mit `dry_run: false` ausfuehren
5. Danach eigene Dashboards, Karten, Automationen und Skripte pruefen

Der Dienst benennt nur Entity-Registry-Eintraege dieser Integration um. Er legt keine Kameras an, loescht keine Entities und veraendert keine persoenlichen Home-Assistant-Einstellungen ausser den bewusst migrierten Entity-IDs.

### Aktiver Slot der primaeren ACE

Der bestehende Sensor `sensor.anycubic_printer_ace_spools` erhaelt ab Version **0.4.3** das zusaetzliche Attribut `loaded_slot`. Es gibt den unveraenderten, **nullbasierten** Cloud-/MQTT-Wert der primaeren ACE zurueck: `0` ist ihr erster Slot, `1` ihr zweiter Slot und `-1` bedeutet, dass kein Slot geladen ist. Ohne primaere ACE ist der Wert `null`. Bei offline befindlichen Druckern kann der letzte bekannte Wert stehen bleiben; er bestaetigt keine aktuelle Filamentbewegung.

Bei mehreren ACE-Geraeten gilt dieses Attribut ausschliesslich fuer die primaere ACE. Beim Kobra X wird das interne Materialregal nicht als primaere ACE gewertet. Die vorhandenen Felder `local_slot`, `slot` und `display_slot` bleiben einsbasiert und unveraendert. Vor einem Zugriff auf `spool_info[loaded_slot]` immer pruefen, ob `loaded_slot` eine Zahl zwischen `0` und der Listenlaenge minus eins ist; insbesondere darf `-1` nicht als letzter Listeneintrag interpretiert werden. Das Attribut benoetigt keine neue Entity und aendert keine Druck-Slotzuordnung.

### Fuellstand der ACE 2 Pro

Ab **0.4.6** enthaelt `spool_info` bei der ACE 2 Pro das Feld `consumables_percent`. Der Wert wird fuer belegte, automatisch erkannte Spulen uebernommen. Manuell konfigurierte, leere oder reservierte Slots und fehlende oder ungueltige Werte ergeben `null`. Ab **0.5.1** zeigen Panel und passende Card die Fuellstandszeile nur bei einem bestaetigten, endlichen Prozentwert zwischen 0 und 100 an. Unbekannte Werte bleiben in den HA-Daten `null` und werden nicht als 0 oder 100 Prozent ausgegeben. Materialname, Farbe und Slot-Bedienung bleiben sichtbar. Das gilt auch fuer die pauschalen 100 Prozent, die der Kobra X bei manuell konfigurierten Slots melden kann. [Ruckmeldungen zu #18](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/18)

---

## 🖼️ Galerie

<img width="300" alt="Anycubic Kobra 3 status panel" src="screenshots/kobra3-1.png">
<img width="300" alt="Anycubic ACE material display" src="screenshots/anycubic-ace-ui.gif">
<img width="300" alt="Anycubic Kobra 2 Pro status card" src="screenshots/kobra2-2.png">
<img width="300" alt="Anycubic print service" src="screenshots/kobra3-print.png">
<img width="200" alt="Anycubic Kobra 2 status card" src="screenshots/kobra2-1.png">

---

## 🧩 Features

- Mehrere Drucker gleichzeitig
- Die Druckerauswahl zeigt nur Geraete dieser Integration; gleichnamige Netzwerkgeraete anderer Integrationen werden nicht als zusaetzliche Drucker aufgefuehrt.
- Druckstart / Pause / Fortsetzen / Abbruch (via Services & UI)
- Vorbereiteter Druckstart aus lokalen und USB-Dateilisten mit farbiger Auswahl aller aktuell geladenen Materialquellen. Beim Kobra X werden Materialregal und ACE gemeinsam angeboten, waehrend die fuer den ACE reservierte Zuleitung nicht als Filamentspule auswaehlbar ist. Die Auswahlreihenfolge wird als Slotzuordnung uebernommen; eine aufklappbare manuelle Slotnummernliste bleibt als Fallback erhalten.
- Die Druckvorbereitung zeigt eine Vorschau, wenn die Anycubic-Projekthistorie fuer denselben Drucker einen exakt passenden Dateinamen mit Bild enthaelt. Ohne sicheren Treffer bleibt der Druck weiterhin moeglich und es wird keine fremde Vorschau geraten.
- Leere lokale und USB-Unterordner werden als leere Ordner angezeigt, auch wenn der Drucker in der MQTT-Antwort kein `records`-Feld mitsendet.
- Bleibt der erste Abruf einer lokalen Dateiliste unbeantwortet, versucht die Integration denselben Ordner einmal erneut abzufragen.
- ACE-Slot-Verwaltung (Farbe, Presets, Services)
- Dateimanager (MQTT benötigt)
- Lokale, USB- und Cloud-Dateilisten stehen mit allen Einträgen in Home Assistant und im Dateimanager zur Verfügung. Der Verlauf speichert den Status und, sofern vorhanden, den Pfad der Liste. Die Dateieinträge selbst sind in der Live-Ansicht verfügbar.
- Sensoren: Temp, Speed, Fan, Job-Fortschritt, Name, Zeit, …
- Firmware-Update-Entitäten
- MQTT-Aktivität automatisch während Druck (oder dauerhaft)
- Frontend-Panel mit Status, Nebenansicht + Dateimanager
- Native Kameralicht-Entity fuer Drucker, die das Anycubic-Kamera-/Lichtkommando unterstuetzen
- Spulen-Trocknung & Materialmanagement (ACE)
- Ab **0.5.1-beta.2** werden ACE-Messwerte nach dem MQTT-Verbindungsaufbau und danach etwa alle fünf Minuten abgefragt, solange MQTT verbunden ist. Die Diagnose-Schaltfläche **Request ACE Info** erlaubt einen manuellen Abruf.
- Konfigurierbarer MQTT-Modus („nur beim Drucken“, dauerhaft, deaktiviert)

---

### ACE-Steuerung und Trocknung (#23)

Die ACE-Steuerung befindet sich in der **Hauptansicht** unter den Materialspulen; die **Nebenansicht** ist fuer die Kamera vorgesehen. In den Integrationsoptionen unter **Trocknungsvorgaben** zuerst Dauer in Minuten und Temperatur in °C speichern. Nur vollstaendig konfigurierte Presets bekommen einen Start-Button. Bei inaktiven Druckern kann die Card eingeklappt sein; `alwaysShow: true` haelt Status und ACE-Steuerung sichtbar.

Der gemeinsame Trocknungsdialog von Panel und Dashboard-Card verwendet die vorhandenen Button-Schluessel `drying_start_preset_1` bis `drying_start_preset_4`. Er loest die tatsaechliche Button-Entity aus der Entity-Registry auf und aktualisiert die Auswahl sofort beim Wechsel zwischen primaerer und sekundaerer ACE. Bestehende Entity-IDs bleiben gueltig.

Sind keine Startvorgaben verfügbar, verlinkt der Dialog zu den Integrationsoptionen. Unter **Trocknungsvorgaben** legst du Dauer und Temperatur an. **Nachfüllen** schaltet die automatische Filamentfortsetzung bei leerer Spule über die registrierte ACE-Entität. Beim Kobra X richtet sich der Befehl an die externe ACE. Home Assistant übernimmt deren MQTT-Rückmeldung auch dann, wenn die Cloud noch den vorherigen Zustand meldet.

Der Stop-Button betrifft jeweils nur die ausgewaehlte ACE. Zuvor konnte der sekundaere Stop-Befehl seine Box-ID verlieren und stattdessen die primaere ACE ansprechen; der primaere Stop-Button konnte beide ACEs stoppen. Der interne API-Aufruf ohne Box-Auswahl behaelt seine Stop-alle-Funktion. Automatisierte Tests pruefen Einzel- und Doppel-ACE sowie Kobra X mit internem Materialregal; eine Funktionsbestaetigung am betroffenen Kobra 3 Max steht noch aus. Panel und separate Dashboard-Card benoetigen fuer den Dialogfix jeweils ein neu gebautes Bundle.

Trocknungsberichte ohne `temp` aktualisieren den Status, die Solltemperatur und die Restzeit. Die zuletzt gemessene Ist-Temperatur bleibt erhalten. Beim Kobra X wird die beobachtete Gesamtdauer in Sekunden auf Minuten umgerechnet. Der letzte aktive MQTT-Bericht bleibt je ACE bis zum Stop oder bis zum Ablauf der gemeldeten Restzeit gueltig, auch wenn die Cloud-Antwort zwischenzeitlich andere Werte liefert. Zwischen den Berichten zaehlt Home Assistant die Restminuten lokal herunter.

## 📷 Kamera / Nebenansicht

Die Nebenansicht bietet standardmaessig den Anycubic-Cloud-Kamerastream des ausgewaehlten Druckers an. Fuer normale Anycubic-Firmware muss dafuer nichts weiter eingerichtet werden.

Der Kamerastream wird bewusst **nicht automatisch im Hintergrund gestartet**. Erst wenn in der Nebenansicht der Play-Button gedrueckt wird, wird die lokale Kameraquelle bzw. die Anycubic-Cloud-Kamerasession angefragt. Beim Stoppen, Verlassen der Ansicht oder Wechsel auf einen anderen Drucker wird der Stream wieder beendet.

Auch die optionale Dashboard-Card kann den Cloudstream nach einem Klick auf die Druckergrafik anzeigen. Dabei wird eine authentifizierte Agora-/WebRTC-Session im Browser gestartet; die Integration legt dafuer keine native Home-Assistant-`camera.*`-Entity an und stellt keine feste RTSP-/MJPEG-URL zum Kopieren bereit. Eine vorhandene lokale Kameraquelle kann dagegen ueber eine [Generic Camera](https://www.home-assistant.io/integrations/generic/)-Entity eingebunden und mit `cameraEntityId` bzw. `cameraEntityIds` zugeordnet werden. Eine alternative Firmware oder Kamera-Bruecke muss den jeweiligen Drucker tatsaechlich unterstuetzen; das ist fuer den Kobra 3 Max hier nicht bestaetigt.

**Kobra 2 Max (20023)**: Beta **0.5.1-beta.2** unterstützt versuchsweise das ältere Cloud-Kameraformat über Amazon Kinesis Video Streams. Öffne die Kamera im Anycubic-Panel oder in der mitgelieferten Dashboard-Card. Das bewegte Livebild und das erneute Öffnen wurden mit **0.5.1-beta.2** am Kobra 2 Max unter Firefox über LAN-HTTP bestätigt. Der erste Versuch konnte nach 20 Sekunden abbrechen. Seit **0.5.1-beta.3** wird nach einem Start-Timeout einmal automatisch eine frische Session angefordert. Die Browserkonsole zeigt bei einem Timeout die ausstehende Verbindungsphase. Seit **0.5.1-beta.2** ignoriert der Viewer leere Kinesis-Nachrichten und gibt bei einem Abbruch die Fehlerkategorie in der Browserkonsole aus. Wenn der Test fehlschlägt, starte vor dem Öffnen eine Druckerdiagnose und teile den geprüften Export und die sichtbare Fehlermeldung. Die Aufzeichnung enthält den Antworttyp und Fehlercode, aber keine Kamera-Zugangsdaten oder Verbindungslinks. [Kameratest in #31](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/31)

Die Card hat derzeit keine Option, die Kameraansicht automatisch als Startansicht zu oeffnen. `alwaysShow: true` zeigt Status und ACE-Bereich dauerhaft an, startet aber keine Kamera. Das automatische Oeffnen der Kamera waere eine eigene Erweiterung.

Bei Druckern mit alternativer Firmware oder lokaler Kamera-Bruecke, z. B. Rinkhals/Moonraker, kann optional pro Drucker eine Home-Assistant-`camera.*`-Entity verwendet werden. Das ueberschreibt nicht die Standardkamera fuer alle Drucker, sondern nur den jeweils gemappten Drucker.

Hinweis zum Anycubic-Cloudstream: Der verschluesselte WebRTC-Stream benoetigt im Browser einen sicheren Kontext, also z. B. HTTPS, Home Assistant Cloud oder localhost. Wenn Home Assistant nur ueber unverschluesseltes HTTP aufgerufen wird, kann der Browser die Kamera blockieren. Eine lokale Home-Assistant-`camera.*`-Entity wird dagegen ueber den Home-Assistant-Kameraproxy geladen und ist deshalb der sauberste Weg fuer lokale Streams.

### Kameralicht

Drucker, die das Anycubic-Kamera-/Lichtkommando unterstuetzen, erhalten eine native Home-Assistant-`light.*`-Entity, z. B. `light.anycubic_printer_camera_light`. Diese Entity schaltet das Kameralicht des Druckers ueber die Anycubic-Cloud-/MQTT-Befehle, so wie es auch im Slicer-Print-Setting angezeigt wird.

Diese native Entity ist nicht dasselbe wie die optionale `lightEntityId` in der externen Dashboard-Card. `lightEntityId` verweist auf eine beliebige vorhandene Home-Assistant-Lichtquelle, z. B. eine Raumlampe. Die native Kameralicht-Entity gehoert dagegen zum Anycubic-Drucker selbst.

Da Anycubic die Lichtfunktion nicht bei jedem Modell gleich in der Funktionsliste deklariert, wird die Entity bei Druckern mit Kamera-/Video-Funktion oder offizieller `VIDEO_LIGHT`-/`BOX_LIGHT`-Funktion angelegt. Wenn ein Drucker den Befehl nicht unterstuetzt oder offline ist, kann das Schalten fehlschlagen oder unverfuegbar bleiben.

Fuer gezielte Modelltests gibt es den Diagnose-Dienst `anycubic_ha_integration.debug_set_light_status`. Er sendet das Anycubic-Lichtkommando mit einem expliziten `light_type` an einen ausgewaehlten Drucker und ist nur fuer kontrollierte Tests gedacht, z. B. wenn geklaert werden muss, welcher Lichtkanal bei einem Modell Kopflicht oder Kameralicht schaltet.

### Integrierte Rinkhals/Moonraker-Webcam als HA-Kamera anlegen

Die integrierte Rinkhals-Webcam wird von Moonraker meist als MJPEG-Stream angeboten:

```text
Snapshot: http://<drucker-ip>:4409/webcam/?action=snapshot
Stream:   http://<drucker-ip>:4409/webcam/?action=stream
```

In Home Assistant:

1. **Einstellungen -> Geraete & Dienste -> Integration hinzufuegen**
2. **MJPEG IP Camera** suchen und auswaehlen
3. Als **MJPEG URL** die Stream-URL eintragen
4. Als **Still Image URL** die Snapshot-URL eintragen
5. Optional einen Namen vergeben, z. B. `Printer Webcam`
6. Nach dem Anlegen die Entity-ID pruefen, z. B. `camera.printer_webcam`

> Hinweis: Wenn beim Einrichten mit **Generic Camera** zwar der Snapshot angezeigt wird, der Stream aber nur laedt, ist das fuer diese Moonraker-URL normal. Die `/webcam/?action=stream`-Adresse ist ein MJPEG-HTTP-Stream und gehoert in Home Assistant zur **MJPEG IP Camera**-Integration. **Generic Camera** ist eher fuer Snapshot plus separate RTSP-/Streaming-Quelle geeignet.

> Wichtig: Nicht die Fluidd-Webcam-Ansicht oder eine go2rtc-Raumkamera-URL eintragen, wenn die integrierte Drucker-Webcam verwendet werden soll. Fuer Rinkhals ist die integrierte Kamera in der Regel der `/webcam/`-Pfad des Druckers.

### Kamera einem bestimmten Drucker zuordnen

Anschliessend wird die Kamera im Anycubic-Panel nur fuer diesen Drucker gemappt. Die Home-Assistant-Bereichs- oder Geraetezuordnung der Kamera reicht dafuer nicht aus; sie dient nur der Home-Assistant-Organisation.

Das Mapping gehoert in die **Panel-Kartenkonfiguration** der Anycubic-Integration:

1. **Einstellungen -> Geraete & Dienste -> Anycubic Cloud**
2. Beim Integrationseintrag **Konfigurieren** auswaehlen
3. **Panel-Kartenkonfiguration** oeffnen
4. Falls dort `null` steht, den Inhalt durch die YAML-Konfiguration ersetzen

Die Drucker-ID fuer den Schluessel kann direkt aus der Anycubic-Panel-URL abgelesen werden. Wenn die URL z. B. so aussieht:

```text
/anycubic_ha_integration/<printer-panel-id>/main
```

dann ist `<printer-panel-id>` der Schluessel fuer `cameraEntityIds`.

Die Kamera-Entity-ID findest du in Home Assistant auf der Kamera-Entity, z. B. `camera.printer_webcam`.

```yaml
cameraEntityIds:
  "<printer-panel-id>": camera.printer_webcam
```

Der Schluessel kann ausserdem die Anycubic-Drucker-ID bzw. Seriennummer sein. Alternativ kann die Home-Assistant-Device-ID des Druckers verwendet werden.

Beispiel mit mehreren Druckern:

```yaml
cameraEntityIds:
  "<first-printer-panel-id>": camera.first_printer_webcam
  "<second-printer-panel-id>": camera.second_printer_webcam
```

Drucker ohne Eintrag in `cameraEntityIds` verwenden weiterhin automatisch den Anycubic-Cloud-Kamerastream.

Fuer einfache Setups mit nur einer Kamera kann weiterhin die bestehende Option `cameraEntityId` verwendet werden. `cameraEntityIds` hat Vorrang und ist fuer mehrere Drucker die empfohlene Variante.

---

## 📦 Installation über HACS (empfohlen)

1. In **HACS** nach **Anycubic Cloud** suchen.
2. Installieren → Home Assistant **neustarten**.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen**.

Falls ein aelterer HACS-Katalog die Integration noch nicht anzeigt, die Repository-Daten neu laden. Als Fallback kann `https://github.com/ljschmitt/hass-anycubic_cloud_v3` weiterhin unter **Custom Repositories** mit Kategorie **Integration** hinzugefuegt werden.

> ⚠️ Wähle als Auth-Methode: **Slicer Next (Windows & macOS)**  
> und füge den **Access-Token** ein (siehe unten).

HACS bietet Updates fuer die durch HACS verwaltete Installation an, unabhaengig davon, ob sie ueber den Standardkatalog oder als Custom Repository hinzugefuegt wurde. Bei manueller ZIP-Installation muss die Integration auch manuell aktualisiert werden.

### Brand-/Icon-Hinweis

Home Assistant 2026.3 und neuer kann Brand-Bilder direkt aus `custom_components/anycubic_ha_integration/brand/` laden. Diese Integration liefert dafuer `icon.png`, `logo.png`, `dark_icon.png` und `dark_logo.png` mit.

**Bekannte HACS-2.0.5-Grenze:** [HACS verwendet fuer Update-Entity-Bilder weiterhin die oeffentliche Brands-CDN-URL](https://github.com/hacs/integration/blob/2.0.5/custom_components/hacs/update.py#L71-L79). Auch die alte HACS-Downloadliste verwendet den CDN-basierten `brandsUrl`-Helfer statt der lokalen Brand-Dateien. Die Aufnahme in den Standardkatalog kopiert diese Dateien nicht auf das CDN. Ein Platzhalter in HACS ist daher kein Nachweis fuer fehlende oder falsch abgelegte Integrationsbilder.

Die lokale, authentifizierte URL `/api/brands/integration/anycubic_ha_integration/icon.png` muss dagegen ein PNG liefern; ohne Authentifizierung ist `403 Forbidden` normal. Bei einem lokalen Erfolg und einem HACS-Platzhalter liegt der Fehler im alten HACS-Bildpfad. Ein Browser-Cache-Refresh oder erneutes Hinzufuegen unseres Repositorys korrigiert diese fest codierte Quelle nicht.

[Frenck bestaetigt die Korrektur im Marketplace ab Home Assistant 2026.11](https://github.com/hacs/integration/issues/5223#issuecomment-6222989180). Dessen [Update-Entity verwendet den lokalen Brands-Endpunkt](https://github.com/home-assistant/core/blob/2026.11.0/homeassistant/components/marketplace/update.py#L94-L104). Ein Update bzw. eine Migration sollte nach der [offiziellen Marketplace-Ankuendigung](https://github.com/hacs/integration/issues/5590) geplant werden; die Integration patched oder aktualisiert HACS/Home Assistant nicht selbst.

---

## 🖐️ Manuelle Installation

1. Repository als ZIP herunterladen  
2. Entpacken nach:  
   /config/custom_components/anycubic_ha_integration/
3. Home Assistant neu starten
4. Integration hinzufügen wie oben

Manuell installierte Versionen erhalten keine automatische Update-Anzeige in HACS. Fuer automatische Update-Hinweise bitte die Installation ueber HACS verwalten.

---

## ⚠️ Sicherheit und Haftung

Diese Integration steuert und liest 3D-Drucker ueber Anycubic Cloud, Services und optional MQTT. Die Nutzung erfolgt auf eigene Verantwortung.

Ich uebernehme keine Haftung fuer Schaeden am 3D-Drucker, an angeschlossenem Zubehoer, an Filament, Druckobjekten oder der Umgebung. Bitte alle Funktionen vorsichtig verwenden, neue Versionen gruendlich testen und insbesondere Steuerbefehle wie Druckstart, Pause, Abbruch, Temperatur-, ACE- und Materialslot-Aenderungen aufmerksam pruefen.

### Cloud-Zugriff

Verwende nur dein eigenes Anycubic-Konto und nur Drucker, für die du eine Zugriffsberechtigung hast. Anycubic kann die Cloud-Schnittstellen ändern oder den Zugriff einschränken. Dadurch können Anmeldung, Statusabfragen und Steuerbefehle ausfallen.

- **Cloud-Anfragen** werden mit einem im Projekt enthaltenen, für alle Installationen gleichen Wert (App-Secret) signiert. Das gilt auch beim Web-Login ohne MQTT.
- **MQTT** verwendet zusätzlich ein mitgeliefertes TLS-Client-Zertifikat und den zugehörigen privaten Schlüssel. Mit der MQTT-Option `Never Connect` bleibt die MQTT-Verbindung aus. Die Dateien bleiben im Installationspaket. Echtzeitmeldungen und Funktionen, die MQTT-Antworten benötigen, entfallen.

Diese gemeinsamen Werte ersetzen deinen persönlichen Token nicht. Sie stammen aus dem [Ursprungsprojekt](https://github.com/WaresWichall/hass-anycubic_cloud). Eine ausdrückliche Freigabe von Anycubic für ihre Weitergabe ist uns nicht bekannt. Die [Projektlizenz](LICENSE) allein belegt keine Erlaubnis zur Nutzung der Cloud. Beachte die geltenden Gesetze und die [Nutzungsbedingungen von Anycubic](https://www.anycubic.com/en/termsService).

Veröffentliche keine persönlichen Tokens, unbereinigten Protokolle, Screenshots mit Zugangsdaten oder lokalen Konfigurationsdateien.

**MQTT-Zertifikatspruefung (ab 0.4.4):** Die Verbindung verlangt ein gueltiges Broker-Zertifikat der mitgelieferten Anycubic-CA und einen passenden Hostnamen (`CERT_REQUIRED`, `check_hostname=True`); die Paho-Ausnahme fuer unsichere Verbindungen ist deaktiviert. TLS 1.2 ist die Mindestversion. Fehlende, fremde oder abgelaufene Zertifikate und falsche Hostnamen fuehren zum Verbindungsfehler, ohne Rueckfall auf eine ungepruefte Verbindung.

Anycubics derzeitige Broker- und Client-Zertifikate sind noch mit SHA-1 signiert. Deshalb ist OpenSSL-Kompatibilitaetsstufe `SECLEVEL=0` erforderlich; die angebotenen Cipher-Suites schliessen anonyme, unverschluesselte und PSK-/SRP-Verfahren aus. Die Hersteller-CA hat keine KeyUsage-Erweiterung; verwendet wird die normale TLS-Client-Zertifikatspruefung statt der zusaetzlichen `VERIFY_X509_STRICT`-Vorgaben neuerer Python-Versionen. Die Herstellerzertifikate werden nicht veraendert. Dies ist eine verbleibende Protokoll-Einschraenkung, keine Abschaltung der Zertifikats-, Gueltigkeits- oder Hostnamenpruefung. Die gepruefte Verbindung wurde mit TLS 1.3, erfolgreicher MQTT-Anmeldung und bestaetigten Abonnements getestet, ohne Druckerbefehle zu veroeffentlichen.

Fehler, Verbesserungsvorschlaege und Erfahrungen mit weiteren Druckermodellen koennen gerne ueber GitHub Issues gemeldet werden.

---

<a id="windows-token-aus-dem-laufenden-slicer-auslesen"></a>

## 🔐 Token auslesen (Slicer Next)

Slicer Next 2.0.x schreibt den benoetigten Access-Token weiterhin in das aktuelle Debug-Log, verwendet dort aber teilweise den Parameternamen `id_token=` statt der frueheren Zeile `accessToken = ...`. Der folgende Befehl unterstuetzt beide Schreibweisen. Python, ein Repository-Download und Speicherzugriff sind fuer den normalen Weg nicht erforderlich.

[Token-Anleitung mit Kopierknopf für Windows und macOS](https://schmittapps.de/anycubic_ha_cloud/slicer-token.html). Der Knopf kopiert den Befehl; erst dessen lokale Ausführung kopiert den Token. Die Bestätigung prüft die Zwischenablage, nicht die Anmeldung beim Cloud-Dienst.

**0.5.1 (#48/#49):** Der HA-Einrichtungsdialog zeigt kurze, getrennte Anleitungen für Windows und macOS. Jeder Bereich verlinkt direkt den passenden Webseiten-Befehl mit Kopierknopf. Jede erneute Token-Eingabe prüft einen frischen API-Client mit den neu eingegebenen Zugangsdaten. In bisherigen Versionen bei einer Ablehnung den Dialog schließen und einen neuen Anmeldeversuch starten, damit kein vorheriger Token weitergeprüft wird. Verwende die integrierte Card oder die passende separate Card **0.5.1**. Ein Kopierfehler und eine Ablehnung durch die Cloud sind unterschiedliche Fehlerbilder; ein dreiteiliger JWT allein belegt keine gültige Anmeldung.

**0.5.5/0.5.6 – erneute Anmeldung:** Nach einer erfolgreichen Token-Pruefung wird der bestehende Kontoeintrag auch dann neu geladen, wenn der gueltige Token bereits unveraendert gespeichert war. Zuvor konnte nach „falscher Token → richtiger Token“ eine Erfolgsmeldung erscheinen, waehrend die Verbindung im Fehlerzustand blieb. Die frische Token-Pruefung aus #48 war bereits enthalten. 0.5.5 ergaenzt den Verbindungsneustart; 0.5.6 vermeidet dabei den von Anycubic mitunter abgelehnten zweiten Token-Austausch durch eine einmalige, kontogebundene Uebergabe der geprueften Sitzung. Sie wird beim Start weiterhin validiert. Druckerauswahl, Entitaeten und Karteneinstellungen bleiben erhalten. Optionsaenderungen laden den Eintrag ueber den nativen HA-Ablauf ohne einen zweiten Reload-Listener neu. In aelteren Versionen bei diesem Fehler nach erfolgreicher Anmeldung den Anycubic-Cloud-Eintrag einmal **Neu laden**; nicht loeschen und neu anlegen.

1. **Slicer Next starten, einloggen und die Druckeransicht oeffnen.**
2. Den Befehl fuer das eigene Betriebssystem vollstaendig kopieren und einmal ausfuehren.

   **Windows** (PowerShell):

   ```powershell
   & {
       $ErrorActionPreference = 'Stop'
       $log = Get-ChildItem "$env:AppData\AnycubicSlicerNext\log\debug_*.log" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
       if (!$log) { throw 'Kein Slicer-Debug-Log gefunden. Slicer starten, einloggen und die Druckeransicht oeffnen.' }
       $token = (Select-String -Path $log.FullName -Pattern '(?:accessToken\s*=\s*|id_token=)(eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)' -AllMatches).Matches | ForEach-Object { $_.Groups[1].Value } | Select-Object -Last 1
       if (!$token) { throw 'Kein Slicer-Token im neuesten Log gefunden.' }
       Set-Clipboard -Value $token
       if ((Get-Clipboard -Raw) -cne $token) { throw 'Token konnte nicht in der Zwischenablage bestaetigt werden. Befehl erneut ausfuehren.' }
       Write-Host 'Token erfolgreich in die Zwischenablage kopiert. Jetzt in Home Assistant mit Strg+V einfuegen.' -ForegroundColor Green
   }
   ```

   **macOS** (Terminal; das Log liegt unter `~/Library/Application Support/AnycubicSlicerNext/log/`, der Dateiname des Logs ist bei jedem Start anders und wird automatisch gefunden):

   ```bash
   bash <<'ANYCUBIC_TOKEN'
   f=
   for candidate in "$HOME/Library/Application Support/AnycubicSlicerNext/log/"debug_*.log; do
       [ -f "$candidate" ] || continue
       if [ -z "$f" ] || [ "$candidate" -nt "$f" ]; then f=$candidate; fi
   done
   if [ -z "$f" ]; then printf '%s\n' 'Kein Slicer-Debug-Log gefunden. Einloggen und Druckeransicht oeffnen.' >&2; exit 1; fi
   t=$(grep -h -o -E '(accessToken[[:space:]]*=[[:space:]]*|id_token=)eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+' "$f" | tail -n 1 | sed -E 's/^(accessToken[[:space:]]*=[[:space:]]*|id_token=)//')
   if [ -z "$t" ]; then printf '%s\n' 'Kein Slicer-Token im neuesten Log gefunden.' >&2; exit 1; fi
   if ! printf '%s' "$t" | pbcopy; then printf '%s\n' 'Token konnte nicht in die Zwischenablage kopiert werden.' >&2; exit 1; fi
   copied=$(pbpaste) || exit 1
   if [ "$copied" != "$t" ]; then printf '%s\n' 'Token konnte nicht in der Zwischenablage bestaetigt werden. Befehl erneut ausfuehren.' >&2; exit 1; fi
   printf '%s\n' 'Token erfolgreich kopiert und geprueft. Jetzt in Home Assistant mit Cmd+V einfuegen.'
   ANYCUBIC_TOKEN
   ```

3. In Home Assistant bei **Slicer Next (Windows & macOS)** den Token mit `Strg+V` (macOS: `Cmd+V`) einfuegen. Eine bestehende Integration zum Erneuern des Tokens nicht loeschen.
4. Danach die Zwischenablage leeren: Windows mit `Set-Clipboard -Value ''`, macOS mit `pbcopy < /dev/null`. Falls der Windows-Zwischenablageverlauf oder die Cloud-Synchronisierung aktiv ist, den Eintrag auch dort entfernen.

Beide Befehle lesen nur das neueste lokale Slicer-Debug-Log und kopieren den letzten passenden JWT in die Zwischenablage. Eine Erfolgsmeldung erscheint erst nach dem Abgleich des Zwischenablage-Inhalts mit dem gefundenen Token (unter PowerShell in Gruen). Der Token selbst wird nicht im Terminal ausgegeben. Der macOS-Block verwendet ausdruecklich die mitgelieferte Bash und kann auch in ein zsh-Terminal eingefuegt werden. Danach direkt in Home Assistant einfuegen; das Kopieren eines anderen Textes ersetzt den Token in der Zwischenablage. Die Integration prueft den eingefuegten Token anschliessend beim Anycubic-Login. Obwohl der aktuelle Slicer den URL-Parameter `id_token` nennt, enthaelt er in der geprueften Slicer-Version einen JWT mit dem Token-Typ `access-token`.

### Fehlerbehebung und Grenzen

- **Wiederholte Anmeldung trotz weiterhin gueltigem Token (`int()` / `NoneType`):** Anycubic kann fuer einen nicht belegten externen Spulenhalter `external_shelves.id: null` und `loaded: null` liefern. Bis einschliesslich Version 0.4.1 kann dies die Einrichtung nach erfolgreichem Cloud-Login abbrechen und faelschlich eine erneute Anmeldung verlangen. Ab Version **0.4.2** wird dieser leere Halter als nicht vorhanden behandelt; optionale `null`-Statuswerte eines vorhandenen Halters verwenden dieselben inaktiven Standardwerte wie fehlende Statusfelder. Ungueltige Cloud-Daten werden bei der Einrichtung erneut angefragt, ohne einen neuen Token zu verlangen. Die neue Version muss installiert und Home Assistant anschliessend neu gestartet werden, damit die Korrektur wirkt. Ein tatsaechlich abgelehnter oder abgelaufener Token erfordert weiterhin eine erneute Anmeldung.
- **Einrichtungsfehler mit `feed_status` nach bestaetigtem Token:** Ein fehlendes ACE-Datenfeld kann bis Version 0.4.0 faelschlich als Anmeldefehler erscheinen. Das ist kein Nachweis fuer einen ungueltigen Token. Version 0.4.1 behandelt dieses optionale Feld als unbekannt; andere fehlende Pflichtfelder werden als Einrichtungsfehler gemeldet.
- **Kein Token gefunden:** Slicer einloggen, die Druckeransicht oeffnen und den Befehl erneut ausfuehren. Der Slicer muss zuvor ein aktuelles Debug-Log erzeugt haben.
- **Token wird abgelehnt:** Im Slicer ab- und erneut anmelden, die Druckeransicht oeffnen und den Token erneut kopieren. Ein noch nicht abgelaufener JWT kann bereits widerrufen sein.
- **Andere Slicer-Version ohne passenden Log-Eintrag:** Als technischer Notfallweg stehen weiterhin der [PowerShell-Starter](scripts/recover_slicer_token.ps1) und das [Python-Hilfsskript](scripts/recover_slicer_token.py) fuer die lokale, schreibgeschuetzte Prozessspeicher-Suche zur Verfuegung. Dieser Weg ist nicht der normale Einstieg.

Das Auslesen wurde lokal mit Slicer Next 2.0.0.3 unter Windows geprueft. Ein Beitragender hat erfolgreiches Auslesen mit dieser Slicer-Version auf macOS (Apple Silicon) rueckgemeldet. Automatisierte Tests decken beide Token-Schreibweisen, die Auswahl des neuesten Logs und Zwischenablagefehler ab; eine native macOS-Pruefung laeuft in CI. Das ist keine Garantie fuer kuenftige Slicer-Builds oder Cloud-Aenderungen.

Nur eigene Zugangsdaten auslesen. **Keine Tokens, Speicherabbilder, Konfigurationsdateien oder unbereinigten Logs in GitHub-Issues hochladen.** Als Alternative bleibt der unten beschriebene Web-Modus ohne MQTT.

---

## 🌐 Web-Login (ohne MQTT, nur Polling)

1. [Anycubic Cloud öffnen](https://cloud-universe.anycubic.com/file)  
2. Developer Tools → Konsole:  
   ```js
   window.localStorage["XX-Token"]
   ```
3. Token kopieren → Integration einfügen

> ⚠️ Hinweis: Diese Methode unterstützt **kein MQTT**, nur 1-Minuten-Updates.

---

## 📥 Releases

➡️ [Letztes Release ansehen](https://github.com/ljschmitt/hass-anycubic_cloud_v3/releases/latest)

### Beta-/Test-Releases

Groessere oder riskantere Aenderungen koennen zuerst als GitHub **Pre-release** veroeffentlicht werden, z. B. `v0.3.1-beta.1`. Diese Versionen sind fuer Tester gedacht und sollten in HACS bewusst ueber die Versionsauswahl installiert werden. Stabile Nutzer sollten beim neuesten normalen Release bleiben.

Wenn HACS eine neue Beta- oder Stable-Version nicht sofort anbietet, in HACS das Repository neu laden bzw. die verfuegbaren Versionen aktualisieren. Das Integration-Panel in Home Assistant zeigt die Version des installierten Frontend-Bundles; nach einem Update kann ein Home-Assistant-Neustart und Browser-Cache-Refresh noetig sein, bis die Anzeige aktualisiert ist.

Branch-Strategie:

- `master` ist der stabile Branch fuer normale Releases, z. B. `v0.3.0`
- `beta` ist der Test-Branch fuer riskantere Aenderungen und Beta-Pre-releases, z. B. `v0.3.1-beta.1`
- Nach erfolgreichem Beta-Test werden die Aenderungen nach `master` uebernommen und als normales Release veroeffentlicht

Beta-Releases sind besonders sinnvoll fuer:

- neue Druckerfunktionen wie Kameralicht, ACE-/Materiallogik oder Dateidruck
- Aenderungen an MQTT-Handling oder Cloud-Kommandos
- neue Frontend-/Dashboard-Funktionen

Bitte bei Beta-Feedback keine Tokens, privaten IPs, Seriennummern, Drucker-IDs oder Screenshots mit persoenlichen Daten in Issues hochladen.

### Maintainer-Hinweis

**Bereinigung ab 0.4.5-beta.1:** Die nicht zur Laufzeit benoetigten Diagnose-, Loesch-, Upload-/Druck-Helfer und ihre Token-Beispieldatei liegen unter [`scripts/anycubic_helpers/`](scripts/anycubic_helpers/README.md), der Uebersetzungsgenerator unter `scripts/build_translations.py`. Sie werden dadurch nicht mit der Integration installiert. Modulimporte starten keine Aktionen; alte Aufrufe unter `custom_components/.../scripts/` sind durch die dokumentierten Repository-Modulaufrufe zu ersetzen. CI und Entwickleranleitung verwenden den neuen Generatorpfad. Dies setzt den [Review-Hinweis von Frenck](https://github.com/hacs/default/pull/8869#pullrequestreview-5735268964) um.

Die Projektversion wird zentral in `Version` gepflegt. Vor einem Release:

```powershell
python scripts/sync_version.py
python scripts/sync_version.py --check
python scripts/check_private_data.py
python scripts/check_release_version.py
cd custom_components/anycubic_ha_integration/frontend_panel
npm run build
npm run build_card
```

Danach immer die echten Diffs pruefen, weil der Frontend-Build `eslint --fix` ausfuehrt und dadurch auch reine Formatierungs- oder Zeilenenden-Aenderungen entstehen koennen.

Vor dem Veroeffentlichen eines stabilen Releases oder Beta-Pre-releases sollte zusaetzlich der GitHub-Workflow **Release Gate** manuell gestartet werden. Er prueft Version-Sync, private lokale Daten und ob der geplante `v<Version>`-Tag bzw. das passende GitHub-Release bereits existiert. Bei einem Tag-Push prueft derselbe Workflow, ob der Tag zur Version im Repository passt.

Der Release-Check erwartet stabile Versionen auf `master` bzw. `main` und Pre-release-Versionen auf `beta`.

---

## 🙌 Mitwirkende

- [@ljschmitt](https://github.com/ljschmitt)
- [@WaresWichall](https://github.com/WaresWichall) (Original-Entwicklung)
- [@sunnyfunny1977-alt](https://github.com/sunnyfunny1977-alt) – aktiver Slot der primaeren ACE ([#9](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/9))
- [@sphings79](https://github.com/sphings79) – macOS-Anleitung zur Slicer-Token-Auslesung ([#19](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/19))
- [@flouou](https://github.com/flouou) – fruehe Analyse und Fixvorschlag fuer unvollstaendige Cloud-/ACE-Daten sowie Hilfe zur Token-Auslesung ([#12](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/12), [#11](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/11))

Danke auch an alle, die Fehler melden, Diagnosen bereitstellen und Korrekturen auf ihren Druckern testen.

---

## 📄 Lizenz

GNU General Public License v3.0. Siehe [LICENSE](LICENSE).

---

## 💬 Feedback / Probleme

➡️ [Issue öffnen](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues)

---

## ✅ Kompatibilität

- Home Assistant 2025.10.0 oder neuer
- Home Assistant 2026.11.0 / Marketplace: Laden von Integration und Card sowie Kobra-X-Druckablauf mit der Beta geprueft

### Browserkonsole: zusaetzliche Dashboard-Ressourcen

Bei 404-Meldungen in der Browserkonsole unter Einstellungen → Dashboards → Ressourcen pruefen, ob ein alter Eintrag neben der funktionierenden installierten Ressource existiert. Nur den nachweislich falschen doppelten Eintrag entfernen. Bei zusaetzlichen `custom:button-card`-Karten muessen `styles`-Listen CSS-Objekte enthalten, beispielsweise `- padding: 0`, nicht Zeichenketten wie `- "padding: 0"`. Zeichenketten koennen numerische CSS-Schluessel und den Fehler `CSSStyleDeclaration: Indexed property setter is not supported` erzeugen. Das betrifft die Konfiguration dieser zusaetzlichen Karten, nicht den Typ `custom:anycubic-card`.

Bei der enthaltenen Card kann nach einem Update ein alter Browser-Modulcache bestehen bleiben. Verwende dann fuer die bestehende Ressource eine Versionskennung, zum Beispiel `/anycubic-cloud-card.js?v=0.5.6`, und lade den Browser neu. Die Konfigurationen der Karten selbst bleiben unveraendert. Passe die Versionskennung bei kuenftigen Updates an, falls der Browser noch eine alte Card meldet.
