/**
 * Formats a numeric price value into a localized currency string
 * @param {number} price - The price value to format
 * @param {string} currency - The currency code (e.g. 'USD', 'EUR')
 * @returns {string} Formatted price string or 'N/A' if price is null/undefined
 */
export const formatPrice = (price, currency) => {
  if (price === null || price === undefined) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: price < 1 ? 6 : 2,
  }).format(price);
};

/**
 * Formats a number into a compact representation (e.g. 1.2M, 5.3K)
 * @param {number} num - The number to format
 * @returns {string} Formatted compact number string or 'N/A' if num is null/undefined
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return "N/A";
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  }).format(num);
};

/**
 * Formats a percentage value with a + or - sign and 2 decimal places
 * @param {number} percentage - The percentage value to format
 * @returns {string} Formatted percentage string or 'N/A' if percentage is null/undefined
 */
export const formatPercentage = (percentage) => {
  if (percentage === null || percentage === undefined) return "N/A";
  return `${percentage >= 0 ? "+" : ""}${percentage.toFixed(2)}%`;
};

/**
 * Formats a date string into a localized long-format date
 * @param {string} dateString - The date string to format
 * @returns {string} Formatted date string or 'N/A' if dateString is falsy
 */
export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
