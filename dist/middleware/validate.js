"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
/**
 * Generic function for validating endpoints
 */
function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        if (!result.success) {
            return res.status(400).json({
                errors: result.error.format(),
            });
        }
        next();
    };
}
//# sourceMappingURL=validate.js.map