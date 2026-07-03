# Sequence Diagram

```mermaid
sequenceDiagram
    actor Student
    participant ReactUI as Frontend (React)
    participant AuthAPI as Auth Controller
    participant BookAPI as Book Controller
    participant RecAPI as Recommendation Engine
    participant DB as MongoDB Atlas

    Student->>ReactUI: Logs in
    ReactUI->>AuthAPI: POST /api/auth/login
    AuthAPI->>DB: Verify credentials
    DB-->>AuthAPI: User Object
    AuthAPI-->>ReactUI: Auth Token/Session
    
    Student->>ReactUI: Views Dashboard
    ReactUI->>RecAPI: GET /api/recommendations/:id
    RecAPI->>DB: Fetch user's IssuedBooks
    DB-->>RecAPI: Borrowing history
    RecAPI->>DB: Fetch Books in same categories
    DB-->>RecAPI: Recommended books
    RecAPI-->>ReactUI: JSON Recommendations
    ReactUI-->>Student: Displays "Smart Recommendations"
```
