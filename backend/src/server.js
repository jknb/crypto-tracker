import "dotenv/config";
import express from "express";
import cors from "cors";
import coinsRouter from "./routes/coins.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/coins", coinsRouter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "CoinGecko Proxy API is running" });
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
