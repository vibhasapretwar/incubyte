# 🍬 Sweet Shop Management System

A full-stack web application for managing a sweet shop with user authentication, inventory management, and purchase functionality.

## Features

### Backend (Node.js/Express)
- RESTful API with Express.js
- MongoDB database integration
- JWT-based authentication
- Protected routes with role-based access control (Admin/User)
- Complete CRUD operations for sweets
- Search and filter functionality
- Purchase and restock endpoints

### Frontend (React)
- Modern, responsive UI with gradient design
- User registration and login
- Dashboard displaying all available sweets
- Search and filter sweets by name, category, and price range
- Purchase functionality (disabled when out of stock)
- Admin panel for managing inventory (add, update, delete, restock)

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs for password hashing
- CORS for cross-origin requests

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- CSS3 with modern styling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation & Setup

### 1. Clone the repository
```bash
cd Vibhas
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# Or use MongoDB Atlas cloud database
```

Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5001`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional, defaults to localhost:5001):
```env
REACT_APP_API_URL=http://localhost:5001/api
```

Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweets (Protected - requires JWT token)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?name=&category=&minPrice=&maxPrice=` - Search sweets
- `POST /api/sweets` - Add new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)
- `POST /api/sweets/:id/purchase` - Purchase a sweet (decreases quantity)
- `POST /api/sweets/:id/restock` - Restock a sweet (Admin only, increases quantity)

## Usage

### Creating an Admin User

By default, new users are created with the 'user' role. To create an admin user, you can:

1. Register a user through the frontend
2. Manually update the user in MongoDB:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Or use MongoDB Compass or any MongoDB client to update the role field.

### User Flow

1. **Register/Login**: Create an account or login with existing credentials
2. **Dashboard**: Browse all available sweets
3. **Search & Filter**: Use the search bar and filters to find specific sweets
4. **Purchase**: Click the "Purchase" button to buy a sweet (quantity decreases by 1)
5. **Admin Panel**: If you're an admin, access the Admin Panel to:
   - Add new sweets
   - Edit existing sweets
   - Delete sweets
   - Restock inventory

## Project Structure

```
Vibhas/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Sweet.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── sweets.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── AdminPanel.js
│   │   │   ├── SweetCard.js
│   │   │   └── Navbar.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes
- Role-based access control (Admin/User)
- Input validation on both frontend and backend

## Future Enhancements

- Shopping cart functionality
- Order history
- User profile management
- Payment integration
- Image uploads for sweets
- Advanced analytics dashboard
- Email notifications

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please create an issue in the repository.

