# Menu Application

A full-stack restaurant menu application with Angular frontend and Node.js/Express backend using MongoDB for data storage.

## Features

- 📋 **Menu Display**: View all menu items with detailed information
- 🔍 **Advanced Filtering**: Filter by meal type (breakfast, lunch, dinner)
- 📊 **Sorting Options**: Sort by date added, popularity, price, and name
- 🍽️ **Order Tracking**: Track ordering frequency for each item
- 📱 **Responsive Design**: Clean, modern interface that works on all devices
- 🗄️ **MongoDB Integration**: Persistent data storage with sample data included

## Tech Stack

### Frontend

- **Framework**: Angular 20 (latest)
- **Language**: TypeScript
- **Styling**: CSS3 with responsive design
- **HTTP Client**: Angular HttpClient for API communication

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment**: dotenv for configuration
- **Development**: Nodemon for auto-restart

## Project Structure

```
menu/
├── backend/
│   ├── data/
│   │   └── seed.js              # Sample data for testing
│   ├── models/
│   │   └── MenuItem.js          # MongoDB schema
│   ├── routes/
│   │   └── menu.js              # API endpoints
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Express server
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── menu-filters/    # Filter controls
│   │   │   │   └── menu-list/       # Menu display
│   │   │   ├── models/
│   │   │   │   └── menu-item.model.ts # TypeScript interfaces
│   │   │   ├── services/
│   │   │   │   └── menu.ts          # API service
│   │   │   ├── app.ts               # Main component
│   │   │   └── app.config.ts        # App configuration
│   │   └── index.html
│   ├── angular.json
│   └── package.json
└── README.md
```

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Angular CLI (`npm install -g @angular/cli`)

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

**Option A: Local MongoDB**

1. Install MongoDB locally
2. Start MongoDB service
3. The app will connect to `mongodb://localhost:27017/menu-app`

**Option B: MongoDB Atlas**

1. Create a MongoDB Atlas account
2. Create a cluster and get connection string
3. Update `backend/.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/menu-app
   ```

### 3. Seed the Database (Optional)

```bash
cd backend
node data/seed.js
```

### 4. Run the Application

**Using VS Code Tasks (Recommended):**

1. Open VS Code in the project root
2. Press `Ctrl+Shift+P` → "Tasks: Run Task"
3. Select "Start Backend Server"
4. Select "Start Frontend Server"

**Manual Start:**

Terminal 1 (Backend):

```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):

```bash
cd frontend
npm start
```

### 5. Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3000

## API Endpoints

| Method | Endpoint              | Description                              |
| ------ | --------------------- | ---------------------------------------- |
| GET    | `/api/menu`           | Get all menu items with optional filters |
| GET    | `/api/menu/:id`       | Get specific menu item                   |
| POST   | `/api/menu`           | Create new menu item                     |
| PUT    | `/api/menu/:id`       | Update menu item                         |
| DELETE | `/api/menu/:id`       | Delete menu item                         |
| POST   | `/api/menu/:id/order` | Increment order count                    |

### Query Parameters for GET `/api/menu`:

- `type`: Filter by meal type (`breakfast`, `lunch`, `dinner`)
- `sortBy`: Sort order (`dateNewest`, `dateOldest`, `frequencyHigh`, `frequencyLow`, `priceHigh`, `priceLow`, `name`)
- `isAvailable`: Filter by availability (`true`, `false`)

## Menu Item Schema

```typescript
interface MenuItem {
  _id?: string;
  name: string;
  description: string;
  price: number;
  type: "breakfast" | "lunch" | "dinner";
  category: string;
  ingredients: string[];
  isAvailable: boolean;
  dateAdded: Date;
  orderCount: number;
  image?: string;
}
```

## Development

### Running Tests

```bash
# Frontend tests
cd frontend
npm test

# Backend tests (if implemented)
cd backend
npm test
```

### Building for Production

```bash
# Build frontend
cd frontend
npm run build

# Build files will be in frontend/dist/
```

### VS Code Tasks Available

- **Start Backend Server**: Runs backend in development mode
- **Start Frontend Server**: Runs Angular dev server
- **Build Frontend**: Creates production build
- **Seed Database**: Populates database with sample data

## Sample Data

The application includes sample menu items for testing:

- **Breakfast**: Classic Pancakes, Avocado Toast, Eggs Benedict, Green Smoothie Bowl
- **Lunch**: Caesar Salad, Grilled Chicken Sandwich, Margherita Pizza
- **Dinner**: Beef Steak, Salmon Fillet, Chocolate Lava Cake

## Configuration

### Backend Environment Variables (`.env`)

```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/menu-app
```

### Frontend Configuration

- API URL is configured in `menu.service.ts`
- Default: `http://localhost:3000/api/menu`

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**

   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity for Atlas

2. **CORS Issues**

   - Backend includes CORS middleware
   - Frontend runs on different port (4200)

3. **Build Errors**

   - Clear node_modules and reinstall
   - Check Angular/Node versions

4. **Port Already in Use**
   - Change PORT in backend `.env`
   - Use different port for frontend: `ng serve --port 4201`

### Getting Help

1. Check browser console for frontend errors
2. Check backend terminal for server errors
3. Verify MongoDB connection and data

## Next Steps

### Potential Enhancements

- [ ] User authentication and authorization
- [ ] Shopping cart functionality
- [ ] Order management system
- [ ] Image upload for menu items
- [ ] Restaurant management dashboard
- [ ] Mobile app with Ionic
- [ ] Payment integration
- [ ] Email notifications
- [ ] Reviews and ratings

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
