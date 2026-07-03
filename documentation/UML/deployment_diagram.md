# Deployment Diagram

```mermaid
flowchart LR

UserDevice[Student Browser]
Server[Web Server]
App[Application]
DB[(Database)]

UserDevice --> Server
Server --> App
App --> DB
```
