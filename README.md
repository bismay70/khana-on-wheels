# khana-on-wheels - Online Grocery Delivery Platform

A full-stack, real-time grocery delivery application built with modern web technologies. khana-on-wheels connects users with grocery items, delivery partners, and admin managers in a seamless ecosystem.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Configuration](#environment-configuration)
- [Running the Application](#running-the-application)
- [API Routes](#api-routes)
- [User Roles & Capabilities](#user-roles--capabilities)
- [Database Models](#database-models)
- [Key Features Explained](#key-features-explained)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## 📱 Project Overview

khana-on-wheels is a comprehensive platform for ordering groceries online with real-time delivery tracking. The application supports three distinct user roles:

1. **Users**: Browse groceries, place orders, track deliveries, make payments
2. **Delivery Boys**: Accept deliveries, update location in real-time, verify OTP, manage assignments
3. **Admins**: Manage grocery inventory, monitor orders, manage delivery assignments

The platform uses real-time WebSocket communication for instant updates, integrates with Stripe for payments, and provides AI-powered grocery suggestions.

---

## 📸 App Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center"><b>User Dashboard</b></td>
      <td align="center"><b>Live Tracking Map</b></td>
    </tr>
    <tr>
      <td><img src="https://placehold.co/400x700/e2e8f0/1e293b?text=User+App+Screenshot" width="100%" alt="User Interface"/></td>
      <td><img src="https://placehold.co/400x700/e2e8f0/1e293b?text=Live+Tracking+Map" width="100%" alt="Live Tracking"/></td>
    </tr>
    <tr>
      <td align="center"><b>Delivery Partner App</b></td>
      <td align="center"><b>Admin Dashboard</b></td>
    </tr>
    <tr>
      <td><img src="https://placehold.co/400x700/e2e8f0/1e293b?text=Delivery+Boy+Screenshot" width="100%" alt="Delivery App"/></td>
      <td><img src="https://placehold.co/400x700/e2e8f0/1e293b?text=Admin+Panel+Screenshot" width="100%" alt="Admin Dashboard"/></td>
    </tr>
  </table>
</div>

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16.0.10
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + PostCSS 4
- **State Management**: Redux Toolkit 2.11.0
- **HTTP Client**: Axios 1.13.2
- **Real-time**: Socket.io-client 4.8.1
- **Maps**: Leaflet 1.9.4, React Leaflet 5.0.0, Leaflet GeoSearch 4.2.2
- **Charts**: Recharts 3.6.0
- **Authentication**: NextAuth 5.0.0-beta.30
- **Image Upload**: Cloudinary SDK 2.8.0
- **Icons**: Lucide React 0.554.0
- **Animations**: Motion 12.23.26

### Backend (Node.js Socket Server)
- **Runtime**: Node.js with ES Modules
- **WebSocket**: Socket.io 4.8.1
- **Framework**: Express 5.2.1
- **Database ODM**: Mongoose 9.0.1
- **HTTP Client**: Axios 1.13.2
- **Environment**: Dotenv 17.2.3
- **Dev Tool**: Nodemon 3.1.11

### Database & External Services
- **Database**: MongoDB
- **Authentication**: Google OAuth 2.0 via NextAuth
- **Payments**: Stripe API
- **Email**: Nodemailer 7.0.11
- **Image Storage**: Cloudinary
- **AI**: Google Gemini API
- **Password Hashing**: bcryptjs 3.0.3

---

## ✨ Features

### User Features
- 🛒 **Shopping Cart**: Add/remove items, manage quantities
- 🔍 **Product Search**: Browse by categories (10 categories)
- 💳 **Checkout**: Multiple payment options (COD, Online via Stripe)
- 📦 **Order Management**: View order history, check status in real-time
- 🗺️ **Live Tracking**: Real-time delivery tracking with geolocation
- 💬 **Chat Support**: Built-in messaging with delivery partners
- 🤖 **AI Suggestions**: Smart grocery recommendations via Gemini API
- 📍 **Address Management**: Save delivery addresses with coordinates

### Delivery Boy Features
- 📋 **Delivery Dashboard**: View assigned orders
- 📍 **Real-time Location Updates**: Share location with users
- ✅ **OTP Verification**: Secure delivery completion verification
- 💬 **In-app Chat**: Communicate with customers
- 📱 **Mobile-responsive Interface**: Optimized for on-the-go management

### Admin Features
- 📊 **Admin Dashboard**: View analytics and statistics
- 🛍️ **Inventory Management**: Add, edit, delete grocery items
- 📦 **Order Management**: Monitor all orders, update statuses
- 👥 **Delivery Assignment**: Assign orders to delivery boys
- 📈 **Category Management**: Manage 10 grocery categories
- 👤 **User Management**: View user roles and activity

### Security & Authentication
- 🔐 **NextAuth Integration**: Google OAuth 2.0
- 🔒 **Password Hashing**: Secure password storage with bcryptjs
- 🛡️ **Role-based Access Control**: User, deliveryBoy, admin roles
- 🔑 **OTP Verification**: For delivery completion
- 📧 **Email Verification**: Via Nodemailer

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│         Frontend (Next.js + React)                      │
│  ├─ User Dashboard                                      │
│  ├─ Admin Dashboard                                     │
│  ├─ Delivery Boy Dashboard                              │
│  └─ Live Tracking Map                                   │
└────────────────┬────────────────────────────────────────┘
                 │ HTTP + WebSocket
                 │
       ┌─────────┴──────────┬──────────────┐
       │                    │              │
┌──────▼─────┐  ┌──────────▼─────┐  ┌────▼────────┐
│ Next.js API│  │ Socket.io Server│  │ External    │
│ Routes     │  │ (Real-time)     │  │ Services    │
└──────┬─────┘  └──────┬──────────┘  │ - Stripe    │
       │                │             │ - Cloudinary│
       └────────────────┼─────────────┤ - Gemini    │
                        │             │ - Google    │
                    ┌───▼──────┐      │ - Nodemailer│
                    │ MongoDB  │      └─────────────┘
                    └──────────┘
```

---

## 📁 Project Structure

```
khana-on-wheels/
├── client/                          # Next.js Frontend Application
│   ├── src/
│   │   ├── app/                    # Next.js App Router
│   │   │   ├── api/               # API Routes
│   │   │   │   ├── admin/         # Admin endpoints
│   │   │   │   ├── auth/          # Authentication endpoints
│   │   │   │   ├── chat/          # Chat endpoints
│   │   │   │   ├── delivery/      # Delivery endpoints
│   │   │   │   ├── user/          # User endpoints
│   │   │   │   └── socket/        # WebSocket endpoints
│   │   │   ├── admin/             # Admin pages
│   │   │   ├── login/             # Login page
│   │   │   ├── user/              # User dashboard pages
│   │   │   └── layout.tsx         # Root layout
│   │   ├── components/            # Reusable React components
│   │   ├── hooks/                 # Custom React hooks
│   │   ├── lib/                   # Utility functions & services
│   │   │   ├── db.ts             # MongoDB connection
│   │   │   ├── socket.ts         # Socket.io client
│   │   │   ├── cloudinary.ts     # Image upload service
│   │   │   ├── mailer.ts         # Email service
│   │   │   └── emitEventHandler.ts
│   │   ├── models/                # Mongoose schemas
│   │   │   ├── user.model.ts
│   │   │   ├── order.model.ts
│   │   │   ├── grocery.model.ts
│   │   │   ├── message.model.ts
│   │   │   └── deliveryAssignment.model.ts
│   │   ├── redux/                 # Redux store & slices
│   │   │   ├── store.ts
│   │   │   ├── cartSlice.ts
│   │   │   ├── userSlice.ts
│   │   │   └── StoreProvider.tsx
│   │   ├── auth.ts               # NextAuth configuration
│   │   ├── Provider.tsx          # App providers wrapper
│   │   └── globals.css           # Global styles
│   ├── package.json              # Dependencies
│   ├── tsconfig.json             # TypeScript config
│   ├── next.config.ts            # Next.js config
│   ├── eslint.config.mjs         # ESLint config
│   └── postcss.config.mjs        # PostCSS config
│
├── socketServer/                   # Express + Socket.io Server
│   ├── index.js                  # Main server entry point
│   └── package.json              # Dependencies
│
└── README.md                       # This file
```

---

## 📋 Prerequisites

### Required
- **Node.js** v18.0.0 or higher
- **npm** v9.0.0 or higher (or yarn/pnpm)
- **MongoDB** v4.4+ (local or cloud instance)
- **Git**

### API Keys & Credentials (Optional but Recommended)
- Google OAuth Credentials (for authentication)
- Stripe API Keys (for payment processing)
- Cloudinary Account (for image hosting)
- Google Gemini API Key (for AI suggestions)
- Gmail App Password (for email notifications)

---

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd khana-on-wheels
```

### 2. Install Client Dependencies
```bash
cd client
npm install
```

### 3. Install Socket Server Dependencies
```bash
cd ../socketServer
npm install
```

### 4. Create Environment Files

#### Client Environment (.env.local)
Create `client/.env.local`:
```env
MONGODB_URL=mongodb://127.0.0.1:27017/kow
AUTH_SECRET=your-secret-key-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-webhook-secret

# Application URLs
NEXT_BASE_URL=http://localhost:3000
NEXT_PUBLIC_SOCKET_SERVER=http://localhost:4000

# External APIs
GEMINI_API_KEY=your-gemini-api-key

# Email Configuration
EMAIL=your-email@gmail.com
PASS=your-app-password
```

#### Socket Server Environment (.env)
Create `socketServer/.env`:
```env
MONGODB_URL=mongodb://127.0.0.1:27017/kow
PORT=4000
```

---

## ▶️ Running the Application

### Development Mode

#### Terminal 1 - MongoDB (if running locally)
```bash
mongod
```

#### Terminal 2 - Socket Server
```bash
cd socketServer
npm run dev
# Server runs on http://localhost:4000
```

#### Terminal 3 - Next.js Frontend
```bash
cd client
npm run dev
# Application runs on http://localhost:3000
```

### Production Build

```bash
cd client
npm run build
npm start
```

---

## 🔌 API Routes

### Authentication
- `POST /api/auth/[...nextauth]` - NextAuth endpoints
- `POST /api/auth/register` - User registration

### Admin APIs
- `POST /api/admin/add-grocery` - Add grocery item
- `PUT /api/admin/edit-grocery/:id` - Edit grocery item
- `DELETE /api/admin/delete-grocery/:id` - Delete grocery item
- `GET /api/admin/get-groceries` - Get all groceries
- `GET /api/admin/get-orders` - Get all orders
- `PUT /api/admin/update-order-status` - Update order status

### User APIs
- `GET /api/user/me` - Get current user profile
- `GET /api/user/my-orders` - Get user's orders
- `GET /api/user/get-order/:id` - Get specific order
- `POST /api/user/order` - Create order
- `POST /api/user/payment` - Process payment
- `POST /api/user/stripe` - Stripe webhook

### Delivery APIs
- `POST /api/delivery/assignment` - Create delivery assignment
- `GET /api/delivery/get-assignments` - Get assignments
- `GET /api/delivery/current-order` - Get current delivery order
- `POST /api/delivery/otp` - OTP verification
- `POST /api/delivery/update-location` - Update delivery boy location

### Chat APIs
- `POST /api/chat/messages` - Send message
- `POST /api/chat/ai-suggestions` - Get AI suggestions
- `POST /api/chat/save` - Save chat

### Other APIs
- `GET /api/check-for-admin` - Check admin status
- `POST /api/socket/connect` - WebSocket connection

---

## 👥 User Roles & Capabilities

### User Role
| Feature | Access |
|---------|--------|
| Browse Groceries | ✅ |
| Add to Cart | ✅ |
| Checkout & Payment | ✅ |
| Track Orders | ✅ |
| View Order History | ✅ |
| Live Delivery Tracking | ✅ |
| Chat with Delivery Boy | ✅ |
| AI Suggestions | ✅ |
| Manage Profile | ✅ |

### Delivery Boy Role
| Feature | Access |
|---------|--------|
| View Assigned Orders | ✅ |
| Update Location | ✅ |
| View Order Details | ✅ |
| Chat with Customers | ✅ |
| Verify OTP | ✅ |
| Update Delivery Status | ✅ |
| View Earnings | ✅ (if implemented) |

### Admin Role
| Feature | Access |
|---------|--------|
| Manage Groceries | ✅ |
| View All Orders | ✅ |
| Update Order Status | ✅ |
| Assign Deliveries | ✅ |
| View Analytics | ✅ |
| Manage Users | ✅ |
| Manage Categories | ✅ |

---

## 📊 Database Models

### User Schema
```typescript
{
  name: String (required)
  email: String (unique, required)
  password: String
  mobile: String
  role: "user" | "deliveryBoy" | "admin"
  image: String (Cloudinary URL)
  location: {
    type: "Point" (GeoJSON)
    coordinates: [longitude, latitude]
  }
  socketId: String | null
  isOnline: Boolean
}
```

### Order Schema
```typescript
{
  user: ObjectId (ref: User)
  items: [{
    grocery: ObjectId (ref: Grocery)
    name: String
    price: String
    unit: String
    image: String
    quantity: Number
  }]
  isPaid: Boolean
  totalAmount: Number
  paymentMethod: "cod" | "online"
  address: {
    fullName: String
    mobile: String
    city: String
    state: String
    pincode: String
    fullAddress: String
    latitude: Number
    longitude: Number
  }
  assignedDeliveryBoy: ObjectId (ref: User)
  status: "pending" | "out of delivery" | "delivered"
  deliveryOtp: String | null
  deliveryOtpVerification: Boolean
  createdAt: Date
  deliveredAt: Date
}
```

### Grocery Schema
```typescript
{
  name: String (required)
  category: String (one of 10 categories)
  price: String
  unit: String
  image: String
  createdAt: Date
  updatedAt: Date
}
```

### Message Schema
```typescript
{
  sender: ObjectId (ref: User)
  receiver: ObjectId (ref: User)
  message: String
  timestamp: Date
  isRead: Boolean
}
```

### Delivery Assignment Schema
```typescript
{
  order: ObjectId (ref: Order)
  deliveryBoy: ObjectId (ref: User)
  status: "assigned" | "accepted" | "completed"
  assignedAt: Date
  completedAt: Date
}
```

---

## 🎯 Key Features Explained

### Real-time Updates
- Uses Socket.io for instant delivery status updates
- Real-time location sharing between delivery boys and users
- Live chat communication

### Payment Processing
- **Stripe Integration**: Online payment gateway
- **Cash on Delivery (COD)**: Alternative payment method
- Webhook handling for payment confirmation

### Image Management
- **Cloudinary**: Cloud-based image storage
- Automatic optimization and CDN delivery
- Used for user profiles and grocery images

### AI Integration
- **Google Gemini API**: Provides personalized grocery suggestions
- Context-aware recommendations based on cart and purchase history

### Geolocation Features
- **Leaflet Maps**: Interactive map for delivery tracking
- **Geosearch**: Find delivery addresses with coordinates
- **Real-time Coordinates**: MongoDB GeoJSON support

### Authentication
- **NextAuth v5**: Modern authentication framework
- **Google OAuth**: Social login integration
- **Session Management**: Secure user sessions
- **Role-based Access**: Different UI/API based on roles

---

## 🔧 Development

### Code Style
- **TypeScript**: Full type safety
- **ESLint**: Code quality checks
```bash
cd client
npm run lint
```

### Development Commands

**Frontend:**
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

**Socket Server:**
```bash
npm run dev      # Start with nodemon
```

### Project Dependencies
- Redux for global state management
- Tailwind CSS for responsive design
- Motion for smooth animations
- Recharts for order analytics

---

## 📦 Deployment

### Frontend Deployment (Vercel - Recommended)
```bash
npm run build
# Deploy via Vercel dashboard or CLI
```

### Socket Server Deployment
Deploy on services like:
- **Heroku**: Traditional Node.js hosting
- **Railway**: Modern alternative
- **Render**: Easy deployment
- **AWS EC2**: Full control

### Environment Variables
Ensure all `.env` variables are set in the production environment before deployment.

### Database
For production, use **MongoDB Atlas** (cloud) instead of local MongoDB:
```env
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/database-name
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is private/proprietary. Contact the project owner for licensing information.

---

## 📞 Support

For issues, feature requests, or questions:
- Create an issue in the repository
- Contact the development team
- Check existing documentation

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Socket.io Guide](https://socket.io/docs/v4/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated**: June 2026

**Project Status**: Active Development

---

### Quick Start Checklist
- [ ] Clone the repository
- [ ] Install dependencies (both client and socketServer)
- [ ] Configure environment variables
- [ ] Start MongoDB
- [ ] Start Socket Server (Terminal 1)
- [ ] Start Next.js dev server (Terminal 2)
- [ ] Open http://localhost:3000 in browser
- [ ] Create test account or use Google OAuth

Happy coding! 🚀
