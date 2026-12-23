# TaskFlow API

## Overview
TaskFlow API is a simple backend project built using Node.js. It uses Node.js's built-in HTTP module to handle HTTP requests and return JSON responses.

## Technologies Used
- Node.js
- JavaScript (ES Modules)
- Built-in HTTP module
- Fetch API

## Available Routes

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/` | Welcome message | 200 |
| GET | `/health` | Checks server health | 200 |
| GET | `/unknown` | Handles unknown routes | 404 |

## Project Structure

```text
taskflow-api/
├── package.json
├── server.js
├── fetch.js
└── README.md
```

## How to Run

1. Start the server:

```bash
npm start
```

2. Open another terminal and run the fetch script:

```bash
npm run fetch
```

3. Open `http://localhost:3000/` in your browser to test the API.

## Testing

The API was tested using a web browser and the Fetch API. The home and health routes return HTTP 200, while unknown routes return HTTP 404.

## Author
Arsema Yeshidnber