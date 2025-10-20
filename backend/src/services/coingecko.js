import axios from "axios";
import { DEFAULT_CURRENCY } from "../../../shared/constants.js";

const getCoinGeckoApiConfig = () => {
  const demoKey = process.env.COINGECKO_DEMO_API_KEY;
  const proKey = process.env.COINGECKO_PRO_API_KEY;

  if (proKey) {
    return {
      baseUrl: "https://pro-api.coingecko.com/api/v3",
      type: "pro",
      key: proKey,
      headers: { "x-cg-pro-api-key": proKey },
    };
  }

  if (demoKey) {
    return {
      baseUrl: "https://api.coingecko.com/api/v3",
      type: "demo",
      key: demoKey,
      headers: { "x-cg-demo-api-key": demoKey },
    };
  }

  throw new Error(
    "CoinGecko API key is not set in environment variables. Set COINGECKO_PRO_API_KEY or COINGECKO_DEMO_API_KEY."
  );
};

const apiConfig = getCoinGeckoApiConfig();

const coingeckoApi = axios.create({
  baseURL: apiConfig.baseUrl,
  timeout: 10000,
  headers: apiConfig.headers,
});

/**
 * Get list of coins with market data
 * @param {Object} params - Query parameters (vs_currency, per_page, page, etc.)
 * @returns {Promise<Array>} - Array of coins with market data
 */
const getCoinsMarkets = async (params = {}) => {
  try {
    const response = await coingeckoApi.get("/coins/markets", { params });

    return response.data.map((coin) => ({
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      image: coin.image,
      current_price: coin.current_price,
      high_24h: coin.high_24h,
      low_24h: coin.low_24h,
      price_change_percentage_24h: coin.price_change_percentage_24h,
    }));
  } catch (error) {
    throw handleCoinGeckoError(error);
  }
};

/**
 * Get detailed information about a specific coin
 * @param {string} coinId - The coin ID (e.g., 'bitcoin')
 * @param {string} currency - The target currency (e.g., 'usd', 'eur', 'gbp')
 * @returns {Promise<Object>} - Detailed coin information
 */
const getCoinById = async (coinId, currency = DEFAULT_CURRENCY) => {
  try {
    const response = await coingeckoApi.get(`/coins/${coinId}`);

    const coin = response.data;

    return {
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      description: coin.description?.en,
      image: coin.image?.large,
      market_data: {
        current_price: coin.market_data?.current_price[currency],
        high_24h: coin.market_data?.high_24h[currency],
        low_24h: coin.market_data?.low_24h[currency],
        price_change_percentage_24h:
          coin.market_data?.price_change_percentage_24h,
        price_change_percentage_7d:
          coin.market_data?.price_change_percentage_7d,
        price_change_percentage_14d:
          coin.market_data?.price_change_percentage_14d,
        price_change_percentage_30d:
          coin.market_data?.price_change_percentage_30d,
        price_change_percentage_60d:
          coin.market_data?.price_change_percentage_60d,
        price_change_percentage_200d:
          coin.market_data?.price_change_percentage_200d,
        price_change_percentage_1y:
          coin.market_data?.price_change_percentage_1y,
      },
    };
  } catch (error) {
    throw handleCoinGeckoError(error);
  }
};

/**
 * Handle CoinGecko API errors
 * @param {Error} error - The error object
 * @returns {Error} - Formatted error
 */
const handleCoinGeckoError = (error) => {
  if (error.response) {
    const status = error.response.status;
    const message =
      error.response.data?.error ||
      error.response.data?.status?.error_message ||
      "CoinGecko API error";

    const apiError = new Error(message);
    apiError.status = status;
    apiError.isApiError = true;
    return apiError;
  } else if (error.request) {
    const networkError = new Error("No response from CoinGecko API");
    networkError.status = 503;
    networkError.isApiError = true;
    return networkError;
  } else {
    return error;
  }
};

export { getCoinsMarkets, getCoinById };
