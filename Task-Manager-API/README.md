# Task Manager REST API

A simple REST API for managing tasks, built with Node.js, Express.js and MongoDB.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv

## Features

- Create a task
- Get all tasks
- Get a single task
- Update a task
- Delete a task
- Validation and error handling

## Installation

1. Clone the repository

```bash
git clone https://github.com/aditisomkuwar/Task-Manager-API.git
cd Task-Manager-API
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the root folder

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Start the server

```bash
node server.js
```

The server runs on `http://localhost:5000`

## API Endpoints

| Method | Endpoint       | Description       |
|--------|----------------|-------------------|
| POST   | /api/tasks     | Create a task     |
| GET    | /api/tasks     | Get all tasks     |
| GET    | /api/tasks/:id | Get a single task |
| PUT    | /api/tasks/:id | Update a task     |
| DELETE | /api/tasks/:id | Delete a task     |

## Task Model

| Field       | Type    | Required | Default |
|-------------|---------|----------|---------|
| title       | String  | Yes      | -       |
| description | String  | No       | -       |
| completed   | Boolean | No       | false   |

## Author

Aditi - CognoRise InfoTech Internship Project