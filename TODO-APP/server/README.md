# TODO App API (Express + MongoDB)

This folder contains the **backend API** for the TODO application.
The API is built with **Express** and **Mongoose** and exposes a small set of endpoints that a frontend can use to create, read, update, and delete todo items.

---

## ✅ Quick Start

### 1) Install dependencies

```bash
cd server
npm install
```

### 2) Configure environment variables

Create a `.env` file in the `server/` folder (already provided in this repo) with the following variables:

```env
PORT=3000
MONGO_URL=mongodb://localhost:27017/todo-app
```

> You can change `PORT` to any available port and `MONGO_URL` to point to your MongoDB instance (Atlas, Docker, local, etc.).

### 3) Run the server

```bash
npm run dev
```

Then open `http://localhost:3000` (or the port you configured).

---

## 🧠 API Overview

All routes are mounted under:

**`/api/todo`**

Base URL (local dev): `http://localhost:3000/api/todo`

The API is JSON-first and expects `Content-Type: application/json` for POST requests.

---

## 📦 Todo Model

A todo item has the following shape:

```json
{
  "_id": "<mongo-id>",
  "title": "string",
  "description": "string",
  "completed": false,
  "createdAt": "2026-...",
  "updatedAt": "2026-..."
}
```

---

## 📌 Endpoints

### 1) Create Todo

- **URL:** `POST /api/todo/add`
- **Body (JSON):**
  - `title` (string, required)
  - `description` (string, required)

#### Example Request

```json
POST /api/todo/add
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

#### Success Response (200)

```json
{
  "success": true,
  "message": "Todo Added Successfully"
}
```

#### Error Responses

- `400` if required fields are missing:

```json
{ "message": "All fields are required" }
```

- `500` if a server/database error occurs:

```json
{ "message": "Internal Server Error" }
```

---

### 2) Get All Todos

- **URL:** `GET /api/todo/get-all`
- **Response:**

```json
{
  "success": true,
  "todos": [
    {
      "_id": "...",
      "title": "...",
      "description": "...",
      "completed": false,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### 3) Update Todo

- **URL:** `POST /api/todo/update`
- **Body (JSON):**
  - `todoId` (string, required)
  - `completed` (boolean, required)

This endpoint is typically used to toggle the completed state of a todo.

#### Example Request

```json
POST /api/todo/update
Content-Type: application/json

{
  "todoId": "64f0f8a4e2f1b9d2c1234567",
  "completed": true
}
```

#### Success Response (200)

```json
{
  "success": true,
  "message": "Todo Updated Successfully"
}
```

#### Error Responses

- `400` when required fields are missing:

```json
{ "message": "Please provide details" }
```

- `500` on server/database issues:

```json
{ "message": "Internal Server Error" }
```

---

### 4) Delete Todo

- **URL:** `POST /api/todo/remove`
- **Body (JSON):**
  - `todoId` (string, required)

#### Example Request

```json
POST /api/todo/remove
Content-Type: application/json

{
  "todoId": "64f0f8a4e2f1b9d2c1234567"
}
```

#### Success Response (200)

```json
{
  "success": true,
  "message": "Todo Deleted Successfully"
}
```

#### Error Responses

- `400` when `todoId` is missing:

```json
{ "message": "Please provide todoId" }
```

- `500` on server/database issues:

```json
{ "message": "Internal Server Error" }
```

---

## 🎯 Frontend Integration (Example)

Below is an example using `fetch` for the most common operations.

```js
const API_BASE = "http://localhost:3000/api/todo";

// Get all todos
async function fetchTodos() {
  const res = await fetch(`${API_BASE}/get-all`);
  return res.json();
}

// Add a todo
async function addTodo(title, description) {
  const res = await fetch(`${API_BASE}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return res.json();
}

// Update a todo
async function updateTodo(todoId, completed) {
  const res = await fetch(`${API_BASE}/update`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ todoId, completed }),
  });
  return res.json();
}

// Delete a todo
async function deleteTodo(todoId) {
  const res = await fetch(`${API_BASE}/remove`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ todoId }),
  });
  return res.json();
}
```

---

## ⚠️ Notes / Gotchas

- The API uses **POST** for updates and deletes (not DELETE/PATCH). The payload is expected to be in the request body.
- The `update` endpoint only accepts `completed` and `todoId` (no other fields).
- Responses are always JSON.

---

## ✅ Troubleshooting

- If you see `Database Connected Successfully` in the server output, MongoDB connection is fine.
- If the server crashes on startup, check that `MONGO_URL` is correct and that MongoDB is running.
- If CORS issues occur, the backend allows all origins by default (`origin: "*"`).

---

If you want this API to return the updated todo object on update/create, I can help you adjust the controllers accordingly.
