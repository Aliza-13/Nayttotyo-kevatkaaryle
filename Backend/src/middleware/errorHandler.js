const errorHandler = (error, request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  const statusCode = error.status || error.statusCode || 500;

  let message = "Internal server error";

  if (statusCode === 400) {
    message = "Invalid request body";
  } else if (statusCode === 413) {
    message = "Request body is too large";
  }

  if (statusCode >= 500) {
    console.error(error);
  } else {
    console.warn(
      `${statusCode} ${request.method} ${request.originalUrl}: ${message}`
    );
  }

  response.status(statusCode).json({
    status: "error",
    message,
    timestamp: new Date().toISOString(),
  });
};

module.exports = errorHandler;
