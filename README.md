# Taskly — Student Task Manager

Taskly is a MERN-stack task management application designed to help students organise assignments and daily work. Users can create, view, edit, delete, search and filter tasks, set priorities and due dates, and mark tasks as completed.

## Features

- Create, read, update and delete tasks (CRUD).
- Task status: Pending, In Progress and Completed.
- Priority: Low, Medium and High.
- Search by title or description.
- Filter by status and priority.
- Due dates with overdue indication.
- Client-side and server-side validation.
- Loading, success and error feedback.
- Responsive layout for desktop and mobile.
- MongoDB persistence through Mongoose.

## Technology stack

- React 18 + Vite — frontend
- Node.js + Express — REST API
- MongoDB + Mongoose — database and data modelling
- Axios — HTTP requests
- CSS — responsive user interface

## Architecture

```text
Browser (React)
   | Axios HTTP requests
   v
Express REST API (Node.js)
   | Routes -> Controllers -> Mongoose Model
   v
MongoDB
```

Backend routes:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks; supports search, status and priority query parameters |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | API health check |

## Requirements

- Node.js 18 or later (Node.js 20 LTS recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Installation and execution

Open a terminal in the project root.

### 1. Configure the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_task_manager
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The API should be available at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 2. Configure the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` if you need to change the API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Testing checklist

Manually verify these workflows after starting MongoDB and both applications:

1. Create a task with a title, description, priority and due date.
2. Refresh the page and verify that the task remains in MongoDB.
3. Edit the title and priority and verify the updated values.
4. Mark a task completed, then mark it pending again.
5. Search using part of a title and description.
6. Filter by status and priority; combine search and filters.
7. Delete a task and confirm it disappears.
8. Try an empty or one-character title and verify validation.
9. Stop the backend and verify that the UI displays an error and retry option.
10. Try an invalid API ID and verify that the API returns a client error.

This repository includes a manual test plan, not automated test coverage. Add automated API and component tests before production use.

## Code0 development activity log

The assessment requires the Code0 VS Code extension. Install it from:
https://marketplace.visualstudio.com/items?itemName=frigga.code0

**Important:** Fill this section with your real Code0 interactions. Do not claim that Code0 performed work unless you actually used it. For each activity, save a prompt/output or other evidence where possible.

| # | Development activity | What Code0 helped with | What I independently verified | Final outcome |
|---|---|---|---|---|
| 1 | Backend API implementation | [Add your actual experience] | [Add checks you performed] | [Actual outcome] |
| 2 | MongoDB schema / validation | [Add your actual experience] | [Add checks you performed] | [Actual outcome] |
| 3 | React UI / API integration | [Add your actual experience] | [Add checks you performed] | [Actual outcome] |
| 4 | Error handling / debugging | [Add your actual experience] | [Add checks you performed] | [Actual outcome] |
| 5 | Review / refactoring | [Optional; add actual experience] | [Add checks you performed] | [Actual outcome] |

## Screenshots / demo

Add screenshots or a short screen recording after running and testing the application.

Suggested files:
- `docs/dashboard.png`
- `docs/create-task.png`
- `docs/mobile-view.png`

Do not add screenshots that do not show the actual running application.

## Known limitations

- No user authentication or separate student accounts.
- Tasks are stored in one shared collection; this starter project is intended for a single-user assessment demo.
- No pagination; all matching tasks are returned.
- Manual test plan is provided; automated tests are not yet included.
- The frontend checks that a due date is not in the past when submitting the form; server-side schema validation covers field types and allowed values but does not enforce a due-date business rule.

## Security notes

- Keep `.env` files and MongoDB credentials private.
- Never commit database passwords or API secrets.
- Configure CORS and environment variables appropriately before deployment.
- This is an assessment/demo application, not a production-ready multi-user service.

## Author

Add your name, college and contact details here before publishing.
