# Save It

Know where every rupee goes. Save It is a simple daily expense tracker. Add any spending (cash, bus tickets, UPI), set a daily budget, and see your month in one chart.

**Live demo:** https://save-it-xi.vercel.app

> The first load can take about a minute because the free server wakes up from sleep.

## Features

- Sign up and login with username and password (JWT + bcrypt)
- Home page with a "You saved" or "You spent too much" status
- Monthly chart of daily spending (red bar means over the daily budget)
- Quick add box with labels like Food, Travel and Bills
- Compare today with the last 2 days
- Set only a daily budget (no salary needed) and see the month-end result
- Category breakdown, spending list, delete entries and previous months
- Works on mobile and desktop

## Tech Stack

- **Frontend:** React, Vite, Recharts
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)
- **Auth:** JWT, bcryptjs
- **Deployment:** Vercel (frontend), Render (backend)

## Run on your computer

1. Install Node.js 18 or newer and make a free MongoDB Atlas database.
2. Clone the project: `git clone https://github.com/Parvathykk2006/save-it.git`
3. Install server packages: `cd server` then `npm install`
4. Install client packages: `cd ../client` then `npm install`
5. In the `server` folder, copy `.env.example` to `.env` and fill in your values.
6. Start the server: `cd server` then `npm run dev`
7. Start the client in a second terminal: `cd client` then `npm run dev`
8. Open http://localhost:5173

## API

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/budget`
- `POST /api/expenses`, `GET /api/expenses?month=YYYY-MM`, `GET /api/expenses/summary`, `DELETE /api/expenses/:id`

## Author

Built by Parvathy K K as a full-stack project.