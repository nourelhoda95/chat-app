import { Schema } from "mongoose";
import { IUser } from "../../../utiliti/common/interface";
import { GENDER, SYS_ROLE, USER_AGENT } from "../../../utiliti/common/enum";
import { log } from "console";
import { sendMail } from "../../../utiliti/email";

export const userSchema = new Schema <IUser> ({
  firstName: { type: String, minlength: 2,maxlength: 20,required: true ,trim: true },
  lastName: { type: String, minlength: 2,maxlength: 20,required: true ,trim: true },
  email: { type: String, required: true, unique: true ,lowercase: true ,trim: true  },
  password: { type: String, required: function (){
    if(this.userAgent === USER_AGENT.google){
      return false;
    }
    return true;
  }},
  credentialUpdateAt: { type: Date, default: Date.now },
  phoneNumber: { type: String },

  role: { type: Number, enum: SYS_ROLE, default: SYS_ROLE.user },

  gender: { type: Number, enum: GENDER, default: GENDER.male },
  userAgent: { type: Number, enum: USER_AGENT , default: USER_AGENT.local },
  otp: { type: String },
  otpExpireAt: { type: Date },
  isVerified: { type: Boolean, default: false },
  friends: [{ type: Schema.Types.ObjectId, ref: "User" }],


},{ timestamps: true ,toJSON:{
  virtuals:true,
},toObject:{
  virtuals:true,
}});



userSchema.virtual("fullName").get(function (this: IUser) {
  return this.firstName + " " + this.lastName;
})
.set(function (this: IUser, value : string) {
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

