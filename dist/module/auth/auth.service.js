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
const utiliti_1 = require("../../utiliti");
const DB_1 = require("../../DB");
const factory_1 = require("./factory");
const auth_provider_1 = require("./provider/auth.provider");
const token_1 = require("../../utiliti/token");
class AuthService {
    constructor() {
        // private dbPostService= new DBService<IUser>(User);
        this.userRepository = new DB_1.UserRepository();
        this.authFactoryService = new factory_1.AuthFactoryService();
        this.register = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const registerDTO = req.body;
            // if(!result.success){
            //   throw new BadRequestException(result.error.message);
            // }
            const userExist = yield this.userRepository.exist({ email: registerDTO.email, });
            if (userExist) {
                throw new utiliti_1.ConflictException("user already exist");
            }
            const user = yield this.authFactoryService.createdUser(registerDTO);
            yield this.userRepository.create(user);
            // await this.userRepository.getAllUsers();
            // // this.dbPostService.getAllUsers();
            delete user.password;
            delete user.otp;
            delete user.otpExpireAt;
            // const user = new User(registerDTO);
            // const createdUser = await user.save();
            return res.status(201).json({
                message: "user created successfully",
                success: true,
                data: { user },
            });
        });
        this.verifyAccount = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const verifyAccountDTO = req.body;
            yield auth_provider_1.authProvider.checkOTP(verifyAccountDTO);
            yield this.userRepository.update({
                email: verifyAccountDTO.email
            }, { isVerified: true, $unset: { otp: "", otpExpireAt: "" } });
            return res.status(204).json({
                message: "account verified successfully",
                success: true,
            });
        });
        this.login = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const loginDTO = req.body;
            const userExist = yield this.userRepository.exist({ email: loginDTO.email });
            if (!userExist) {
                throw new utiliti_1.ForbiddenException("invalid credentials");
            }
            ;
            if (!(yield (0, utiliti_1.compareHash)(loginDTO.password, userExist.password))) {
                throw new utiliti_1.ForbiddenException("invalid credentials");
            }
            const accessToken = (0, token_1.generateToken)({ payload: { _id: userExist._id,
                    role: userExist.role },
                options: { expiresIn: "1d" },
            });
            return res.status(200).json({
                message: "login successfully",
                success: true,
                data: { accessToken },
            });
        });
    }
}
exports.default = new AuthService();
