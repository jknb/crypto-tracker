import { Router } from "express";
import { getCoinsMarkets, getCoinById } from "../services/coingecko.js";
import { DEFAULT_PAGE_SIZE } from "../../../shared/constants.js";
const router = Router();

/**
 * GET /api/coins/markets
 * Get list of coins with market data
 * Query params: vs_currency, order, per_page, page, sparkline, price_change_percentage
 */
router.get("/markets", async (req, res, next) => {
  try {
    const { currency, pageSize = DEFAULT_PAGE_SIZE, page = 1 } = req.query;

    const coins = await getCoinsMarkets({
      vs_currency: currency,
      per_page: Math.min(parseInt(pageSize), 250), // limit to API max page size
      page: parseInt(page),
    });

    res.json({
      success: true,
      data: coins,
      count: coins.length,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/coins/:id
 * Get detailed information about a specific coin
 * Params: id (coin id like 'bitcoin', 'ethereum')
 */
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { currency } = req.query;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Coin ID is required",
      });
    }

    const coin = await getCoinById(id, currency);

    res.json({
      success: true,
      data: coin,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
