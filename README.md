# REST API with Express.js

## Day 13 – Nexorabloom Full-Stack Internship

### Project Overview
A RESTful API built using Node.js and Express.js to perform CRUD operations on user data.

### Technologies Used
- Node.js
- Express.js
- JavaScript
- REST API
- HTTP Methods
- JSON

### Features
- Retrieve all users
- Retrieve a user by ID
- Add a new user
- Update existing user details
- Delete a user
- Search users by name
- Filter adult users (age 18 or above)
- Retrieve all user email addresses

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get user by ID |
| POST | `/users` | Add a user |
| PUT | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |
| GET | `/users/search?name=Rahul` | Search users |
| GET | `/users/adults` | Get adult users |
| GET | `/users/emails` | Get all email addresses |

### Installation and Setup

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

4. Open:

`http://localhost:3000/users`

### Note
This project uses an in-memory array for storing user data. Data resets when the server restarts.

### Author
Ghulam Mohammed Khan Asim

**Nexorabloom Full-Stack Internship – Day 13**