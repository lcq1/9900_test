# Beyond export file and column reference

### Downloading and Opening Files

Use an experiment's export action on the **Dashboard** and select **Download Excel**. The **Visualization results** page also provides **Download Excel** on each session card. That session-card action exports the entire experiment containing the session, rather than only that session.

The workbook is named after the experiment code, for example `EXP-12345678.xlsx`. The frontend uses the server-provided filename and falls back to `experiment.xlsx` when that header is unavailable. Open the workbook in Excel or another compatible spreadsheet application. Enable cell wrapping to read long AI histories and activity timelines.

CSV remains available through authenticated export endpoints:

| Endpoint | Scope |
| --- | --- |
| `/api/experiments/{experiment_id}/results.csv?view=answers` | Answers for the researcher's experiment. |
| `/api/experiments/{experiment_id}/results.csv?view=activity` | Activity for the researcher's experiment. |
| `/api/admin/experiments/{experiment_id}/results.csv?view=answers` | Administrator experiment export; `activity` is also supported. |
| `/api/participant/sessions/{session_id}/csv?view=answers` | One session; `activity` is also supported and researcher authorization is required. |

Omitting `view` selects `answers`. CSV files use UTF-8 with a byte-order mark and CRLF line endings. Import them as UTF-8 comma-separated text when an application does not detect the format automatically.

### Excel Workbook Structure

| Sheet | Purpose |
| --- | --- |
| `Study information` | Experiment identity, creation/export times, publication records, and published stage/component snapshots. |
| `V1`, `V2`, ... | One sheet per published version, with one row per participation session bound to that version. A version without sessions still has its header row. |
| `Unknown legacy version` | Sessions whose original published version cannot be established. Appears only when needed. |

The first publication creates `V1`. A later **Publish** creates the next version only when the experiment name, stage configuration, or full-screen setting differs from the immediately preceding publication. Saving `Draft` does not create a version. Repeated publication, or unpublishing and republishing unchanged content, reuses the existing version. `Draft` changes reverted before publication do not create a version. Returning to an older configuration after a different publication does create a new version because it differs from the latest publication.

Sessions remain bound to their captured publication snapshot. Later edits do not move their data to a newer sheet. Existing historical versions are retained; the current rule does not merge older sheets retroactively. `Draft` saves update the current editable experiment but do not write configuration-history snapshots. Unchanged republications do not write new history records. The workbook excludes draft-change and unchanged-republication records from older installations. Experiment API key changes are separate from experiment content and do not create publication versions.

### Excel Field Reference

`Study information` has these columns:

| Field | Meaning |
| --- | --- |
| `Category` | Metadata category, publication, published stage, or published component. |
| `Version` | Published version number associated with the record, when applicable. |
| `Time (Australia/Sydney)` | Record time in Sydney local time, displayed to the second with its UTC offset. |
| `Content / Full configuration` | Metadata value, explanatory text, or JSON configuration snapshot. |
| `Actor ID` | Researcher identifier recorded for the operation, when available. |

Version and legacy sheets have these columns:

| Field | Meaning |
| --- | --- |
| `Participant code` | Participant-supplied identifier. Multiple sessions can use the same code. |
| `Session ID` | Unique participation-session identifier; use it to distinguish repeated participation. |
| `Version` | `V1`, `V2`, etc., or `Unknown legacy version`. |
| `Completion status` | `Completed` when a completion timestamp exists; otherwise `In progress`. This field does not separately label aborted sessions. |
| `Started at (Australia/Sydney)` | Session start time, displayed to the second. |
| `Completed at (Australia/Sydney)` | Completion time, displayed to the second; blank if no completion timestamp exists. |
| `Dynamic question columns` | Published stage/question text followed by the component ID in square brackets. Each cell contains the saved response, updated by captured answer-change events when available. |
| `Successful AI turns` | Number of explicitly linked, successfully saved AI request/reply pairs. Legacy counts may be `Unknown (legacy record)`. |
| `AI history` | Chronological linked AI turns, including time, stage, provider/model, request ID, user prompt, and AI reply. Unconfirmed legacy browser events are marked accordingly. |
| `Activity timeline` | Chronological activity records stored as formatted JSON blocks. Fields follow the activity CSV reference below. |

Unknown historical questions are labeled `Original question ID (legacy question unknown): {component_id}`. They are not relabeled using the current experiment configuration.

