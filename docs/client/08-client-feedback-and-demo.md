# Beyond client review and final demonstration

## Feedback and how to try each change

| Topic | Where to find it and what it does |
| --- | --- |
| Stage Type | In the experiment editor, Stage type sets the main response format and relevant controls for a stage. Use Instructions for reading, Short answer for a written response or Video oral answer for a recorded response. Changing the type can convert the default response component. Review any existing questions after a change. |
| Likert Scale | In **Components → Likert scale**, enter the statement and edit the ordered response labels. The default runs from Strongly disagree to Strongly agree. Add one component per statement. The selected label appears in answer exports. |
| Copy and paste | Choose a **Short answer** or **Fill in the blank** stage. Under **Stage features**, enable **Record copy and paste**. During a live session the platform logs copy/paste actions, text and timestamps within the study page on that stage. Review these in the event timeline or Activity CSV. |
| Exported files | In the export dialog, choose **Download file and column guide**. It explains the workbook sheets, answer and activity CSV columns, chart SVGs, study design JSON, and recording files. The detailed field reference is also in the repository README. A workbook downloaded from a session card covers its experiment. Session CSVs scope the data to the selected session. |
| Resize text boxes | Drag the bottom edge of a stage text area to make it taller. Select **Expand editor** to work in a large dialog for stage text, text question prompts, consent clauses or the storage notice. The editor keeps changes in the study draft. |
| AI panel width | On a wide screen, drag the assistant’s left edge or focus the handle and use the Left and Right arrow keys. It is available in previews and in live AI-enabled stages. On narrow screens the assistant appears below the task. |
| Screen recording | Live stages configured for screen recording require an active share. When a share ends, the platform locks answers and progression, saves the segment where possible, and asks the participant to resume sharing. The operating system and browser retain their Stop Sharing controls. The platform records interruptions and supports ending participation. |
| Participant codes | Open **Participant codes** in the editor and select **Deactivate** for a generated code. It blocks admission and access checks for that code. Select **Reactivate** to permit it again, subject to recruitment and session rules. Saved responses remain available. |
| Participant review | **Visualization results** opens on **All my experiments**. Choose a study in **Experiment** to narrow the view. An experiment with no captured session has no result rows. Researcher results follow study ownership. An administrator can review sessions owned by other researchers under **Administration**. |
| Client study flow | **Load client example stages** inserts the prepared client study template into a draft and replaces its current stages after confirmation. Review the consent wording, instructions, and configured features before publishing. Use this when starting a new draft for that study. |
| Participant Data and Storage Notice | The participant reads this before joining. Use it to describe what is collected, where it is stored, who may access it and the retention period. Configure the actual server destination for new uploads separately in **Workspace settings → Storage**. |
| Reuse a study | Open the experiment actions menu and choose **Download study design**. On the dashboard, choose **Import study design** and select that JSON file. The import creates a new draft. Reattach study materials and configure access codes and AI for the new draft. |
| Supervisor link | The production Compose configuration is ready for an approved HTTPS host. A supervisor URL will be available once that host and access are configured and tested. Use synthetic demonstration records for supervisor testing unless migration of research data is approved. |

Browser screen sharing requires active user permission. See [MDN Screen Capture API](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia).

## Settings and maintenance

- AI provider and model settings are under **Workspace settings → AI API keys**. Configure a common connection or an experiment override, save it, then test the saved connection.
- Use the browser’s download settings to choose the local destination of exported files. The **Storage** section in the workspace controls where the server writes new uploads and recordings.
- Use Administration to manage researchers and platform policies. For host, domain, storage mounts, backup, restore and release updates, follow [Deployment and data migration](deployment-and-data-migration.md).
- The complete [User guide](user-guide.md) covers publishing, participation, results and administration.

## Suggested 60-minute online demo

| Minutes | Show |
| --- | --- |
| 0–8 | Architecture and data flow. React browser app, FastAPI, PostgreSQL, file storage and AI provider. Show where authentication and study ownership are checked. |
| 8–23 | Researcher. Open the prepared study. Show consent, the design task, Likert labels, clipboard capture, disclosure, AI settings, and issue/deactivate/reactivate a test code. |
| 23–38 | Participant. Join with a test code, consent, work through the task, use the assistant, submit an answer and demonstrate an interrupted screen share followed by a restart. |
| 38–50 | Researcher and Administrator. Open the captured records, filter the results, export files, and show administrator access across researchers. |
| 50–60 | Supervisor questions, deployment access, documentation and remaining acceptance items. |

Before the call, confirm the time with the supervisors, check the approved review URL or local fallback, rehearse with the target browser, verify camera/microphone permissions, test the AI credentials, and use disposable test codes for live participation. Keep the proposal, source, deployment instructions, export reference and user guide available.
