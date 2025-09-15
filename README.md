# WhatsApp Clone

A full-stack WhatsApp clone built with React, Node.js, Socket.io, and MongoDB.

## Features

- Real-time messaging with Socket.io
- Google OAuth authentication
- User management
- Conversation management
- Responsive design
- WhatsApp-like UI

## Tech Stack

### Frontend
- React 18 with TypeScript
- Zustand for state management
- Socket.io client for real-time communication
- Google OAuth for authentication
- SCSS for styling

### Backend
- Node.js with Express
- MongoDB with Mongoose
- Socket.io for real-time messaging
- CORS enabled

### Architecture
- Rush monorepo structure
- Shared libraries between apps

## Setup Instructions

### Prerequisites
- Node.js (>=18.20.3)
- MongoDB Atlas account or local MongoDB
- Google OAuth credentials

### 1. Clone the repository
```bash
git clone <repository-url>
cd whatsapp-clone
```

### 2. Install Rush globally
```bash
npm install -g @microsoft/rush
```

### 3. Install dependencies
```bash
rush update
```

### 4. Set up environment variables

#### Server Environment (.env)
Create a `.env` file in the `server` directory:

```env
DB_USERNAME=your_mongodb_username
DB_PASSWORD=your_mongodb_password
```

**To get MongoDB credentials:**
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Create a free account and cluster
3. Create a database user with username and password
4. Get the connection string and extract username/password
5. Add your IP address to the whitelist

#### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add `http://localhost:3000` to authorized origins
6. Update the `GOOGLE_CLIENT_ID` in `apps/client-ui/src/App.tsx`

### 5. Start the applications

#### Start the server
```bash
cd server
npm install
npm start
```

#### Start the client (in a new terminal)
```bash
cd apps/client-ui
npm start
```

The application will be available at:
- Client: http://localhost:3000
- Server: http://localhost:8000

## Project Structure

```
├── apps/
│   └── client-ui/          # React frontend application
├── libs/
│   └── shared/             # Shared utilities and components
├── server/                 # Node.js backend server
├── socket/                 # Socket.io server (integrated into main server)
└── common/                 # Rush configuration
```

## Key Features Implemented

### Authentication
- Google OAuth integration
- User registration and login
- JWT token handling

### Real-time Messaging
- Socket.io integration
- Real-time message delivery
- Online/offline user status
- Message persistence

### User Interface
- WhatsApp-like design
- Responsive layout
- Chat list with last messages
- Message bubbles (sent/received)
- Profile management

### Backend API
- RESTful API endpoints
- MongoDB integration
- Error handling
- CORS configuration

## API Endpoints

### Users
- `POST /add` - Add new user
- `GET /users` - Get all users

### Conversations
- `POST /conversation/add` - Create conversation
- `POST /conversation/get` - Get specific conversation
- `POST /conversation/all` - Get all user conversations

### Messages
- `POST /message/add` - Add new message
- `GET /message/:id` - Get conversation messages

## Socket Events

### Client to Server
- `addUsers` - Register user for real-time updates
- `sendMessage` - Send message to another user

### Server to Client
- `getUsers` - Receive active users list
- `getMessage` - Receive new message

## Environment Variables Required

### Server (.env)
```env
DB_USERNAME=your_mongodb_username
DB_PASSWORD=your_mongodb_password
```

### Client
Update `GOOGLE_CLIENT_ID` in `apps/client-ui/src/App.tsx` with your Google OAuth client ID.

## Troubleshooting

1. **MongoDB Connection Issues**
   - Verify your MongoDB Atlas credentials
   - Check if your IP is whitelisted
   - Ensure the database user has proper permissions

2. **Google OAuth Issues**
   - Verify the client ID is correct
   - Check authorized origins in Google Console
   - Ensure the OAuth consent screen is configured

3. **Socket Connection Issues**
   - Check if the server is running on port 8000
   - Verify CORS settings
   - Check browser console for connection errors

4. **Rush Issues**
   - Run `rush update --full` to refresh dependencies
   - Clear node_modules and reinstall if needed

## Development

To contribute to this project:

1. Make sure Rush is installed globally
2. Run `rush update` after pulling changes
3. Follow the existing code structure and patterns
4. Test both client and server functionality
5. Ensure real-time messaging works properly

## License

MIT License - see LICENSE file for details