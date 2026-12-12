# Save It

A simple daily expense tracker. Add any spending (cash, bus ticket, GPay), set a daily budget,
and see your month in one chart.

## Features
- Login / register with username and password (JWT + bcrypt)
- Home page: "Hello <username>" and a "You saved / You spent too much" label
- Monthly chart of daily spending (red bar = crossed the daily budget)
- Centre box to add spending with a label (Food, Travel, ...)
- Today vs the last 2 days comparison
- Daily budget only (no salary), with a month-end result
- Category breakdown, spending list, delete entries, previous months

## Tech
React (Vite) + Recharts | Node.js + Express | MongoDB (Mongoose) | JWT

## Run on your computer
1. Install Node.js 18+ and create a free MongoDB Atlas database
2. `cd server && npm install`
3. `cd ../client && npm install`
4. Copy `server/.env.example` to `server/.env` and fill in MONGO_URI and JWT_SECRET
5. Terminal 1: `cd server && npm run dev`
6. Terminal 2: `cd client && npm run dev`
7. Open http://localhost:5173

## Deploy (Render + MongoDB Atlas, free)
1. MongoDB Atlas: create a free cluster, a database user, allow network access 0.0.0.0/0, copy the connection string
2. Push this folder to a GitHub repository
3. Render.com: New > Web Service > pick your repository
4. Build command: `npm run build`
5. Start command: `npm start`
6. Environment variables: `MONGO_URI`, `JWT_SECRET`
7. Deploy, then open the Render URL

## Change the app name
Edit `client/src/config.js` (APP_NAME and TAGLINE) and the `<title>` in `client/index.html`.

## API
- POST /api/auth/register, POST /api/auth/login, GET /api/auth/me, PUT /api/auth/budget
- POST /api/expenses, GET /api/expenses?month=YYYY-MM, GET /api/expenses/summary, DELETE /api/expenses/:id
