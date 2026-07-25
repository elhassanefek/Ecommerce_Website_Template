# Ecommerce Website Template

A full-stack ecommerce template with React frontend and Express/MongoDB backend. Includes an admin dashboard for managing products and orders.

## Tech Stack

### Client
- React 19 + Vite 7
- Redux Toolkit + redux-persist (cart & auth state)
- React Query (server state management)
- React Router v7 (client-side routing)
- styled-components (styling)

### Server
- Express 5 + Mongoose 9
- MongoDB Atlas
- JWT authentication (bcryptjs, jsonwebtoken)
- Helmet, CORS, rate limiting, mongo-sanitize (security)
- Multer + Sharp (image uploads & processing)
- PDFKit (invoice generation)
- Winston (logging)
- Nodemailer (emails)

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone & Install

```bash
git clone https://github.com/elhassanefek/Ecommerce_Website_Template
cd Ecommerce_Website_Template

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Server

Copy and edit the server config:

```bash
cd server
cp config.env.example config.env
```

Update `config.env`:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=90d
JWT_COOKIE_EXPIRES_IN=90
DATABASE=mongodb+srv://<user>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
DATABASE_PASSWORD=your_db_password
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USERNAME=your_email_user
EMAIL_PASSWORD=your_email_pass
```

### 3. Run

```bash
# Server (runs on http://localhost:5000)
cd server
npm start

# Client (runs on http://localhost:5173)
cd client
npm run dev
```

The Vite dev server proxies `/api` requests to the Express server automatically.

## Project Structure

```
├── client/
│   └── src/
│       ├── features/
│       │   ├── auth/         # Auth slice, hooks (login, signup, logout)
│       │   ├── cart/         # Redux cart slice + cart service
│       │   ├── checkout/     # Checkout form component
│       │   └── dashboard/    # Dashboard components, hooks, layout
│       ├── pages/            # Route pages (Home, Login, Signup, Cart, Orders...)
│       │   └── dashboard/    # Admin dashboard pages
│       ├── services/         # API clients (apiClient, apiClientv1)
│       ├── style/            # GlobalStyles, styled components
│       └── ui/               # Shared components (HeaderMenu, NavBar, ErrorBoundary...)
├── server/
│   └── src/
│       ├── controllers/      # Route handlers (auth, product, order, cart, review...)
│       ├── middleware/        # Error handling, auth, request ID
│       ├── models/           # Mongoose schemas (Product, Order, User, Cart, Review)
│       ├── routes/           # Express route definitions
│       └── utils/            # Helpers (email, file handling, API features)
```

## Features

### Storefront
- Product browsing with search filtering
- Single product view with add-to-cart
- Cart with quantity management (persisted to localStorage)
- Checkout flow (single product or full cart)
- Order history and order detail tracking

### Authentication
- Login / Signup with JWT
- Guest checkout (browse & add to cart without account)
- Protected routes (order history, checkout)

### Admin Dashboard (`/dashboard`)
- Overview with stats (products, revenue, orders, status breakdown)
- Product management (list, create, delete)
- Order management (list, filter by status, update status, mark as paid/delivered)
- Admin-only route protection

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/v1/users/signup | Register | No |
| POST | /api/v1/users/login | Login | No |
| GET | /api/v1/users/me | Get current user | Yes |
| GET | /api/v1/products | List products | No |
| GET | /api/v1/products/:id | Get product | No |
| POST | /api/v1/products | Create product | Admin |
| PATCH | /api/v1/products/:id | Update product | Admin |
| DELETE | /api/v1/products/:id | Delete product | Admin |
| POST | /api/v1/orders | Create order | Yes |
| GET | /api/v1/orders | List orders | Yes |
| GET | /api/v1/orders/:id | Get order | Yes |
| PATCH | /api/v1/orders/:id/status | Update status | Admin |
| DELETE | /api/v1/orders/:id | Delete order | Admin |

## Scripts

### Client
```bash
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Server
```bash
npm start        # Start with nodemon
```
