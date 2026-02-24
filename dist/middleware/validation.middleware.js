"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValid = void 0;
const utiliti_1 = require("../utiliti");
const isValid = (schema) => {
    return (req, res, next) => {
        let data = Object.assign(Object.assign(Object.assign({}, req.body), req.params), req.query);
        const result = schema.safeParse(data);
        console.log(result);
        if (result.success == false) {
            let errorMessages = result.error.issues.map((issue) => ({
                message: issue.message,
                path: String(issue.path[0]),
            }));
            console.log(errorMessages);
            throw new utiliti_1.BadRequestException('validation error', errorMessages);
        }
        return next();
    };
};
exports.isValid = isValid;
