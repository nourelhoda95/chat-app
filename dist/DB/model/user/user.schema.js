"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSchema = void 0;
const mongoose_1 = require("mongoose");
const enum_1 = require("../../../utiliti/common/enum");
exports.userSchema = new mongoose_1.Schema({
    firstName: { type: String, minlength: 2, maxlength: 20, required: true, trim: true },
    lastName: { type: String, minlength: 2, maxlength: 20, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: function () {
            if (this.userAgent === enum_1.USER_AGENT.google) {
                return false;
            }
            return true;
        } },
    credentialUpdateAt: { type: Date, default: Date.now },
    phoneNumber: { type: String },
    role: { type: Number, enum: enum_1.SYS_ROLE, default: enum_1.SYS_ROLE.user },
    gender: { type: Number, enum: enum_1.GENDER, default: enum_1.GENDER.male },
    userAgent: { type: Number, enum: enum_1.USER_AGENT, default: enum_1.USER_AGENT.local },
    otp: { type: String },
    otpExpireAt: { type: Date },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true, toJSON: {
        virtuals: true,
    }, toObject: {
        virtuals: true,
    } });
exports.userSchema.virtual("fullName").get(function () {
    return this.firstName + " " + this.lastName;
})
    .set(function (value) {
    this.firstName = value.split(" ")[0];
    this.lastName = value.split(" ")[1];
});
// userSchema.pre("save", async function (next){
// if(this.userAgent !== USER_AGENT.google && this['isNew'] == true)
//   await sendMail({
//   to: this.email,
//   subject: "confirm email",
// html:`<h1>your otp is ${( this.otp)}</h1>
// `
// });
// });
