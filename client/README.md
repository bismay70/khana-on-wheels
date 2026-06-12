# SnapCart Client - Frontend Application

Next.js 16 + React 19 + TypeScript frontend for the SnapCart grocery delivery platform.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [File Descriptions](#file-descriptions)
- [Component Architecture](#component-architecture)
- [State Management](#state-management)
- [Authentication Flow](#authentication-flow)
- [API Integration](#api-integration)
- [Styling](#styling)
- [Performance Optimizations](#performance-optimizations)
- [Common Tasks](#common-tasks)

---

## 📱 Overview

The SnapCart client is a full-featured e-commerce platform frontend built with Next.js 16 App Router. It supports three main user types with distinct interfaces:

- **Users**: Shop for groceries and track deliveries
- **Delivery Boys**: Manage assigned deliveries and update locations
- **Admins**: Manage inventory and orders

---

## 🛠️ Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| **Framework** | Next.js | 16.0.10 |
| **UI Library** | React | 19.2.0 |
| **Language** | TypeScript | 5 |
| **Styling** | Tailwind CSS | 4 |
| **State Management** | Redux Toolkit | 2.11.0 |
| **HTTP Client** | Axios | 1.13.2 |
| **Real-time** | Socket.io Client | 4.8.1 |
| **Authentication** | NextAuth | 5.0.0-beta.30 |
| **Database Client** | Mongoose | 8.19.4 |
| **Maps** | Leaflet + React Leaflet | 5.0.0 |
| **Charts** | Recharts | 3.6.0 |
| **Icons** | Lucide React | 0.554.0 |
| **Animations** | Motion | 12.23.26 |
| **Image Upload** | Cloudinary | 2.8.0 |
| **Password Hash** | bcryptjs | 3.0.3 |
| **Email** | Nodemailer | 7.0.11 |
| **Payments** | Stripe | 20.0.0 |

---

## 📁 Project Structure

```
src/
├── app/                           # Next.js App Router (Pages & API Routes)
│   ├── api/                       # API Route Handlers
│   │   ├── admin/                # Admin-specific endpoints
│   │   │   ├── add-grocery/
│   │   │   │   └── route.ts      # POST: Add new grocery
│   │   │   ├── delete-grocery/
│   │   │   │   └── route.ts      # DELETE: Remove grocery
│   │   │   ├── edit-grocery/     # PUT: Update grocery
│   │   │   ├── get-groceries/    # GET: Fetch all groceries
│   │   │   ├── get-orders/       # GET: Fetch all orders
│   │   │   └── update-order-status/
│   │   │       └── route.ts      # PUT: Update order status
│   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── [...nextauth]/
│   │   │   │   └── route.ts      # NextAuth handler
│   │   │   └── register/
│   │   │       └── route.ts      # POST: User registration
│   │   ├── chat/                 # Chat endpoints
│   │   │   ├── ai-suggestions/   # POST: AI suggestions
│   │   │   ├── messages/         # Chat messages CRUD
│   │   │   └── save/             # Save chat
│   │   ├── check-for-admin/
│   │   │   └── route.ts          # GET: Check admin status
│   │   ├── delivery/             # Delivery boy endpoints
│   │   │   ├── assignment/       # Create/manage assignments
│   │   │   ├── current-order/    # Get current order
│   │   │   ├── get-assignments/  # Get all assignments
│   │   │   ├── otp/              # OTP verification
│   │   │   └── update-location/  # Update delivery location
│   │   ├── me/
│   │   │   └── route.ts          # GET: Current user info
│   │   ├── socket/               # WebSocket endpoints
│   │   │   ├── connect/
│   │   │   └── update-location/
│   │   ├── stripe/               # Stripe webhook handler
│   │   └── user/                 # User endpoints
│   │       ├── edit-role-mobile/
│   │       ├── get-order/
│   │       ├── my-orders/
│   │       ├── order/
│   │       └── payment/
│   ├── admin/                    # Admin pages
│   │   ├── add-grocery/
│   │   │   └── page.tsx          # Add grocery form page
│   │   ├── manage-orders/
│   │   │   └── page.tsx          # Order management page
│   │   └── view-grocery/
│   │       └── page.tsx          # Grocery list page
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── register/
│   │   └── page.tsx              # Registration page
│   ├── unauthorized/
│   │   └── page.tsx              # 403 page
│   ├── user/                     # User pages (dashboard)
│   │   ├── cart/
│   │   │   └── page.tsx          # Shopping cart page
│   │   ├── checkout/
│   │   │   └── page.tsx          # Checkout page
│   │   ├── my-orders/
│   │   │   └── page.tsx          # Order history page
│   │   ├── order-success/
│   │   │   └── page.tsx          # Order confirmation page
│   │   └── track-order/
│   │       └── [orderId]/
│   │           └── page.tsx      # Order tracking page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Home/landing page
│
├── assets/                       # Static assets
│   └── (images, icons, etc.)
│
├── components/                   # Reusable React components
│   ├── AdminDashboard.tsx        # Admin main dashboard
│   ├── AdminDashboardClient.tsx  # Admin client-side dashboard
│   ├── AdminOrderCard.tsx        # Order card for admin
│   ├── CategorySlider.tsx        # Category carousel
│   ├── CheckoutMap.tsx           # Map for address selection
│   ├── DeliveryBoy.tsx           # Delivery boy component
│   ├── DeliveryBoyDashboard.tsx  # Delivery boy dashboard
│   ├── DeliveryChat.tsx          # Chat interface
│   ├── EditRoleMobile.tsx        # Mobile role edit
│   ├── Footer.tsx                # Footer component
│   ├── GeoUpdater.tsx            # Location updater
│   ├── GroceryItemCard.tsx       # Product card component
│   ├── HeroSection.tsx           # Hero banner
│   ├── LiveMap.tsx               # Live tracking map
│   ├── Nav.tsx                   # Navigation bar
│   ├── RegisterForm.tsx          # Registration form
│   ├── UserDashboard.tsx         # User main dashboard
│   ├── UserOrderCard.tsx         # User's order card
│   └── Welcome.tsx               # Welcome/onboarding
│
├── hooks/                        # Custom React hooks
│   └── useGetMe.tsx              # Hook to fetch current user
│
├── lib/                          # Utility functions & services
│   ├── cloudinary.ts             # Image upload service
│   ├── db.ts                     # MongoDB connection
│   ├── emitEventHandler.ts       # Event emission utilities
│   ├── mailer.ts                 # Email sending service
│   └── socket.ts                 # Socket.io client setup
│
├── models/                       # Mongoose schemas & interfaces
│   ├── deliveryAssignment.model.ts
│   ├── grocery.model.ts
│   ├── message.model.ts
│   ├── order.model.ts
│   └── user.model.ts
│
├── redux/                        # Redux store & slices
│   ├── cartSlice.ts              # Shopping cart state
│   ├── store.ts                  # Redux store configuration
│   ├── StoreProvider.tsx         # Redux provider component
│   └── userSlice.ts              # User state
│
├── auth.ts                       # NextAuth configuration
├── global.d.ts                   # Global TypeScript definitions
├── InitUser.tsx                  # User initialization component
├── next-auth.d.ts                # NextAuth type definitions
├── Provider.tsx                  # App provider wrapper
└── proxy.ts                      # API proxy utilities
```

---

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

---

## 📝 Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint to check code quality |

---

## 📄 Key File Descriptions

### Configuration Files

#### `next.config.ts`
- Image optimization settings
- API rewrites for proxying
- Environment-specific configuration

#### `tsconfig.json`
- TypeScript compiler options
- Path aliases for imports
- Strict type checking

#### `tailwind.config.ts`
- Tailwind CSS customization
- Theme colors and spacing
- Custom utility extensions

#### `eslint.config.mjs`
- Code quality rules
- TypeScript-specific linting
- NextJS best practices

### Core Application Files

#### `auth.ts`
NextAuth configuration with:
- Google OAuth provider
- JWT callbacks
- Session management
- User role handling

```typescript
// Example usage
import { auth } from "@/auth"

const session = await auth()
const userRole = session?.user?.role
```

#### `Provider.tsx`
Wraps the entire app with providers:
- Redux store
- NextAuth session provider
- Other context providers

#### `proxy.ts`
Centralized API client for making requests to backend:
```typescript
// Example
import { proxy } from "@/proxy"

const response = await proxy.post('/api/user/order', orderData)
```

#### `lib/socket.ts`
Socket.io client initialization and event handling:
```typescript
import { socket } from "@/lib/socket"

socket.on('locationUpdate', (data) => {
  // Handle location update
})
```

#### `lib/db.ts`
MongoDB connection with caching:
```typescript
import connectDb from "@/lib/db"

const conn = await connectDb()
```

---

## 🏗️ Component Architecture

### Componentization Strategy

#### Page Components
- Located in `app/` directory
- Handle routing and layout
- Connect to Redux store
- Manage page-level state

#### Feature Components
- Located in `components/` directory
- Reusable across pages
- Accept props for data passing
- Examples: `AdminDashboard`, `UserDashboard`, `GroceryItemCard`

#### Layout Components
- Structural elements (Nav, Footer, Layout)
- Appear on multiple pages
- Often wrapped in provider components

#### Form Components
- Dedicated form components
- Validation and submission handling
- Examples: `RegisterForm`, `CheckoutMap`

### Component Examples

#### GroceryItemCard Component
```typescript
// Used to display individual grocery items
// Props: grocery data, quantity, onAddToCart callback
// Location: src/components/GroceryItemCard.tsx
```

#### AdminDashboard Component
```typescript
// Main admin interface
// Displays: inventory, orders, analytics
// Location: src/components/AdminDashboard.tsx
```

#### LiveMap Component
```typescript
// Real-time delivery tracking
// Uses Leaflet for maps
// Updates via Socket.io
// Location: src/components/LiveMap.tsx
```

---

## 🗂️ State Management

### Redux Store Structure

#### `store.ts`
Central Redux configuration:
```typescript
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
  },
})
```

#### `cartSlice.ts`
Shopping cart state:
```typescript
// State shape
{
  items: [
    { id, name, price, quantity, ... }
  ],
  total: number,
  itemCount: number
}

// Actions
addToCart, removeFromCart, updateQuantity, clearCart
```

#### `userSlice.ts`
User authentication state:
```typescript
// State shape
{
  user: { id, name, email, role, ... },
  isLoggedIn: boolean,
  loading: boolean
}

// Actions
setUser, logout, updateUser
```

### Using Redux

```typescript
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '@/redux/cartSlice'

export function ProductCard({ product }) {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart.items)
  
  const handleAddToCart = () => {
    dispatch(addToCart(product))
  }
  
  return (
    // JSX
  )
}
```

---

## 🔐 Authentication Flow

### NextAuth Implementation

1. **Sign In**: User clicks Google OAuth button
2. **Authorization**: Google redirects with auth code
3. **Callback**: NextAuth handles the callback
4. **Session**: User session stored in JWT
5. **Authorization**: Role-based access control applied

### Session Usage

```typescript
import { useSession } from 'next-auth/react'

export function UserDashboard() {
  const { data: session } = useSession()
  
  if (session?.user?.role === 'admin') {
    // Show admin content
  }
}
```

### Protected Routes

Routes are protected by checking session in layout/components:
```typescript
const session = await auth()
if (!session) redirect('/login')
```

---

## 🔌 API Integration

### API Routes Structure

All API routes follow this pattern:

```typescript
// src/app/api/endpoint/route.ts
import { NextRequest, NextResponse } from 'next/server'
import connectDb from '@/lib/db'
import Model from '@/models/Model.model'

export async function GET(req: NextRequest) {
  try {
    await connectDb()
    const data = await Model.find()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    await connectDb()
    const newData = await Model.create(body)
    return NextResponse.json(newData, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 })
  }
}
```

### Making API Calls from Components

```typescript
import axios from 'axios'

// In component
const fetchOrders = async () => {
  const res = await axios.get('/api/user/my-orders')
  return res.data
}

const createOrder = async (orderData) => {
  const res = await axios.post('/api/user/order', orderData)
  return res.data
}

const updateOrderStatus = async (orderId, status) => {
  const res = await axios.put('/api/admin/update-order-status', {
    orderId,
    status
  })
  return res.data
}
```

---

## 🎨 Styling

### Tailwind CSS

- **Framework**: Tailwind CSS v4
- **Preprocessor**: PostCSS
- **Location**: `src/app/globals.css`

### Utility Classes

```html
<!-- Flexbox -->
<div class="flex items-center justify-between">

<!-- Grid -->
<div class="grid grid-cols-3 gap-4">

<!-- Colors -->
<button class="bg-blue-500 text-white hover:bg-blue-600">

<!-- Responsive -->
<div class="hidden md:block lg:flex">

<!-- Spacing -->
<div class="p-4 m-2">
```

### Custom Styles

Add custom styles in `globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom components */
.btn-primary {
  @apply px-4 py-2 bg-blue-500 text-white rounded;
}
```

---

## ⚡ Performance Optimizations

### Next.js Image Optimization
```typescript
import Image from 'next/image'

<Image 
  src="/product.jpg" 
  alt="Product" 
  width={300} 
  height={300}
  priority={false}
/>
```

### Code Splitting
- Automatic with Next.js App Router
- Use dynamic imports for large components:
```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(
  () => import('@/components/Heavy'),
  { loading: () => <div>Loading...</div> }
)
```

### Caching Strategy
- Static generation for stable content
- Incremental Static Regeneration (ISR)
- On-demand revalidation with `revalidatePath`

---

## 📚 Common Tasks

### Adding a New Page

1. Create file: `src/app/feature/page.tsx`
2. Export default React component
3. Component automatically becomes a route

```typescript
// src/app/feature/page.tsx
export default function FeaturePage() {
  return <div>Feature content</div>
}
```

### Creating a New API Route

1. Create file: `src/app/api/feature/route.ts`
2. Export handler functions (GET, POST, etc.)

```typescript
export async function GET(req: NextRequest) {
  // Handler
}
```

### Adding a New Component

1. Create file: `src/components/NewComponent.tsx`
2. Export component
3. Import and use in pages

```typescript
// src/components/NewComponent.tsx
export function NewComponent({ prop }: { prop: string }) {
  return <div>{prop}</div>
}
```

### Adding Redux State

1. Create/update slice in `src/redux/`
2. Add to store in `src/redux/store.ts`
3. Use in components with `useDispatch` and `useSelector`

### Styling a Component

Use Tailwind classes directly:
```typescript
<div className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
  <h1 className="text-2xl font-bold text-gray-800">Title</h1>
</div>
```

---

## 🔗 Useful Links

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [React 19 Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [NextAuth.js](https://next-auth.js.org)
- [TypeScript](https://www.typescriptlang.org)

---

## 📝 Notes

- Ensure MongoDB is running before starting the dev server
- Set all environment variables in `.env.local`
- Socket server should be running on port 4000
- Check console for API errors during development

---

**Last Updated**: June 2026
