# Basic CRUD API with Node.js, Express, MongoDB, JWT, and bcrypt

This is a RESTful API built with Node.js, Express.js, MongoDB, JWT for authentication, and bcrypt for password hashing. It includes user authentication and CRUD operations for notes.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (user and admin roles)
- CRUD operations for notes
- Protected routes with middleware
- Error handling and logging

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Logging**: Morgan
- **Email**: Nodemailer (configured but not used in this demo)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud service like MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd basic-crud-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add the following:

   ```
   MONGO_URI=mongodb://localhost:27017/basic-crud-app
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   NODE_ENV=development
   ```

4. Start MongoDB service (if running locally):

   ```bash
   # On Windows
   net start MongoDB

   # On macOS
   brew services start mongodb/brew/mongodb-community

   # On Linux
   sudo systemctl start mongod
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000`.

## API Endpoints

### Authentication

#### Register User

- **POST** `/api/auth/register`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: User object with JWT token

#### Login User

- **POST** `/api/auth/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: User object with JWT token

### Notes (Protected Routes - Require Authentication)

#### Get All Notes

- **GET** `/api/notes`
- **Headers**: `Authorization: Bearer <token>`

#### Get Single Note

- **GET** `/api/notes/:id`
- **Headers**: `Authorization: Bearer <token>`

#### Create Note

- **POST** `/api/notes`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "title": "My Note",
    "content": "This is the content of my note."
  }
  ```

#### Update Note

- **PUT** `/api/notes/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content."
  }
  ```
- **Access**: Owner of the note or admin

#### Delete Note

- **DELETE** `/api/notes/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Access**: Owner of the note or admin

## Project Structure

```
basic-crud-app/
├── config/
│   ├── auth.js          # JWT authentication middleware
│   └── db.js            # MongoDB connection
├── controllers/
│   ├── note.controller.js    # Note CRUD operations
│   └── user.controller.js    # User authentication
├── models/
│   ├── note.models.js        # Note schema
│   └── user.models.js        # User schema
├── routes/
│   ├── note.routes.js        # Note routes
│   └── user.routes.js        # Auth routes
├── utils/
│   └── sendEmail.js          # Email utility (not used)
├── .env                      # Environment variables
├── .gitignore               # Git ignore file
├── app.js                   # Main application file
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## Testing with Postman

1. **Register a user**:

   - Method: POST
   - URL: `http://localhost:5000/api/auth/register`
   - Body: raw JSON with name, email, password

2. **Login**:

   - Method: POST
   - URL: `http://localhost:5000/api/auth/login`
   - Body: raw JSON with email, password
   - Copy the token from response

3. **Create a note**:

   - Method: POST
   - URL: `http://localhost:5000/api/notes`
   - Headers: `Authorization: Bearer <token>`
   - Body: raw JSON with title and content

4. **Get all notes**:

   - Method: GET
   - URL: `http://localhost:5000/api/notes`
   - Headers: `Authorization: Bearer <token>`

5. **Update/Delete notes** using the respective endpoints with the note ID.

## Security Features

- Passwords are hashed using bcrypt before storing in the database
- JWT tokens are used for session management
- Routes are protected with authentication middleware
- Role-based access control for admin functions
- Input validation and error handling

## Learning Objectives Achieved

- ✅ Implement authentication using bcrypt and JWT
- ✅ Protect routes and manage access with middleware
- ✅ Perform CRUD operations on a MongoDB collection
- ✅ Structure and deploy an Express.js backend app
- ✅ Document RESTful APIs (this README)

## Future Enhancements

- Add input validation with libraries like Joi or express-validator
- Implement refresh tokens for better security
- Add rate limiting to prevent abuse
- Implement email verification for registration
- Add pagination for large datasets
- Add unit and integration tests

## License

This project is for educational purposes.
