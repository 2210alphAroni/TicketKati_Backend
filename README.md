# 🚌 TicketKati — Backend API

Bangladesh Bus Ticket Booking System — REST API built with Node.js, Express & MongoDB Atlas.

## Developer
**Nabinur Islam Roni**

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas + Mongoose
- **Auth**: JWT + bcryptjs
- **Payment**: SSLCommerz (Sandbox/Live)
- **Email**: Nodemailer (Gmail)
- **Security**: Helmet, express-rate-limit, CORS

## Getting Started

```bash
# Clone repo
git clone https://github.com/2210alphAroni/ticketkati-backend.git
cd TicketKati_Backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Fill in your values in .env

# Run development server
npm run dev

# Run production
npm start
```

API runs at `http://localhost:5000`

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Buses
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/buses | Get all buses |
| GET | /api/buses/search?from=&to= | Search buses by route |
| GET | /api/buses/:id | Get single bus |
| GET | /api/buses/:id/seats | Get seat availability |

### Bookings
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/bookings | Create booking |
| GET | /api/bookings/my | Get my bookings |
| GET | /api/bookings/:id | Get single booking |
| PATCH | /api/bookings/:id/cancel | Cancel booking |

### Payments
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/payment/initiate | Initiate SSLCommerz payment |
| POST | /api/payment/success | Payment success callback |
| POST | /api/payment/fail | Payment fail callback |
| POST | /api/payment/cancel | Payment cancel callback |
| POST | /api/payment/ipn | SSLCommerz IPN webhook |

### Admin
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/admin/users | Get all users |
| GET | /api/admin/bookings | Get all bookings |
| POST | /api/admin/buses | Add new bus |
| PUT | /api/admin/buses/:id | Update bus |
| DELETE | /api/admin/buses/:id | Delete bus |

## Deployment (Render.com — Free)
1. Push to GitHub
2. Go to render.com → New Web Service
3. Connect your repo
4. Set environment variables
5. Deploy!

## SSLCommerz Setup
1. Go to sslcommerz.com
2. Register for Sandbox account (free, no documents needed)
3. Get Store ID and Store Password
4. Add to .env file
5. For live: apply with trade license

## License
MIT © 2026 Nabinur Islam Roni
