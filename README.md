<div align="center">

# KwickKart

### Full-stack real-time grocery delivery platform
*Order fresh groceries. Track live. Delivered in 10 minutes.*

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-7-green?style=flat-square&logo=mongodb)
![Socket.io](https://img.shields.io/badge/Socket.io-4.8-black?style=flat-square&logo=socket.io)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)

</div>

---

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="client/public/ss2.png" width="100%"/></td>
    <td width="50%"><img src="client/public/ss3.png" width="100%"/></td>
  </tr>
  <tr>
    <td width="50%"><img src="client/public/ss5.png" width="100%"/></td>
    <td width="50%"><img src="client/public/ss6.png" width="100%"/></td>
  </tr>
  <tr>
    <td width="50%"><img src="client/public/ss7.png" width="100%"/></td>
    <td width="50%"><img src="client/public/ss8.png" width="100%"/></td>
  </tr>
</table>

---

## Overview

KwickKart connects customers, delivery partners, and store admins in a single real-time ecosystem. Three role-based interfaces share one codebase — each user sees a completely different experience after login.

| Role | What they do |
|---|---|
| **Customer** | Browse catalog, add to cart, pay online or COD, track live |
| **Delivery Partner** | Accept assignments, share live location, verify OTP on handover |
| **Admin** | Manage inventory, monitor all orders, assign deliveries, view analytics |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        Browser / Mobile                             │
│                                                                     │
│   ┌──────────────┐   ┌──────────────────┐   ┌───────────────────┐  │
│   │  Customer UI │   │  Delivery Boy UI │   │     Admin UI      │  │
│   │  (Next.js)   │   │  (Next.js)       │   │     (Next.js)     │  │
│   └──────┬───────┘   └────────┬─────────┘   └────────┬──────────┘  │
└──────────┼────────────────────┼────────────────────────┼────────────┘
           │  HTTPS             │  WebSocket             │  HTTPS
           ▼                    ▼                        ▼
┌──────────────────────────────────────────────────────────────────────┐
│                        Next.js App Server                            │
│                                                                      │
│   ┌──────────────────────────────────────────────────────────────┐  │
│   │                    API Routes  /api/*                        │  │
│   │  /auth   /admin   /user   /delivery   /chat   /socket        │  │
│   └────────────────────────┬─────────────────────────────────────┘  │
│                            │  Mongoose ODM                           │
└────────────────────────────┼─────────────────────────────────────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
       ┌────────────┐  ┌──────────────┐  ┌──────────────────────────┐
       │  MongoDB   │  │ Socket.io    │  │   External Services      │
       │            │  │ Server :4000 │  │                          │
       │  users     │  │              │  │  Stripe   — payments     │
       │  orders    │  │  real-time   │  │  Cloudinary — images     │
       │  groceries │  │  location    │  │  Gemini — AI suggestions │
       │  messages  │  │  chat        │  │  Google OAuth — auth     │
       │  delivery  │  │  assignments │  │  Nodemailer — email OTP  │
       │  assign.   │  │              │  │                          │
       └────────────┘  └──────────────┘  └──────────────────────────┘
```

### Request / Delivery Flow

```
User places order
      │
      ▼
Next.js API Route  →  MongoDB (save order)
      │
      ▼
Admin dashboard shows new order
      │
      ▼
Admin assigns delivery boy  →  Socket.io emits "new-assignment"
      │
      ▼
Delivery boy receives assignment in real-time
      │
      ▼
Delivery boy accepts  →  location updates stream via WebSocket
      │
      ▼
Customer sees live map (Leaflet)
      │
      ▼
Delivery boy arrives  →  triggers OTP via Nodemailer
      │
      ▼
Customer shares OTP  →  delivery boy verifies  →  order complete
```

---

## Tech Stack

### Frontend — `client/`
| Library | Version | Purpose |
|---|---|---|
| Next.js | 16 | App Router, SSR, API routes |
| React | 19 | UI framework |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Styling |
| Redux Toolkit | 2.11 | Cart & user state |
| Socket.io-client | 4.8 | Real-time events |
| NextAuth | 5 beta | Auth (Google + Credentials) |
| Leaflet / React Leaflet | 1.9 / 5 | Delivery tracking maps |
| Recharts | 3.6 | Admin analytics charts |
| Motion | 12 | Animations |
| Cloudinary SDK | 2.8 | Image uploads |
| Stripe.js | — | Payment processing |
| Axios | 1.13 | HTTP requests |
| Lucide React | 0.554 | Icons |

### Backend — `socketServer/`
| Library | Version | Purpose |
|---|---|---|
| Express | 5.2 | HTTP server |
| Socket.io | 4.8 | WebSocket server |
| Mongoose | 9 | MongoDB ODM |
| Axios | 1.13 | Notify Next.js from socket events |
| Dotenv | 17 | Environment config |
| Nodemon | 3.1 | Dev auto-restart |

### Infrastructure
| Service | Purpose |
|---|---|
| MongoDB | Primary database with GeoJSON support |
| Cloudinary | Grocery & profile image CDN |
| Stripe | Online payment gateway + webhooks |
| Google OAuth | Social authentication |
| Google Gemini | AI grocery suggestions |
| Nodemailer | OTP email delivery |
| Vercel | Frontend deployment |
| Railway / Render | Socket server deployment |

---

## Features

### Customer
- Full-bleed hero with animated slides
- Browse 10 grocery categories
- Search by name or category
- Add to cart with live quantity controls (Redux)
- Checkout — COD or Stripe online payment
- Real-time order status updates via Socket.io
- Live delivery tracking on Leaflet map
- In-app chat with delivery partner
- AI-powered grocery suggestions (Gemini)
- Order history

### Delivery Partner
- Real-time assignment notifications
- Accept / reject orders
- Continuous GPS location broadcast
- Live map showing customer's address
- In-app chat with customer
- OTP-based delivery confirmation
- Today's earnings dashboard

### Admin
- Overview dashboard — orders, revenue, customers, pending deliveries
- 7-day order analytics bar chart
- Add / edit / delete grocery catalog
- Manage all orders and update statuses
- Delivery boy assignment
- Role-based sidebar navigation

---

## Project Structure

```
kwickkart/
├── client/                         # Next.js 16 frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/               # API route handlers
│   │   │   │   ├── admin/         # Grocery & order management
│   │   │   │   ├── auth/          # NextAuth + register
│   │   │   │   ├── chat/          # Messages + AI suggestions
│   │   │   │   ├── delivery/      # Assignments, OTP, location
│   │   │   │   ├── user/          # Orders, payment, profile
│   │   │   │   └── socket/        # Socket connect & location
│   │   │   ├── admin/             # Admin pages
│   │   │   ├── login/             # Auth pages
│   │   │   ├── register/
│   │   │   └── user/              # Cart, checkout, orders, tracking
│   │   ├── components/            # All shared UI components
│   │   ├── models/                # Mongoose schemas
│   │   ├── redux/                 # Store, cartSlice, userSlice
│   │   ├── lib/                   # db, socket, cloudinary, mailer
│   │   └── auth.ts                # NextAuth config
│   ├── public/                    # Static assets
│   ├── next.config.ts
│   └── package.json
│
├── socketServer/                   # Express + Socket.io server
│   ├── index.js                   # WS events + /notify endpoint
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- npm / yarn / pnpm

### 1 — Clone
```bash
git clone <repo-url>
cd kwickkart
```

### 2 — Install dependencies
```bash
# Frontend
cd client && npm install

# Socket server
cd ../socketServer && npm install
```

### 3 — Environment variables

**`client/.env.local`**
```env
MONGODB_URL=mongodb://127.0.0.1:27017/kwickkart
AUTH_SECRET=your-secret-32-chars-min
AUTH_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

NEXT_BASE_URL=http://localhost:3000
NEXT_PUBLIC_SOCKET_SERVER=http://localhost:4000

GEMINI_API_KEY=
EMAIL=
PASS=
```

**`socketServer/.env`**
```env
NEXT_BASE_URL=http://localhost:3000
PORT=4000
```

### 4 — Run

```bash
# Terminal 1 — MongoDB (skip if using Atlas)
mongod

# Terminal 2 — Socket server
cd socketServer && npm run dev

# Terminal 3 — Next.js
cd client && npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment

### Frontend → Vercel
1. Push to GitHub
2. Import repo in Vercel
3. Set all `client/.env.local` variables in Vercel dashboard
4. Update `AUTH_URL` and `NEXTAUTH_URL` to your production domain
5. Deploy

### Socket Server → Railway / Render
1. Connect repo
2. Set `NEXT_BASE_URL` to your Vercel domain
3. Set `ALLOWED_ORIGINS` to your Vercel domain
4. Deploy — update `NEXT_PUBLIC_SOCKET_SERVER` in Vercel to point to it

### Google OAuth — required for production
Add to your Google Cloud OAuth client:
- Authorised origin: `https://your-domain.vercel.app`
- Redirect URI: `https://your-domain.vercel.app/api/auth/callback/google`

### MongoDB Atlas
Replace local URL with Atlas SRV string and whitelist `0.0.0.0/0` in Network Access.

---

## API Reference

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| GET | `/api/admin/get-groceries` | List all groceries |
| POST | `/api/admin/add-grocery` | Add grocery item |
| PUT | `/api/admin/edit-grocery` | Edit grocery item |
| DELETE | `/api/admin/delete-grocery` | Delete grocery item |
| GET | `/api/admin/get-orders` | All orders |
| PUT | `/api/admin/update-order-status/:id` | Update order status |
| GET | `/api/user/my-orders` | Current user's orders |
| POST | `/api/user/order` | Place order |
| POST | `/api/user/payment` | Stripe payment intent |
| GET | `/api/delivery/get-assignments` | Delivery boy's queue |
| GET | `/api/delivery/current-order` | Active delivery |
| POST | `/api/delivery/otp/send` | Send OTP to customer |
| POST | `/api/delivery/otp/verify` | Verify OTP |
| GET | `/api/chat/messages` | Fetch chat history |
| POST | `/api/chat/ai-suggestions` | Gemini AI suggestions |

---

## Database Schemas

<details>
<summary>User</summary>

```typescript
{
  name: string
  email: string        // unique
  password?: string    // null for Google OAuth users
  mobile?: string
  role: 'user' | 'deliveryBoy' | 'admin'
  image?: string
  location: { type: 'Point'; coordinates: [lng, lat] }
  socketId?: string
  isOnline: boolean
}
```
</details>

<details>
<summary>Order</summary>

```typescript
{
  user: ObjectId
  items: [{ grocery, name, price, unit, image, quantity }]
  totalAmount: number
  isPaid: boolean
  paymentMethod: 'cod' | 'online'
  address: { fullName, mobile, city, state, pincode, fullAddress, latitude, longitude }
  status: 'pending' | 'out of delivery' | 'delivered'
  assignedDeliveryBoy?: ObjectId
  deliveryOtp?: string
  deliveryOtpVerification: boolean
  createdAt: Date
  deliveredAt?: Date
}
```
</details>

<details>
<summary>Grocery</summary>

```typescript
{
  name: string
  category: string   // one of 10 preset categories
  price: string
  unit: string
  image: string      // Cloudinary URL
}
```
</details>

<details>
<summary>DeliveryAssignment</summary>

```typescript
{
  order: ObjectId
  deliveryBoy: ObjectId
  status: 'assigned' | 'accepted' | 'completed'
  assignedAt: Date
  completedAt?: Date
}
```
</details>

---

<div align="center">

Made with Next.js 16 · MongoDB · Socket.io · Tailwind CSS

</div>
