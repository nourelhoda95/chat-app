"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSchema = void 0;
const zod_1 = require("zod");
const utiliti_1 = require("../../utiliti");
exports.registerSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(3).max(20),
    email: zod_1.z.email(),
    password: zod_1.z.string().min(6).max(20),
    phoneNumber: zod_1.z.string().min(10).max(15),
    gender: zod_1.z.enum(utiliti_1.GENDER),
});
