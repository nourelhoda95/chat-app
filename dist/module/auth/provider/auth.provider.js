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
exports.authProvider = void 0;
const DB_1 = require("../../../DB");
const utiliti_1 = require("../../../utiliti");
exports.authProvider = {
    checkOTP(verifyAccountDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            const userRepository = new DB_1.UserRepository();
            const userExist = yield userRepository.exist({ email: verifyAccountDTO.email });
            if (!userExist) {
                throw new utiliti_1.NotFoundException("user not found");
            }
            if (userExist.otp !== verifyAccountDTO.otp) {
                throw new utiliti_1.BadRequestException("invalid otp");
            }
            if (userExist.otpExpireAt && userExist.otpExpireAt < new Date()) {
                throw new utiliti_1.BadRequestException("otp expired");
            }
        });
    },
    updateUser(filter, update) {
        return __awaiter(this, void 0, void 0, function* () {
            const userRepository = new DB_1.UserRepository();
            yield userRepository.update(filter, update);
        });
    },
};
