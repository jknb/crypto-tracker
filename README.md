# Cryptocurrency Market Tracker

A full-stack application for tracking cryptocurrency prices and market data using the CoinGecko API.

## 🛠 Tech Stack

**Frontend:**

- React
- Vite
- Styled Components
- Tanstack Query

**Backend:**

- Node.js
- Express
- nodemon
- CoinGecko API integration

## 📁 Project Structure

```
.
├── backend/              # Express API server
│   └── src/
│       ├── middleware/   # Error handling, etc.
│       ├── routes/       # API routes
│       └── services/     # External API services
├── frontend/             # React application
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── features/     # Feature-based modules
│       ├── hooks/        # Reusable React hooks
│       ├── services/     # API client
│       └── styles/       # Global styles
└── shared/               # Shared constants and utilities
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd <project-name>
```

2. Install all dependencies (recommended):

```bash
npm run install:all
```

OR

2. Install dependencies manually:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

**Option 1: Run both services from root (recommended)**

```bash
npm run dev
```

**Option 2: Run services separately**

1. Start the backend server:

```bash
cd backend
npm run dev
```

2. In a new terminal, start the frontend:

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000` (unless specified differently in the backend `PORT` environment variable).

## 🔐 Environment Variables

### Backend (.env)

```env
PORT=5000
# Only one API key is needed. Pro key takes precedence if both are provided.
COINGECKO_DEMO_API_KEY=YOUR-DEMO-API-KEY
COINGECKO_PRO_API_KEY=YOUR-PRO-API-KEY
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

See `.env.example` files in each directory for more details.

## 🙏 Acknowledgments

- Data provided by [CoinGecko API](https://www.coingecko.com/en/api)
- Built with React and Express

## 📧 Contact

Christos Alvertis - alvertischris@gmail.com

Project Link: [https://github.com/jknb/crypto-tracker](https://github.com/jknb/crypto-tracker)
