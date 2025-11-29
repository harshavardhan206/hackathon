# SMART INVESTMENTS - Mutual Funds Platform

A comprehensive mutual funds investment platform with role-based dashboards for investors, advisors, administrators, and analysts.

## Features

- **Investor Dashboard**: Browse funds, manage portfolio, track transactions, calculate returns, and write reviews
- **Advisor Dashboard**: Manage clients, view AUM distribution, and track risk profiles
- **Admin Dashboard**: User and fund management with analytics
- **Analyst Dashboard**: Market trends analysis and performance tracking

## Tech Stack

- **Frontend**: React + Vite, Lucide Icons, Recharts
- **Backend**: Node.js, Express
- **Database**: MongoDB Atlas
- **Authentication**: JWT

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd mutual-funds-platform
```

2. Install dependencies:
```bash
npm install
cd server && npm install
```

3. Configure environment variables:
Create a `.env` file in the `server` directory:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

4. Start the backend server:
```bash
cd server
node server.js
```

5. Start the frontend (in a new terminal):
```bash
npm run dev
```

6. Access the application at `http://localhost:5173`

## Default Users

You can create users with the following roles:
- `investor` - Access to investment features
- `advisor` - Financial advisor dashboard
- `admin` - Platform administration
- `analyst` - Data analysis dashboard

## License

MIT
