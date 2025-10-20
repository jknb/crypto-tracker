import { useQuery } from "@tanstack/react-query";

import api from "../../../services/api";

/**
 * Get detailed information about a specific coin
 * @param {string} coinId - The coin ID
 * @returns {Promise<Object>} - Response with coin details
 */
const getCoinById = async (coinId, currency) => {
  return api.get(`/coins/${coinId}`, { params: { currency } });
};

export const useCoin = (coinId, currency) => {
  return useQuery({
    queryKey: ["coin", coinId, currency],
    queryFn: () => getCoinById(coinId, currency),
    enabled: !!coinId,
  });
};
