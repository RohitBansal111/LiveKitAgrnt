# Simple Express.js Application

A basic Express.js application with essential middleware and API routes.

## Features

- ✅ Express.js server setup
- ✅ Security middleware (Helmet)
- ✅ CORS enabled
- ✅ Request logging (Morgan)
- ✅ JSON body parsing
- ✅ Health check endpoint
- ✅ User management API
- ✅ Error handling
- ✅ 404 handling

## Installation

1. Navigate to the project directory:
   ```bash
   cd simple-express-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in the PORT environment variable).

## API Endpoints

### Base Routes
- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint

### User Routes
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID

### LiveKit Agent Routes
- `POST /api/agents/create` - Create a new agent
- `POST /api/agents/create-and-connect` - Create and connect agent in one call
- `POST /api/agents/:agentId/connect` - Connect an agent to LiveKit
- `POST /api/agents/:agentId/disconnect` - Disconnect an agent
- `POST /api/agents/:agentId/start` - Start an agent
- `POST /api/agents/:agentId/stop` - Stop an agent
- `POST /api/agents/:agentId/message` - Send message through an agent
- `GET /api/agents/:agentId/status` - Get agent status
- `GET /api/agents/status` - Get all agents status
- `GET /api/agents/room/:roomName` - Get agents by room
- `DELETE /api/agents/:agentId` - Remove an agent
- `POST /api/agents/bulk/create` - Create multiple agents

### Example API Calls

#### Get all users
```bash
curl http://localhost:3000/api/users
```

#### Create a new user
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Johnson", "email": "alice@example.com"}'
```

#### Get user by ID
```bash
curl http://localhost:3000/api/users/1
```

#### Health check
```bash
curl http://localhost:3000/api/health
```

#### Create and connect a LiveKit agent
```bash
curl -X POST http://localhost:3000/api/agents/create-and-connect \
  -H "Content-Type: application/json" \
  -d '{"roomName": "test-room", "agentId": "my-agent-1"}'
```

#### Get agent status
```bash
curl http://localhost:3000/api/agents/my-agent-1/status
```

#### Send message through agent
```bash
curl -X POST http://localhost:3000/api/agents/my-agent-1/message \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello from agent!"}'
```

#### Get all agents status
```bash
curl http://localhost:3000/api/agents/status
```

#### Create multiple agents
```bash
curl -X POST http://localhost:3000/api/agents/bulk/create \
  -H "Content-Type: application/json" \
  -d '{
    "agents": [
      {"roomName": "room-1", "agentId": "agent-1"},
      {"roomName": "room-2", "agentId": "agent-2"},
      {"roomName": "room-1", "agentId": "agent-3"}
    ]
  }'
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)
- `LIVEKIT_URL` - LiveKit server URL (e.g., wss://your-livekit-server.com)
- `LIVEKIT_API_KEY` - LiveKit API key
- `LIVEKIT_API_SECRET` - LiveKit API secret

## Project Structure

```
simple-express-app/
├── app.js                    # Main application file
├── package.json              # Dependencies and scripts
├── env.example               # Environment variables example
├── .gitignore                # Git ignore file
├── routes/
│   └── agents.js             # LiveKit agent routes
├── services/
│   ├── AgentManager.js       # Agent management service
│   └── LiveKitAgent.js       # Individual agent class
└── README.md                 # This file
```

## Environment Variables

Create a `.env` file in the root directory (copy from `env.example`):

```bash
cp env.example .env
```

Then edit the `.env` file with your actual values.

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Cross-Origin Resource Sharing middleware
- **helmet**: Security middleware
- **morgan**: HTTP request logger middleware
- **dotenv**: Environment variable loader
- **livekit-server-sdk**: LiveKit server SDK for agent functionality
- **uuid**: UUID generation for unique agent IDs
- **ws**: WebSocket library for real-time communication

## Development Dependencies

- **nodemon**: Auto-restart development server
