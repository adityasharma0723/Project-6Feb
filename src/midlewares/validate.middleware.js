import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
    try {
        req.body = schema.parse(req.body);
        next();
    } catch (error) {
        console.log("ZOD ERROE:", err);

        if (err instanceof ZodError) {
            return res.status(400).json({
                message: "Validation failed",
                error: err.issues,
            });
        }
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

// it is a custom validation middleware that uses a ZOD schema to validate the incoming request body. If the data is valid the request continues to the next controller otherwise it will return a proper error
