function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function errorHandler(error, req, res, _next) {
  console.error(error);
  res.status(500).json({ error: "server_error" });
}

module.exports = { asyncHandler, errorHandler };
