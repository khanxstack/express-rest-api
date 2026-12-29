# Day 14 – Introduction to Databases (MySQL vs MongoDB) & Setup

## Project Overview

A REST API built using Node.js, Express.js, MongoDB Atlas and Mongoose. This project demonstrates database connectivity, MongoDB schemas and CRUD operations for Users and Products.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- JavaScript
- PowerShell for API testing

## Project Structure

```text
Day-13 rest-api/
│
├── models/
│   ├── User.js
│   └── Product.js
│
├── node_modules/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Database Configuration

MongoDB Atlas is used as the cloud database.

Environment variables are configured in `.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

**Note:** The `.env` file is excluded from GitHub to protect database credentials.

## Installation

Install dependencies:

```bash
npm install
```

Required packages:

```bash
npm install express mongoose dotenv
```

Start the server:

```bash
node server.js
```

Server URL:

```text
http://localhost:3000
```

## User API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Create a user |
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get user by ID |
| PUT | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |
| GET | `/users/search?name=Rahul` | Search users by name |
| GET | `/users/adults` | Get adult users |
| GET | `/users/emails` | Get user emails |
| GET | `/users/age/:min` | Get users older than a given age |
| GET | `/users/active` | Get active users |

## Product API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Database Models

### User Model

- name – String
- email – String
- age – Number
- isActive – Boolean (default: true)

### Product Model

- name – String
- price – Number
- category – String

## Assignments Completed

1. Created a Product model using Mongoose.
2. Implemented Product CRUD operations.
3. Added and tested the `isActive` Boolean field.
4. Implemented an API to retrieve active users.
5. Implemented age-based filtering using MongoDB query operators.
6. Connected the Express REST API to MongoDB Atlas.

## Testing Results

- User CREATE, READ, UPDATE and DELETE – Successful.
- Product CREATE, READ, UPDATE and DELETE – Successful.
- Active user filtering – Successful.
- Age-based filtering – Successful.
- MongoDB Atlas connection – Successful.

## Author

**Ghulam Mohammed Khan Asim**

GitHub: [@khanxstack](https://github.com/khanxstack)