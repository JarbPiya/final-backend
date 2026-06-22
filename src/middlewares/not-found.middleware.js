export const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    message: `the requested url : ${req.method} ${req.path} not found on this server`,
  });
};