### CSV Views and Field Reference

The `answers` view contains one row per session. Its fixed columns are:

| Field | Meaning |
| --- | --- |
| `Study` | Experiment name. |
| `Study code` | Experiment access code. |
| `Participant` | Participant code. |
| `Completion status` | `Completed` or `In progress`, based on whether a completion timestamp exists. |
| `Started at (Australia/Sydney)` | Session start time, including milliseconds. |
| `Completed at (Australia/Sydney)` | Completion time, including milliseconds; blank when absent. |
| `Session reference` | Session ID. |

Additional columns use `Stage {position} - {stage name} / Q{number} - {question text}` as their general naming pattern; the actual separator is an en dash. A response component label is appended in parentheses when it differs from the preceding text prompt. Unmatched answer components use `Unmatched question - {component_id}`, also with an en dash. Unlike the Excel workbook, CSV does not create separate version sheets and its question map comes from the current experiment configuration.

The `activity` view contains individual event, consent, and recording records:

| Field | Meaning |
| --- | --- |
| `Study` | Experiment name. |
| `Study code` | Experiment access code. |
| `Participant` | Participant code. |
| `Completion status` | Session completion marker. |
| `Time (Australia/Sydney)` | Record timestamp converted to Sydney local time; milliseconds in CSV, seconds in the workbook timeline. |
| `Stage` | Resolved stage label, or an unmatched-stage reference. |
| `Question` | Resolved question label, or an unmatched-question reference. |
| `Activity` | Human-readable event name, such as `Stage opened`, `Answer changed`, or `Recording saved`. |
| `Content` | Main text/value associated with the event. |
| `Details` | Remaining event metadata flattened into readable lines. |
| `Recording file` | Recording filename, when the record is associated with a saved recording. |
| `Recording download reference` | Authenticated recording API path; not an embedded recording or a public URL. |
| `Event order` | Captured event sequence number within the session; blank for standalone records without one. |
| `Unix time (ms)` | Captured Unix epoch milliseconds. |
| `Performance time (ms)` | Captured monotonic browser performance time for relative timing. |
| `Session reference` | Session ID. |
| `Record reference` | Event, consent, or recording record ID. |
| `Original event type` | Original event key, such as `stage_view`, `answer`, or `ai_prompt`. |
| `Original timestamp` | Original stored timestamp, retained for timing checks and analysis. |

### Values, Timestamps, and Limitations

- Export-generated labels are English. Experiment names, question text, answers, filenames, and AI conversation content retain their original language.
- Sydney timestamps include a UTC offset and follow daylight-saving changes. Use `Original timestamp`, `Unix time (ms)`, and `Performance time (ms)` for detailed timing analysis rather than the workbook's second-resolution display.
- Boolean values are written as `Yes` or `No`; arrays become newline-separated values; missing values are blank. A numeric zero remains `0`.
- Attachments are represented by their filename when available, or `Attachment recorded`. Embedded base64 file content is not included in readable export cells. Recordings remain separate files.
- Excel stores exported cells as text. CSV values that could be interpreted as spreadsheet formulas receive a leading apostrophe; this is intentional formula protection.
- Long workbook cells are split across adjacent columns with suffixes such as `1 / 2` and `2 / 2`. Rejoin those parts in column order when processing the full text.
- The workbook removes API keys, credential fields, and private storage paths from configuration metadata. Per-experiment API keys are stored separately and are not exported.
- If workbook row/column capacity or unsupported characters prevent a complete export, the backend returns an error instead of silently truncating the content.

## Other downloads

| File | What it contains |
| --- | --- |
| Study design JSON | The experiment settings, consent/disclosure text, and stage and question definitions. Use **Import study design** to create a new draft. Uploaded materials, access codes, AI credentials and participant records are excluded. |
| Chart SVG | A vector image of the selected visualisation or all six charts. The current experiment filter controls its scope. It contains plotted values and labels, with no spreadsheet columns. |
| Recording media | The captured camera or screen file listed under an individual session. The activity CSV includes its media filename and protected download route. |
| Study material | The original file uploaded by the researcher for the participant to open during a stage. Its internal format depends on the source file. |

The browser decides where downloads are saved. To choose a folder for each export, enable the browser setting to ask where to save downloads. **Workspace settings → Storage** controls where Beyond saves new uploads and recordings on the server.
