# Day 15 – CRUD Operations with MongoDB (Mongoose In-Depth)

## Overview
A REST API built using Node.js, Express.js, MongoDB Atlas, and Mongoose. This project demonstrates CRUD operations, schema validation, query filtering, and MongoDB aggregation.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv

## Features

### User Management
- Create, retrieve, update, and delete users.
- Search users using query filters.
- Filter users by age and active status.
- Update users by ID or email.
- Update multiple users using `updateMany()`.
- Delete multiple users using `deleteMany()`.
- Assign admin and user roles.
- Retrieve all admin users.
- Calculate average user age.

### Product Management
- Create products.
- Retrieve all products or a product by ID.
- Update product details.
- Delete products.

### Mongoose Validation
- Required fields.
- Minimum and maximum age.
- Email format validation.
- Allowed user roles using enum.
- Minimum product price and stock values.

## API Endpoints

### Users

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Create user |
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get user by ID |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |
| GET | `/users/search` | Search users |
| GET | `/users/adults` | Get adults |
| GET | `/users/under-25` | Get users under 25 |
| GET | `/users/age-range` | Filter by age range |
| GET | `/users/aman-neha` | Filter by name |
| GET | `/users/by-email/:email` | Find by email |
| GET | `/users/emails` | Get user emails |
| GET | `/users/age/:min` | Filter by minimum age |
| GET | `/users/active` | Get active users |
| GET | `/users/admins` | Get admin users |
| GET | `/users/average-age` | Calculate average age |
| PUT | `/users/update-by-email/:email` | Update by email |
| PUT | `/users/increase-all-ages` | Increase all ages |
| DELETE | `/users/delete-older-than/:age` | Delete users above age |

### Products

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |

## Installation

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Start the server:

```bash
node server.js
```

Server runs at `http://localhost:3000`.

## Learning Outcomes
- Designed Mongoose schemas and models.
- Implemented CRUD operations.
- Practised MongoDB query operators.
- Applied schema validation.
- Used `findByIdAndUpdate()`, `findOneAndUpdate()`, `updateMany()`, and `deleteMany()`.
- Worked with MongoDB aggregation.

## Author
Ghulam Mohammed Khan Asim

GitHub: https://github.com/khanxstack
