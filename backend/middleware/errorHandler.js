// Express 5 forwards rejected async handlers here automatically,
// so controllers don't need try/catch or an asyncHandler wrapper.
// Details are logged server-side only; clients never see internal errors.
export const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (err.name === "ValidationError" || err.name === "CastError") {
        return res.status(400).json({
            message: err.message,
            error: "VALIDATION_ERROR"
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            message: "Duplicate resource",
            error: "CONFLICT_ERROR"
        });
    }

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON payload",
            error: "REQUEST_ERROR"
        });
    }

    const status = err.status || 500;
    const isServerError = status >= 500;
    res.status(status).json({
        message: isServerError ? "Internal server error" : err.message,
        error: isServerError ? "INTERNAL_SERVER_ERROR" : "REQUEST_ERROR"
    });
};