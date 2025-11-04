# Menu Application - Development Guidelines

This workspace contains a full-stack restaurant menu application built with Angular frontend and Node.js/Express backend using MongoDB.

## Project Structure
- **backend/**: Node.js/Express API server with MongoDB integration
- **frontend/**: Angular application with menu display and filtering
- **.vscode/**: VS Code tasks for development workflow

## Key Features Implemented
- ✅ Menu item display with filtering by type (breakfast, lunch, dinner)
- ✅ Sorting by date added, popularity, price, and name
- ✅ Order count tracking for popularity metrics
- ✅ MongoDB integration with sample data
- ✅ RESTful API with full CRUD operations
- ✅ Responsive Angular frontend with TypeScript
- ✅ Development tasks for easy local setup

## Development Workflow
1. **Start Backend**: Use VS Code task "Start Backend Server" or `cd backend && npm run dev`
2. **Start Frontend**: Use VS Code task "Start Frontend Server" or `cd frontend && npm start`
3. **Seed Database**: Use VS Code task "Seed Database" or `cd backend && node data/seed.js`
4. **Access Application**: 
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000

## Quick Setup
1. Ensure MongoDB is running (local or Atlas)
2. Install dependencies: `npm install` in both backend/ and frontend/
3. Update backend/.env with MongoDB connection string if needed
4. Run backend and frontend servers
5. Optionally seed database with sample data

## Project Status: ✅ COMPLETE
All requirements have been implemented:
- Full-stack architecture established
- Database schema and API endpoints created
- Frontend components with filtering capabilities
- Development environment configured
- Documentation completed
