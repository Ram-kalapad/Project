# Class Diagram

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
