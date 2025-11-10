# File Upload Backend

A Node.js backend application for handling file uploads with MongoDB integration.

## Prerequisites

Before running this project, ensure you have the following installed on your host machine:

1. **Node.js** (version 14.x or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **MongoDB** (version 4.x or higher)
   - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Or use MongoDB Atlas (cloud-hosted MongoDB)
   - Verify installation: `mongod --version`

## Installation

1. **Clone or download the project**
   ```bash
   cd fileupload-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment variables file**
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/file-upload
   ```
   
   **Note:** 
   - If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string
   - If MongoDB is running on a different host/port, update the URI accordingly

## Running the Project

### Development Mode (with auto-reload)

```bash
npm run dev
```

This will start the server using `nodemon`, which automatically restarts the server when you make changes to the code.

### Production Mode

```bash
node app.js
```

The server will start on the port specified in your `.env` file (default: `5000`).

## Verify Installation

Once the server is running, you should see:
- `Database connection successful!` message
- `Server is running on port : 5000` message

You can test the API by visiting:
- `http://localhost:5000/` - Should display "Welcome, file upload."

## API Endpoints

- `GET /` - Welcome message
- `GET /api/file-upload` - Get all uploaded files
- `POST /api/file-upload` - Upload files (supports multiple files, max 10 at a time)
- `GET /uploads/:filename` - Access uploaded files

## Project Structure

```
fileupload-backend/
├── app.js                    # Main application entry point
├── controllers/              # Request handlers
│   └── file.upload.controller.js
├── models/                   # Database models
│   └── file.model.js
├── routes/                   # API routes
│   └── file.routes.js
├── utils/                    # Utility functions
│   └── helper.func.js
├── uploads/                  # Uploaded files directory (auto-created)
├── package.json              # Project dependencies
└── .env                      # Environment variables (create this)
```

## Troubleshooting

1. **Database connection failed**
   - Ensure MongoDB is running: `mongod` (or start MongoDB service)
   - Check if the `MONGODB_URI` in `.env` is correct
   - Verify MongoDB is accessible on the specified host and port

2. **Port already in use**
   - Change the `PORT` value in `.env` to a different port
   - Or stop the process using port 5000

3. **Module not found errors**
   - Run `npm install` again to ensure all dependencies are installed

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB object modeling
- **multer** - File upload handling
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **nodemon** - Development auto-reload tool (dev dependency)

