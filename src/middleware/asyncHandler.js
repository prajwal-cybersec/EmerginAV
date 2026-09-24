// Wraps async route handlers so errors automatically go to Express's error handler
// instead of needing try/catch in every single controller function.

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};