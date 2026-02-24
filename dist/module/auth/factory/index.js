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
exports.AuthFactoryService = void 0;
const enum_1 = require("../../../utiliti/common/enum");
const entity_1 = require("../entity");
const OTP_1 = require("../../../utiliti/OTP");
const hash_1 = require("../../../utiliti/hash");
class AuthFactoryService {
    createdUser(registerDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = new entity_1.User();
            user.fullName = registerDTO.fullName;
            user.email = registerDTO.email;
            user.password = yield (0, hash_1.generateHash)(registerDTO.password);
            user.phoneNumber = registerDTO.phoneNumber;
            user.otp = (0, OTP_1.generateOTP)();
            user.otpExpireAt = (0, OTP_1.generateExpiryDate)(5 * 60 * 60 * 1000);
            user.credentialUpdateAt = Date.now();
            user.gender = registerDTO.gender;
            user.role = enum_1.SYS_ROLE.user;
            user.userAgent = enum_1.USER_AGENT.local;
            user.isVerified = false;
            return user;
        });
    }
}
exports.AuthFactoryService = AuthFactoryService;
