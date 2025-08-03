
## 1. Major Issues Identified:

-> **a. SQL Injection Vulnerability**:
    - The code used string interpolation directly in SQL queries (e.g., `f"SELECT * FROM users WHERE id = '{user_id}'"`), which exposes the application to **SQL injection** attacks.
    - **SQL Injection** can allow an attacker to manipulate the database, potentially exposing sensitive data or compromising the system.

-> **b. Plain-Text Password Storage**:
    - The passwords were stored in **plain text** in the database. This is a **critical security issue** since anyone who has access to the database can view users' passwords.

-> **c. Lack of Input Validation and Sanitization**:
    - There was **no validation** on incoming data from users (such as the `name`, `email`, and `password`). This leaves the application vulnerable to invalid data, which could potentially lead to issues in the database.
    - There was also no **sanitization** of user inputs, which could lead to malicious code being inserted into the system.

-> **d. Error Handling**:
    - The application did not have centralized error handling. Errors in database operations or invalid inputs were either not handled properly or would cause the application to crash.
    - Error responses were not standardized, making it difficult to manage or debug issues.

-> **e. Lack of Authentication and Authorization**:
    - There was **no authentication or session management** in place. The login system simply checked for matching email and password, and the rest of the routes were accessible without any form of security check.
    - **Login implemented via GET request**, which is not appropriate since **login** should be done via **POST** to avoid passing credentials in the URL.

-> **f. Hardcoded Data**:
    - The `password` field was inserted into the database directly without any checks or encryption. Additionally, data like `host` and `port` were hardcoded.

-> **g. Response Formats**:
    - The responses were not standardized. For instance, the `GET /user/:id` endpoint returned raw data, making it inconsistent with the rest of the API, which returned JSON.

-> **h. login handling**:
    - implemented using GET method which is not standard method.


## 2. Changes Summary for the User Management System:

### Changes Made:

1. **Case Sensitivity Fix for Authorization Header**:
   - The `protectRoute` middleware was updated to handle both `authorization` and `Authorization` headers to ensure token extraction works regardless of how the header is passed.

2. **Simplified `verifyToken` Usage**:
   - Removed the unnecessary `try/catch` block in the `protectRoute` middleware. Since `verifyToken` returns `null` for invalid or expired tokens, we no longer need to rely on `catch` for error handling.
   - The middleware now directly checks if `verifyToken` returns `null`, signaling an invalid or expired token.

3. **JWT Authentication Implemented**:
   - **JWT authentication** was implemented to securely manage user sessions. This is now part of the login system, ensuring **secure token-based authentication** rather than relying on session IDs or plain text passwords.

4. **General Improvements**:
   - Improved readability and streamlined the logic for token extraction and validation.
   - Updated the tests to ensure proper token handling in the Authorization header.

### Justification for Architectural Decisions:

1. **Authorization Header Handling**: 
   - Handling both `authorization` and `Authorization` in the middleware ensures that the application works regardless of how the headers are passed (case sensitivity).

2. **JWT Authentication**: 
   - Implementing **JWT authentication** adds a secure token-based system for handling user sessions. This replaces the need for managing sessions in memory or using cookies, making the application more scalable and secure.

3. **Simplified Error Handling**:
   - The `verifyToken` function is designed to return `null` for invalid tokens, so removing the `try/catch` block simplifies the code and improves error handling clarity.

### Trade-offs Made:

- **Removed `catch` block**: The decision to remove the `catch` block in favor of directly checking the result of `verifyToken` simplifies the code but relies on the assumption that `verifyToken` will always return `null` for invalid tokens.
  
- **Performance vs. Security**: The decision to implement **JWT authentication** increases security but also introduces the overhead of managing token expiration and validation. This trade-off is necessary to provide a robust authentication mechanism for the application.

- **Modularizing the code**: The move toward modularization and introducing validation and sanitization has increased complexity. However, this makes the application easier to maintain, extend, and secure in the long run.

### Additional Notes:

- This approach assumes that the token validation function (`verifyToken`) is working correctly and that the JWT format is valid. No external libraries (like `jwt-decode`) were used here, as `jwt.verify()` handles both decoding and validation.

## 3. Assumptions and Trade-offs:

### Assumptions:
- **Security**: I implemented basic security by hashing passwords, but **session management** and **role-based access control (RBAC)** are not fully implemented. If more time were available.

- **Error Handling**: I made error messages consistent, assuming that error responses should be generic in production but detailed in development.

### Trade-offs:
- **Performance vs. Security**: The decision to implement **bcrypt hashing** adds an extra computation step during both user creation and login. While this slightly impacts performance, the security benefits far outweigh the performance cost, especially for sensitive data like passwords.

- **Code Complexity**: Modularizing the code and introducing validation and sanitization has increased the complexity. However, this makes the application easier to maintain, extend, and secure in the long run.


## 4. What Would I Do With More Time?

With more time, the following improvements would be made:

1. **Rate Limiting**:
   - Implement **rate limiting** (using `express-rate-limit`) to prevent brute-force attacks.

2. **Security Enhancements**:
   - Implement **helmet** middleware to add HTTP security headers and mitigate various attacks such as **XSS** and **clickjacking**.
