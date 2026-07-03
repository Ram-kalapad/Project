# Use Case Diagram

```mermaid
flowchart LR

Student((Student))
Librarian((Librarian))
Admin((Admin))

Login([Login])
Search([Search Book])
Borrow([Borrow Book])
Return([Return Book])
Reserve([Reserve Book])
Recommend([View Recommendations])
Manage([Manage Books])
Reports([Generate Reports])

Student --> Login
Student --> Search
Student --> Borrow
Student --> Return
Student --> Reserve
Student --> Recommend

Librarian --> Manage

Admin --> Reports
Admin --> Manage
```
