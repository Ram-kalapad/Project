# Smart Library Management and Recommendation System
## Object-Oriented Analysis and Design (OOAD)


---

# 1. Introduction

The Smart Library Management and Recommendation System is a web-based application designed to automate library operations such as book searching, issuing, returning, renewal, reservation, and fine management. It also provides personalized book recommendations based on users' reading history, interests, and ratings.

The system improves efficiency, reduces manual work, and enhances the learning experience for students.

---

# 2. Problem Statement

Traditional library systems mainly focus on maintaining book records and manual transactions. They lack intelligent recommendation features and efficient automation for managing library resources.

This project aims to develop a smart library management system that automates library operations while providing personalized recommendations to users.

---

# 3. Requirement Analysis

## Functional Requirements

- User Login
- Book Search
- Book Issue
- Book Return
- Book Renewal
- Book Reservation
- Recommendation System
- Fine Calculation
- Notification System
- Admin Dashboard

## Non-Functional Requirements

- Secure Authentication
- High Performance
- Reliability
- Scalability
- User-Friendly Interface

---

# 4. Object-Oriented Analysis (OOA)

## Actors

- Student
- Librarian
- Admin

## Main Objects

- User
- Student
- Librarian
- Admin
- Book
- Transaction
- Reservation
- Recommendation Engine
- Fine

---

# 5. UML Diagrams

## 5.1 Use Case Diagram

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

---

## 5.2 Class Diagram

```mermaid
classDiagram

class User {
  +ObjectId _id
  +String name
  +String username
  +String password
  +String role
  +String status
  +Date createdAt
  +login()
  +signup()
}

class Member {
  +ObjectId _id
  +ObjectId userId
  +String name
  +String rollNumber
  +String phone
}

class Book {
  +ObjectId _id
  +String title
  +String author
  +String category
  +Number quantity
  +search()
}

class IssuedBook {
  +ObjectId _id
  +ObjectId memberId
  +ObjectId bookId
  +Date requestDate
  +Date issueDate
  +Date dueDate
  +Date returnDate
  +String status
  +Number finePaid
}

class Log {
  +ObjectId _id
  +Date date
  +String action
  +String details
}

class RecommendationController {
  +getRecommendations(memberId)
}

User "1" -- "1" Member : has profile
Member "1" -- "*" IssuedBook : makes
Book "1" -- "*" IssuedBook : is part of
RecommendationController ..> IssuedBook : reads history
RecommendationController ..> Book : fetches suggestions
```

---

## 5.3 Activity Diagram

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

---

## 5.4 Sequence Diagram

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

---

## 5.5 State Diagram

```mermaid
stateDiagram-v2

[*] --> Available

Available --> Reserved
Reserved --> Issued
Issued --> Returned
Returned --> Available
```

---

## 5.6 Deployment Diagram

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

---

# 6. Object-Oriented Design (OOD)

| Class | Attributes | Methods |
|------|------------|----------|
| User | id, name, email | login(), logout() |
| Student | borrowedBooks | borrowBook(), returnBook() |
| Librarian | employeeId | addBook(), removeBook() |
| Admin | adminId | manageUsers() |
| Book | title, author, status | search(), checkAvailability() |
| Transaction | issueDate, dueDate | calculateFine() |
| RecommendationEngine | history | recommendBooks() |

## OOAD Principles

### Encapsulation
Each class stores its own data and methods.

### Inheritance
Student, Librarian, and Admin inherit from the User class.

### Polymorphism
The login() method behaves differently for each user role.

### Abstraction
Users interact only with system functionalities without knowing internal implementation details.

---

# 7. Conclusion

The Smart Library Management and Recommendation System is designed using Object-Oriented Analysis and Design principles. The system is modular, scalable, secure, and easy to maintain. The recommendation engine enhances the traditional library system by providing personalized book suggestions, making the system more intelligent and user-friendly.
