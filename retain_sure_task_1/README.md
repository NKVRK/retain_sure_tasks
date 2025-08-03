## Setup Instructions 
-> 1.first run 'node init_db.js' to initialize the database with sample data.
-> 2.then run the application using 'npm run dev' 

## Additional commands
-> 1. run the command 'npm run test' to run the few critical test cases written in userController.test.js

## API Endpoints
Here are the main API endpoints exposed by the system:

- **POST** `/login`: Logs in a user and returns a JWT token.
    - **Body**:
      ```json
      {
        "email": "user@example.com",
        "password": "password123"
      }
      ```
    - **Response**:
      ```json
      {
        "message": "Login successful",
        "token": "<JWT_TOKEN>"
      }
      ```

- **GET** `/users`: Retrieves a list of all users (requires valid JWT token).
    - **Headers**:
      ```
      Authorization: Bearer <JWT_TOKEN>
      ```

- **GET** `/user/:id`: Retrieves a specific user by ID (requires valid JWT token).

- **POST** `/users`: Creates a new user.
    - **Body**:
      ```json
      {
        "name": "New User",
        "email": "newuser@example.com",
        "password": "newpassword"
      }
      ```

- **PUT** `/user/:id`: Updates an existing user (requires valid JWT token).
    - **Body**:
      ```json
      {
        "name": "Updated User",
        "email": "updateduser@example.com",
        "password": "updatedpassword"
      }
      ```

- **DELETE** `/user/:id`: Deletes a user by ID (requires valid JWT token).
