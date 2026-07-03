# State Diagram

```mermaid
stateDiagram-v2

[*] --> Available

Available --> Reserved
Reserved --> Issued
Issued --> Returned
Returned --> Available
```
