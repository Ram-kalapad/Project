# Activity Diagram

```mermaid
flowchart TD

Start --> Login
Login --> Search
Search --> Available?

Available? -->|Yes| Issue
Available? -->|No| Notify

Issue --> Update
Update --> End

Notify --> End
```
