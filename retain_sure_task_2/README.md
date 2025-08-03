# URL Shortener Service

This project implements a simple URL shortener service. The application allows users to shorten a URL and retrieve analytics such as the click count.

## Key Features
- **URL Shortening**: Convert long URLs into short ones.
- **Redirection**: Redirect users to the original URL.
- **Analytics**: View the click count for each short URL.
- **Concurrency**: Handles multiple requests for URL shortening simultaneously.

## Implementation Choices
- **In-memory storage**: The URL mappings are stored in-memory (using an object). This was chosen for simplicity, but this could be improved by using a database for persistence.
- **Concurrency**: We ensured the application handles concurrent requests by using a lock mechanism when storing URL mappings.
- **`axios` for HTTP requests**: I chose `axios` because of its built-in features like interceptors, automatic JSON parsing, and error handling. It simplifies the handling of HTTP requests.

## How to Run
1. Clone the repository.
2. Run `npm install` to install the dependencies.
3. Start the server with `npm run dev`.
4. Run the tests with `npm test`.

## Known Issues
- The current implementation uses in-memory storage, meaning data will be lost when the application restarts.
