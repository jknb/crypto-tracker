import { keepPreviousData, useQuery } from "@tanstack/react-query";

import api from "../../../services/api";

/**
 * Get list of coins with market data
 * @param {Object} params - Query parameters
 * @returns {Promise<Object>} - Response with coins data
 */
const getCoinsMarkets = async (params = {}) => {
  return api.get("/coins/markets", {
    params,
  });
};

export const useCoins = ({ currency, pageSize, page }) => {
  return useQuery({
    queryKey: ["coins", currency, { page, pageSize }],
    queryFn: () =>
      getCoinsMarkets({
        currency,
        pageSize,
        page,
      }),
    placeholderData: keepPreviousData,
  });
};
