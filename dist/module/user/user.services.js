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
const user_repository_1 = require("../../DB/model/user/user.repository");
const utiliti_1 = require("../../utiliti");
class UserService {
    constructor() {
        this.userRepository = new user_repository_1.UserRepository();
        this.getProfile = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const user = yield this.userRepository.getOne({ _id: req.params.id });
            if (!user) {
                throw new utiliti_1.NotFoundException("user not found");
            }
            return res.status(200).json({
                message: "user profile retrieved successfully",
                success: true,
                data: { user: req.user },
            });
        });
    }
}
exports.default = new UserService();
