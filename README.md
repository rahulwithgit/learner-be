# DSA Sheet Backend

Backend API for the DSA Sheet application built with Node.js, Express, and MongoDB.

## Features

- User authentication (Login/Register)
- Topics and subtopics management
- Progress tracking
- Progress statistics (Easy/Medium/Hard percentages)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and JWT secret.

4. Seed the database with initial topics:
```bash
node seed.js
```

5. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5002`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Topics
- `GET /api/topics` - Get all topics (requires auth)
- `GET /api/topics/:id` - Get single topic (requires auth)

### Progress
- `GET /api/progress` - Get user's progress (requires auth)
- `POST /api/progress/update` - Update progress for a subtopic (requires auth)
- `GET /api/progress/stats` - Get progress statistics (requires auth)

## Environment Variables

- `PORT` - Server port (default: 5002)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

