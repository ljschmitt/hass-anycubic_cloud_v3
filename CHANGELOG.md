# Changelog

## 0.5.7-beta.6

- For saved uploads, wait for the claimed file ID, its matching G-code project and any required material data before requesting a print. This handles concurrent uploads and a possible indexing delay behind the missing metadata reported in [#58](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/58). Never upload again during the wait.
- Surface a missing print acknowledgement as unconfirmed. Only temporary uploads retain the bounded retry after an explicit file-not-found rejection.

## 0.5.7-beta.5

- Treat the reported Leveling phase as active preparation across models. The built-in panel and dashboard card now keep details open, show the amber preheating color and retain active timers during leveling.
- Preserve offline and failure indicators, idle behavior, print commands and automatic leveling options. The optional standalone card has the same version.

## 0.5.7-beta.4

- Show localized Ready with a green dot when online and available without job data. Retain the reported state for existing jobs and keep visibility, timers and print controls tied to actual job data.
- Display a dash for missing temperatures, project names, layers and fan readings. Preserve legitimate zeroes and Celsius/Fahrenheit conversion. Use the same fallback in the panel details and the shared card.
- Release the matching optional standalone card at 0.5.7-beta.4. No backend or entity changes.

## 0.5.7-beta.3

- Bind account checks, reauthentication and printer selection to the current entry. Retire the shared on-disk session cache. Keep one-use session handover in memory for up to 60 seconds to avoid repeated token exchanges.
- Separate temporary cloud failures and throttling from rejected credentials. Filter diagnostic responses and avoid logging raw MQTT reports.
- Wait for MQTT subscription acknowledgements, clear failed connections and keep HTTP polling available. Separate shared client material from per-account sessions without changing the existing cloud credentials, certificates or verification rules.
- Integration-only beta. No change to dashboard contracts, entity IDs or print defaults. The separate card remains at 0.5.7-beta.2.

## 0.5.7-beta.2

- Show a neutral dash for missing, unknown, unavailable, non-finite or invalid print progress and duration values in the shared panel/card frontend. Preserve real zero values, valid percentages, minute/second conversion and long print durations.
- Keep animation geometry finite while progress is missing; reset/restart time intervals when valid data returns and stop countdowns at zero.
- Add regression coverage for horizontal/vertical rendering, offline-to-online timer recovery, malformed states, S1 Max and legacy units. Existing ACE/rack mappings and hardware selections are unchanged.

## 0.5.7-beta.1

- Include PR #58 by @mancioshell: optional leveling, AI detection, flow calibration, vibration compensation and timelapse settings across the four upload/local/USB print actions. Omitted settings retain the existing payload defaults; firmware support still requires model-specific testing.
- Accept scalar filament totals in G-code metadata and validate material indices before building upload material lists.
- Update setup-help and documentation links to the current project website on schmittapps.de. Synchronize integration, panel and bundled/optional standalone card as a test release; preserve existing ACE mappings and hardware selections.

- Invalidate local/USB print preparation when switching printers, including during a pending print request. Ignore late responses from the previous preparation so they cannot restore stale file/slot/options or unlock a newer request.
- Preserve the selected ACE slot order and print options when retrying on the same printer. Cover printer switches, late success/failure, switching back and retries with frontend regression tests.

## 0.5.6

- Pass the just-validated API session once to the same account's reload. Anycubic can reject an immediate second access-token exchange with `Requests are too frequent`, even after the setup dialog accepted the token. This completes the reload correction from 0.5.5.
- Keep the handover in memory only, scoped to the config entry and matched against token, authentication mode and device ID. Consume it once, verify the session through the normal API check, and retain normal reauthentication for rejected credentials. Other accounts and persistent configuration are unaffected.
- Synchronize integration, panel, bundled card and optional standalone card as 0.5.6. Entity IDs, card settings, material mappings, plate and nozzle are preserved.

## 0.5.5

- Reload the existing account after successful reauthentication even when the accepted token matches the saved credentials. A failed submission followed by the valid saved token must recover the connection instead of only displaying success. Preserve printer selections, entity identities and options.
- Use Home Assistant's native reload helpers for reauthentication/printer reconfiguration and `OptionsFlowWithReload` for option changes. Remove the general update listener to avoid duplicate reloads and the HA 2026.12 listener/helper conflict. This is separate from the fresh-client validation fix in #48.
- Synchronize the panel, bundled card and optional standalone card as 0.5.5. Card behavior and existing settings are unchanged.

## 0.5.4

- Register Anycubic printer devices through the DeviceInfo-aware registry API on modern Home Assistant, avoiding the HA 2026.12 dictionary-unpacking deprecation. Retain the previous registration path for older supported HA versions; device/entity identities and printer settings are unchanged.

- Ship the pinned Agora SDK as a separate same-origin module and import it only for an explicitly opened Agora camera in a secure context. Avoid eager SDK initialization during ordinary panel/card loading; preserve Kinesis/local cameras and cancel a pending camera start if the viewer closes during SDK loading.
- Document obsolete duplicate dashboard resources and malformed CSS string lists in additional button-card configurations. These are local dashboard configuration repairs; no printer-specific settings are included in the release.
- Rebuild and synchronize integration, panel, bundled card and optional standalone card as 0.5.4. #52 was confirmed on 0.5.3 by a rack-only X owner.

## 0.5.3

- Correct outgoing `ams_index` values to 0–3 for Kobra X rack selections 1–4 only when no external ACE is connected. Keep negative indices for internal source lookup so colors, materials and repeated paint assignments remain correct. [#52](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/52)
- Fix the remaining 0.5.2 protocol mismatch: a reporter reproduced abort code 10111 with -4 and completed two two-color prints with wire indices 0–3. The reporter subsequently confirmed cloud print starts with all four rack slots on released 0.5.3 without error 10111.
- Preserve ACE-equipped X mappings, reserved-feed validation and other printer mappings. Regression tests verify the serialized wire values rather than assuming they match internal lookup indices, including cloud/upload and local/USB paths.
- Synchronize integration, rebuilt panel and bundled/standalone card as 0.5.3 without changing card configuration or entity IDs.

## 0.5.2

- Fix Kobra X rack-only print selection: visible slots 1–4 select internal rack lookup indices -4..-1 when no external ACE is connected. These were also sent as wire indices in 0.5.2; the remaining protocol mismatch is corrected in 0.5.3. Keep existing ACE numbering (4–7 and 8–11) and reserve the internal feed when an ACE is present. [#52](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/52)
- Accept a Kobra X internal rack as a print material source in cloud-file, cloud-G-code and both upload-and-print paths. Preserve existing ACE mapping requirements for other printers and for X setups with ACEs.
- Reject unavailable Kobra X material sources and the reserved ACE feed instead of sending an empty or incorrect mapping. Add offline regression coverage for rack-only X, one/two ACEs, repeated colors, local/USB and cloud/upload printing, and standard printer numbering. Hardware print confirmation for the rack-only X remains pending.
- Synchronize the integration, panel and bundled/standalone card releases as 0.5.2.

## 0.5.1

- Hide unknown or invalid spool-fill labels in the panel and dashboard card; retain valid estimates including 0% and 100%. Backend unknown values, spool materials, colors and controls remain unchanged.
- Promote the beta fixes for fresh token retries, concise Windows/macOS copy instructions, automatic ACE refresh and Kobra 2 Max camera signaling/startup retry. See #48, #49, #45 and #31.
- Publish integration and standalone card together as 0.5.1. Kobra X and Kobra 3 Combo V2 idle cloud/MQTT/ACE checks passed; the Kobra 2 Max first-start retry still awaits reporter confirmation.

## 0.5.1-beta.4

- Validate each explicit authentication submission with a fresh API client, including retries and authentication-mode changes. Keep saved-token loading for existing printer configuration and correct the premature authentication-success log message. [#48](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/48)
- Replace long inline commands in the setup dialog with short, separate Windows and macOS instructions linking directly to the German/English website commands with copy buttons. The website copies only public commands; tokens remain on the user's computer. [#49](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/49)

- This integration-only beta does not require a new standalone card release; Card 0.5.1-beta.3 remains compatible.

## 0.5.1-beta.3

- Retry the Kobra 2 Max camera once with a fresh session after a startup timeout. Log the pending signaling or video stage and omit the empty numeric-code placeholder. Closing the camera cancels startup and retry. [#31](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/31)

## 0.5.1-beta.2

- Keep the Kobra 2 Max viewer open when Kinesis sends empty or malformed signaling frames. Log connection failure categories without signaling credentials or payloads. [#31](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/31)
- Request fresh ACE readings after MQTT subscribes and periodically while connected. Add a diagnostic button for an on-demand request and preserve recent MQTT readings during cloud polling. [#45](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/45)

## 0.5.1-beta.1

- Add an experimental Kinesis WebRTC viewer for legacy cloud cameras on the Kobra 2 Max (model 20023) in the panel and dashboard card. Keep the existing Agora path for other models. Live playback still needs confirmation on a Kobra 2 Max.
- Include the camera response type and vendor status code in an active Kobra 2 Max diagnostics capture. Exports omit camera credentials and signaling URLs.

## 0.5.0

- Show each ACE's temperature and reported relative humidity above its spools in the dashboard card and Anycubic Cloud panel.

## 0.4.9

- Serve the bundled dashboard card at `/anycubic-cloud-card.js` for Lovelace. Existing cards can switch to this resource without changing their configuration.
- Expose relative humidity for each ACE 2 Pro that reports a valid reading ([#32](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/32)).
- Promote the per-printer diagnostics, print statistics and ACE control improvements from the 0.4.9 beta series.

## 0.4.9-beta.6

- Resolve the registered ACE run-out refill switch in the panel and dashboard card, including renamed entities and a second ACE.
- Keep the Kobra X refill state reported by the ACE over MQTT when the cloud still returns an older value.
- Apply refill commands to the selected ACE, skipping the internal spool rack on Kobra X.
- Explain how to configure drying presets when none are available and link to the integration settings.

## 0.4.9-beta.5

- Start a printer diagnostics capture in the integration options and download the filtered report from the device menu.

## 0.4.9-beta.4

- Add numeric print count, total print time, and total material used sensors for printers that report those totals.
- Show available totals and the matching printer image in the Anycubic Cloud panel's Print statistics tab.
- Read the print count from the Anycubic printer list. On Kobra X and Kobra 3 Combo V2, this matches the counts shown in Anycubic Slicer Next.

## 0.4.9-beta.3

- Exclude file entries from Home Assistant history while retaining complete live local, USB and cloud file lists. This avoids Recorder size warnings on large directories.
- Retry unanswered initial local file list requests for the selected directory from both Home Assistant actions and the refresh button.
- Recognize Anycubic camera success code 1 during the Kobra 2 Max diagnostic and show the legacy format error in the camera view. [#31](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/31)

## 0.4.9-beta.2

- Add an opt-in, five-minute per-printer diagnostics capture for incoming MQTT reports and cloud printer data. Export field types, selected measurement values, firmware, model code and registered entity keys from Home Assistant's Actions tab.

## 0.4.9-beta.1

- Probe the older camera request on the Kobra 2 Max when the Agora request succeeds without session credentials. Log the vendor code and known field names to diagnose the response. Playback still uses Agora/WebRTC. [#31](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/31)

## 0.4.8

- Show the configured power entity state in the dashboard card and sidebar panel. A confirmed on state uses the theme's success color, off uses a ring, and unknown or unavailable states use a neutral icon. [Card #1](https://github.com/ljschmitt/hass-anycubic_card/issues/1)

## 0.4.7

- Remove the shared Anycubic actions and sidebar panel when the last account unloads. Keep the Slicer image route available for reloading the integration. [#28](https://github.com/ljschmitt/hass-anycubic_cloud_v3/pull/28#discussion_r4499270490)

## 0.4.6

- Bring the Kobra X firmware handling, plate and nozzle controls, and bundled Slicer previews from the 0.4.6 betas into the stable integration and dashboard card.

- Show the reported ACE 2 Pro fill estimate for automatically recognized, loaded spools. Display unknown for unverified readings such as the Kobra X's default 100% in manually configured slots. [#18](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/18)

## 0.4.6-beta.4

- Center hardware previews at the standard spool diameter. Serve the original Slicer Next plate and nozzle artwork from the integration for both the sidebar panel and dashboard card. Existing dashboard image overrides take precedence.

## 0.4.6-beta.3

- Show hardware thumbnails in the expanded printer overview, with labels when images are unavailable. Open an illustrated build plate chooser from the plate thumbnail and require confirmation before sending a change.
- Add a Kobra X nozzle selector with the eight Slicer combinations, optional nozzle images, and guidance on PID tuning and bed leveling. Confirm both nozzle values through a fresh cloud readback. The nozzle and build plate use separate payloads and share a write lock.

## 0.4.6-beta.2

- Read Kobra X hardware settings through the cloud and expose a build plate selector for supported printers. Confirm the selected plate through a fresh readback and reject writes while printing or offline.
- Open the Home Assistant plate selector from the displayed plate type in the panel and dashboard card.

## 0.4.6-beta.1

- Process the Kobra X 2.0.2.8 temperature query, firmware completion and update step reports in the existing entities. Keep calibration query data as a diagnostic snapshot and recognize the observed successful file and empty material acknowledgements.
- Add read-only build plate type, nozzle diameter and nozzle material diagnostics from hardware reports. Map the three confirmed Kobra X plates and both confirmed nozzle materials, retain raw material codes, and display fractional nozzle diameters such as 0.25 mm.
- Show the reported build plate and nozzle in the expanded printer card, shared by the integration panel and the optional dashboard card. Omit entries until their sensors have data.
- Let the Lovelace card display optional local hardware thumbnails without packaging or fetching third-party images.

## 0.4.5

Promote the changes from 0.4.5-beta.1 with matching panel and dashboard-card bundles. Reproduce the Kobra X MQTT errors in a full print and an ACE drying start and stop, then replay the captured messages against the fixes. Hardware feedback on the S1 Max and Kobra 3 Max remains open.

- Accept `print/start/auto_leveling` as a preparation phase after reproducing an MQTT parser error on a Kobra X. Keep `job_in_progress` active when cloud polling reports `leveling` for the print job. A null pause flag leaves the job unpaused.
- Keep Kobra X jobs active for cloud status codes 19, 27, 29 and 30 when the printer is busy before the first layer at zero progress. Retain the raw codes in the status attributes.
- Accept observed filament cutting, unloading and ACE feeding MQTT reports. Keep a busy Kobra X job active through cloud codes 19 and 26 during the filament change.
- Recognize known hardware and assistant metadata in `properties/report/done` without changing the active print state.
- Process ACE drying updates that omit the measured temperature. Normalize the observed Kobra X duration format to minutes. Retain the latest per-box MQTT status across cloud refreshes and reconcile it with fresh MQTT box information, stop reports and the remaining-time countdown.

## 0.4.5-beta.1

- Rename the public integration/card labels to **Anycubic Cloud** / **Anycubic Cloud Card**. Preserve repository URLs, integration domain, config-entry identifiers, entity IDs and `custom:anycubic-card`.
- Handle reported preparation/cooling subphases without inventing job completion or reviving a terminal project. Accept fan query reports, consume known informational extruder/feed-path metadata and retain cached ACE feed status when omitted. Preserve authoritative cloud material/slot mapping and visibility of unknown data and actual camera failures. Adds synthetic firmware replays for [#10](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/10).
- Verify the existing stable integration loads after a read-only Home Assistant 2026.11.0 / Marketplace upgrade check. Full candidate hardware acceptance, especially Kobra 3 Max drying, remains pending; this release is a prerelease, not stable promotion.
- Fix the cross-platform shell test harness to use Git Bash and LF stdin on Windows rather than a WSL alias. Documented token commands are unchanged.

- Move repository-only debug/delete/upload/print helpers and the token sample out of `custom_components/anycubic_ha_integration/scripts/` into `scripts/anycubic_helpers/`. Adjust imports, documented module commands and token/cache ignore rules; guard action entry points against execution on import.
- Move the translation generator to `scripts/build_translations.py`, preserving its output locations and updating CI/development instructions. Keep generated translations unchanged.
- Document the completed HACS catalog admission and the verified HACS 2.0.5 branding-source mismatch, with upstream evidence for the Marketplace correction in Home Assistant 2026.11.
- Fix the shared panel/card ACE drying dialog to find the existing `drying_start_preset_*` buttons, call their registry entity IDs and refresh controls immediately when changing ACE or printer. Preserve existing entity IDs and preset options. Addresses [#23](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/23); affected-printer confirmation is pending.
- Preserve the selected box ID in drying-stop orders. Primary/secondary stop buttons now stop only their respective ACE; keep the internal API's explicit stop-all default. Cover legacy models, S1 Max, single/dual ACE and the Kobra X rack in offline command regressions.
- Clarify where ACE controls live, manual cloud-camera support in the card, the absence of a native cloud `camera.*` entity and the distinction between `alwaysShow` and automatic camera playback.

## 0.4.4

- Promote the validated 0.4.4-beta.1 fixes: verified MQTT broker certificate/hostname with documented legacy-certificate compatibility, and model-scoped Kobra S1 Max elapsed-time normalization.
- Preserve other printer models, remaining time, ETA, entity IDs and print-slot mappings; publish the matching dashboard card 0.4.4.
- Add contributor credits to both READMEs.

## 0.4.4-beta.1

### Fixed

- Verify MQTT broker certificates against the bundled Anycubic CA and check the broker hostname, requiring TLS 1.2 or newer. Remove the insecure Paho mode and restrict cipher suites. Preserve the documented OpenSSL compatibility level needed for Anycubic's SHA-1-signed broker/client certificates; no insecure verification fallback is provided.
- Normalize Kobra S1 Max (model 20029) elapsed print seconds to minutes for the existing `job_time_elapsed` sensor, panel and dashboard card. Preserve seconds as fractional minutes, keep raw cloud/MQTT values intact, and leave other models, remaining time and ETA unchanged. Addresses the elapsed-time report in [#17](https://github.com/ljschmitt/hass-anycubic_cloud_v3/issues/17).

### Documentation

- Credit the contributors to primary-ACE loaded-slot reporting, macOS token recovery and earlier parsing/token fixes in both READMEs.

## 0.4.3

### Changed

- Documented Slicer token recovery on macOS (README and setup dialog) with a Terminal command that finds the newest Slicer debug log automatically. The authentication method is now labelled **Slicer Next (Windows & macOS)**.
- Fixed the documentation links opened from the setup dialog so they point to existing README anchors.
- Preserve existing Windows documentation anchors and clipboard verification. Verify the macOS clipboard before confirming success, with regression tests and a native macOS CI job.

### Added

- Expose the primary ACE's raw, zero-based `loaded_slot` as an additional attribute on the existing `ace_spools` sensor. Preserve `-1` for no loaded slot and `null` when no primary ACE exists; existing spool data, entity IDs and print mappings are unchanged.

## 0.4.2

### Fixed

- Treat an optional external spool holder with a missing or `null` ID as absent. Normalize optional `null` holder status fields to the same inactive defaults as omitted fields in cloud and MQTT data.
- Retry incomplete or invalid cloud responses during setup instead of misclassifying parsing errors as authentication failures. Preserve reauthentication for rejected credentials and keep other unexpected setup errors separate.
- Avoid printing or logging complete printer-info responses on parsing failures, since they contain private account and device information.

### Documentation

- Confirm successful token extraction only after verifying the clipboard contents in the German and English PowerShell instructions.

## 0.4.1

### Fixed

- Allow missing optional ACE `feed_status` in printer responses during setup.
- Report missing response fields as setup errors rather than incorrectly requesting new credentials.

## 0.4.0

### Fixed

- Restored simple Slicer token extraction from the latest debug log, supporting both `accessToken =` and `id_token=`. The authentication dialog includes the command directly; no Python installation or process-memory access is needed for this log-based method.
- Promoted the validated beta translation fix and synchronized both frontend bundles for the stable release.

## 0.4.0-beta.2

### Fixed

- Kept the PowerShell command embedded in Home Assistant translations free of curly braces so hassfest does not interpret PowerShell script blocks as invalid translation placeholders.

## 0.4.0-beta.1

### Changed

- Restored the simple log-based Slicer token workflow for current Slicer Next versions. The single PowerShell command now accepts both the former `accessToken =` form and the current `id_token=` URL parameter; Python and process-memory scanning remain an advanced fallback only.

## 0.3.9

### Added

- Added an own-account Windows Slicer token recovery helper with read-only process scanning, access-token filtering and cloud validation before clipboard copy. No dump file or token output is generated.
- Promoted the beta print-preparation improvements to stable: loaded material colors and Kobra X rack/ACE slot mapping.

### Documentation

- Replaced the unreliable log-based token extraction instructions with German and English recovery steps, null-array troubleshooting and explicit limits on what a successful cloud login verifies.
- Updated the Slicer authentication dialog in German and English, including the translation source, with recovery guidance and a direct GitHub documentation link.

## 0.3.9-beta.2

### Fixed

- Added loaded Kobra X material-rack slots to the print-preparation color selector and mapped both rack and ACE choices to their actual print-service slots.

## 0.3.9-beta.1

### Changed

- Replaced the prominent free-form ACE slot field in local and USB print preparation with loaded spool colors and ordered selection. A collapsible manual slot list remains available for unsupported layouts and repeated slot assignments.

## 0.3.8

### Added

- Added an on-demand preview to local and USB print preparation. The preview is shown only when the selected printer's Anycubic project history contains an exact normalized filename match; remote image URLs remain behind the authenticated Home Assistant backend.

## 0.3.7

### Fixed

- Empty local and USB folders are now treated as successfully loaded empty lists when Anycubic omits the `records` field from the MQTT response.

## 0.3.6

### Fixed

- The Anycubic panel and bundled card now list only printer devices owned by this integration, preventing same-named network devices from integrations such as FRITZ!Box from appearing as duplicate printers.

## 0.3.5

### Added

- Added the diagnostic `debug_set_light_status` service to test explicit Anycubic light command types per printer without changing existing light entity IDs.

### Fixed

- Stabilized local and USB file-list loading in the Anycubic panel by keeping the loading state active until the printer returns real file data or the request times out.
- Local and USB file-list service calls now establish the MQTT action connection before requesting printer files, matching the existing button path and avoiding delayed or missing responses when MQTT was not already active.
- The local and USB file-list tabs now handle Home Assistant `file_info: null` states as not loaded instead of rendering a blank content area.
- Fixed the first-open auto-load behavior for local and USB file-list tabs. A failed or too-early auto-load attempt no longer blocks later automatic retries for the rest of the browser session.
- Local and USB file-list tabs now use the selected printer device as their auto-load target, matching their service-based request path.
- Preserved already known ACE boxes when Anycubic sends a single-box `multi_color_box` MQTT update, preventing the secondary ACE Pro from sporadically disappearing in two-ACE setups.

## 0.3.5-beta.3

### Fixed

- Local and USB file-list service calls now establish the MQTT action connection before requesting printer files, matching the existing button path and avoiding delayed or missing responses when MQTT was not already active.
- The local and USB file-list tabs now show explicit loading, empty, and not-loaded messages instead of leaving the content area blank while waiting for a printer response.

## 0.3.5-beta.2

### Fixed

- Fixed the first-open auto-load behavior for local and USB file-list tabs. A failed or too-early auto-load attempt no longer blocks later automatic retries for the rest of the browser session.
- Local and USB file-list tabs now use the selected printer device as their auto-load target, matching their service-based request path.

## 0.3.5-beta.1

### Added

- Added a diagnostic `debug_set_light_status` service to test explicit Anycubic light command types per printer without changing the existing light entity IDs.

## 0.3.4

### Fixed

- Preserved already known ACE boxes when Anycubic sends a single-box `multi_color_box` MQTT update, preventing the secondary ACE Pro from sporadically disappearing in two-ACE setups.

## 0.3.3

### Fixed

- Mapped Anycubic print status code `9` to `leveling` so bed leveling no longer appears as `unknown` while the printer is busy.
- Fixed dashboard-card ETA formatting to use the browser/Home Assistant local time instead of UTC.

## 0.3.2

### Fixed

- Added explicit `dark_icon.png` and `dark_logo.png` brand assets so Home Assistant 2026.3+ can resolve both light and dark brand image variants from the local custom integration package.

### Notes

- Older Home Assistant versions and current HACS download lists may still use the public brands CDN and can show a generic placeholder there. The local brand assets are only available through Home Assistant's local brands proxy.

## 0.3.1

### Fixed

- Suggested the compatibility entity ID suffix `job_z_thickness` for the existing internal `job_z_thick` layer-height sensor key.
- Added the missing local brand logo file next to the existing local brand icon for Home Assistant 2026.3 and newer.
- Rebuilt the bundled dashboard card so its visible console version matches the integration release.

### Notes

- Existing installations can use the `anycubic_ha_integration.migrate_entity_ids` service to rename an existing `job_z_thick` entity to the compatible `job_z_thickness` entity ID after testing with `dry_run: true`.
- HACS can only offer updates automatically when the integration was installed as a HACS custom repository. Manual installations still need manual replacement.
- HACS may still show a generic placeholder icon in its downloads list until HACS itself switches that view to Home Assistant's local brands proxy for custom integrations.

## 0.3.0

### Added

- Added the native Home Assistant `light.*` entity for Anycubic camera light control.
- Added the side view camera panel with manual stream start, zoom, fullscreen, and optional per-printer Home Assistant `camera.*` mappings.
- Added cautious first-open auto-loading for local, USB, and cloud file-list tabs.
- Added local and USB file print preparation from the panel, with printer selection and optional ACE slot mapping.
- Added stable English entity-ID suggestions plus the `migrate_entity_ids` service for older localized entity IDs.
- Added release safety checks for synchronized versions, private-data patterns, and tag/release collisions.

### Changed

- Kobra X camera light now uses initial command type `3`, matching the value confirmed through Slicer/MQTT behavior. This fixes the Home Assistant restart case where the light command failed until the Slicer toggled the light once.
- Kobra X ACE/material handling now treats ACE-reserved internal rack slots as ACE feed entries instead of normal filament slots.
- ACE/material spool layout keeps dynamic slot data while rendering up to four evenly sized spool items per row.
- The built-in panel and dashboard-card entity lookups now expect stable English technical entity IDs instead of localized German fallback IDs.
- Local and USB file views clear stale folder data immediately during folder changes.
- Camera streams in the side view start only when Play is pressed and stop on Stop, printer change, or leaving the view.

### Fixed

- Reduced known Kobra X MQTT warning noise for progress reports without temperature fields, `aux_fan_speed_pct`, `z_comp`, `video/initSuccess`, and known `buried` reports.
- Handled `list_mode` in local and USB file-list MQTT reports.
- Fixed the file-list path coordinator crash from the withdrawn `0.1.9` release.
- Fixed sensor setup issues from `0.1.6`.
- Prevented offline printers from also appearing as available or busy.

### Notes

- MQTT-dependent data can take a short time to initialize after a Home Assistant restart. During that window, MQTT/peripheral states may temporarily appear inactive or unknown.
- Kobra S1 basic functions are reported, while camera and chamber light support remain open for further feedback.
