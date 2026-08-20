ConnectSphere

A full-stack LinkedIn-inspired social networking application. Users can create accounts, maintain a profile, publish image posts, like and comment on posts, and manage professional connection requests.

## Features

- JWT authentication stored in HTTP-only cookies
- Sign up, sign in, and sign out
- Editable profiles with profile photo, cover photo, headline, location, gender, skills, education, and experience fields
- Image and text posts
- Like/unlike posts and add comments
- Connection-request APIs: send, accept, reject, remove, view status, and list requests/connections
- Cloudinary-backed image uploads
- Socket.IO events for real-time post interactions and connection-status updates

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, Tailwind CSS, React Icons, Socket.IO Client |
| Backend | Node.js, Express, Mongoose, JWT, bcryptjs, Multer, Cloudinary, Socket.IO |
| Database | MongoDB |

## Project structure

```text
.
├── Backend/                 # Express API, MongoDB models, Socket.IO server
│   ├── config/              # Database, JWT, and Cloudinary configuration
│   ├── controllers/         # Authentication, user, post, and connection logic
│   ├── middleware/          # Cookie authentication and upload handling
│   ├── models/              # User, Post, and Connection schemas
│   └── routes/              # API route definitions
└── Frontend/linkedIn/       # React + Vite client
    └── src/
        ├── components/      # Feed, navigation, profile, and post UI
        ├── context/         # Authentication/server URL and user state
        └── pages/           # Home, login, and signup pages
```

## Prerequisites

- Node.js 18 or later
- A MongoDB database (local or Atlas)
- A Cloudinary account for image uploads

## Installation

1. Clone the repository and enter it.

   ```bash
   git clone <your-repository-url>
   cd "LinkedIn Clone MERN"
   ```

2. Install backend dependencies.

   ```bash
   cd Backend
   npm install
   ```

3. Create `Backend/.env` and add your configuration.

   ```env
   PORT=5000
   Mongo_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
   JWT_SECRET=replace-with-a-long-random-secret
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   NODE_DEVELOPMENT=development
   ```

4. Install frontend dependencies.

   ```bash
   cd ../Frontend/linkedIn
   npm install
   ```

## Run locally

Start the backend in one terminal:

```bash
cd Backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd Frontend/linkedIn
npm run dev
```

Open the Vite URL printed in the terminal, normally [http://localhost:5173](http://localhost:5173). The API and Socket.IO server run on `http://localhost:5000` by default.

## API routes

All routes except signup, login, and logout require the authentication cookie.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/logout` | Sign out |
| GET | `/api/user/current` | Get the authenticated user |
| PUT | `/api/user/updateuser` | Update profile details and images |
| POST | `/api/post/createpost` | Create a post; accepts optional `image` upload |
| GET | `/api/post/getallpost` | Get all posts with authors and comments |
| PUT | `/api/post/likepost/:id` | Toggle a post like |
| POST | `/api/post/commentpost/:id` | Add a comment |
| POST | `/api/connection/sendconnection/:id` | Send a connection request |
| PUT | `/api/connection/acceptconnection/:connectionId` | Accept a request |
| PUT | `/api/connection/reject/:connectionId` | Reject a request |
| GET | `/api/connection/getstatus/:userId` | Get connection status with a user |
| DELETE | `/api/connection/remove/:userId` | Remove a connection |
| GET | `/api/connection/requests` | List incoming pending requests |
| GET | `/api/connection/myconnections` | List the current user's connections |

## Environment and deployment notes

- The frontend currently uses `http://localhost:5000` as its API and Socket.IO URL.
- The backend CORS and Socket.IO configuration currently allow `http://localhost:5173`. Update both the frontend URL and backend allowed origin before deploying.
- Keep `Backend/.env` private. It is intentionally ignored by Git.

## Available scripts

| Directory | Command | Description |
| --- | --- | --- |
| `Backend` | `npm run dev` | Start the backend with Nodemon |
| `Frontend/linkedIn` | `npm run dev` | Start the Vite development server |
| `Frontend/linkedIn` | `npm run build` | Create a production build |
| `Frontend/linkedIn` | `npm run lint` | Run ESLint
