"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthenticated = void 0;
const token_1 = require("../utiliti/token");
const DB_1 = require("../DB");
const utiliti_1 = require("../utiliti");
const isAuthenticated = () => {
    return (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
        const token = req.headers.authorization;
        const payload = (0, token_1.verifyToken)(token);
        const userRepository = new DB_1.UserRepository();
        const user = yield userRepository.exist({ _id: payload._id });
        if (!user) {
            throw new utiliti_1.NotFoundException("user not found");
        }
        ;
        req.user = user;
        next();
    });
};
exports.isAuthenticated = isAuthenticated;
