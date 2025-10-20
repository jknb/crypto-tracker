const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  if (err.isApiError) {
    return res.status(err.status || 500).json({
      success: false,
      error: err.message,
      details: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }

  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal server error",
    details: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export default errorHandler;
