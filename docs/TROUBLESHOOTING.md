# Troubleshooting

| Result | Meaning | Next action |
|---|---|---|
| `SETUP BLOCKED — READ ONLY` | The AI can see sources but cannot persist updates | Enable write actions or use another supported workspace |
| `SETUP BLOCKED — ROOT AMBIGUOUS` | More than one folder could be the project root | Identify the exact connected root |
| `SETUP BLOCKED — NO PROJECT SOURCES` | No useful project files were found outside `_SETUP` | Add an overview and current working files |
| `INSTALLATION FOUND` | Active memory already exists | Choose Validate, Upgrade, or Cancel |
| `NEEDS REPAIR` | A file, field, path, or reference is incomplete | Repair the named canonical file and validate again |
| `PENDING_SYNCHRONIZATION` | An update was written only partly | Freeze state changes and reconcile the named files |
| `INTAKE NOT READY` | A fresh chat cannot reconstruct required state | Fix missing or conflicting memory and rerun in another fresh chat |
| `FAIL` | The fresh-chat response differs materially from canonical files | Review listed mismatches; do not broaden project work |

Adding a Google Drive folder as a project source does not by itself prove write capability. The setup probe is mandatory.

Do not solve a blocked installation by asking the user to edit six templates manually; fix the connection, scope, or installer.
