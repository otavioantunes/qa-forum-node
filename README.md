# QA Forum

A Q&A forum web application I built in January 2024 with Node.js, Express, Sequelize, and PostgreSQL. Users can post questions, view them on the homepage, and submit answers — similar to a simplified Stack Overflow.

## Features

- **Question Management** — Create questions with a title and description
- **Answer System** — Submit answers to any question; answers are displayed in reverse chronological order
- **Question Listing** — Homepage displays all questions sorted by newest first
- **Server-Side Rendering** — EJS templates with Bootstrap for a clean, responsive UI

## Tech Stack

- Node.js
- Express 4
- Sequelize 6 (ORM)
- PostgreSQL
- EJS (templating)
- Bootstrap 4

## Project Structure

```
├── index.js                    # Entry point and all routes
├── database/
│   ├── database.js             # Sequelize connection config
│   ├── Question.js             # Question model (title, description)
│   └── Answer.js               # Answer model (body, questionId)
├── views/
│   ├── index.ejs               # Home page (question list)
│   ├── ask.ejs                 # New question form
│   ├── question.ejs            # Question detail + answers
│   └── partials/
│       ├── header.ejs          # HTML head
│       ├── navbar.ejs          # Navigation bar
│       └── footer.ejs          # Scripts
└── public/
    ├── css/                    # Bootstrap + custom styles
    └── js/                     # Bootstrap JS
```

## Database Schema

| Table | Columns | Description |
|-------|---------|-------------|
| **questions** | id, title, description, createdAt, updatedAt | Stores user questions |
| **answers** | id, body, questionId, createdAt, updatedAt | Stores answers linked to a question |

## Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | List all questions |
| GET | `/ask` | New question form |
| POST | `/questions/save` | Create a question |
| GET | `/question/:id` | View question and its answers |
| POST | `/answers/save` | Submit an answer |

## How to Run

1. Clone this repository

2. Install dependencies:

```bash
npm install
```

3. Make sure PostgreSQL is running and create the database:

```sql
CREATE DATABASE qaforum;
```

4. Copy the environment file:

```bash
cp .env.example .env
```

5. Start the server:

```bash
npm start
```

6. Access `http://localhost:8080` in your browser

Sequelize will automatically create the tables on first connection.
