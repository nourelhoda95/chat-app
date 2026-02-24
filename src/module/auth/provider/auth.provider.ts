import { UserRepository } from "../../../DB";
import { BadRequestException, IUser, NotFoundException } from "../../../utiliti";
import { VerifyAccountDTO } from "../auth.dto";
import { FilterQuery } from "mongoose";
export const authProvider = {
async  checkOTP(verifyAccountDTO:VerifyAccountDTO){
    const userRepository = new UserRepository();
    
    const userExist = await userRepository.exist({email: verifyAccountDTO.email});
if(!userExist){
  throw new NotFoundException("user not found");
}
if(userExist.otp !== verifyAccountDTO.otp){
  throw new BadRequestException("invalid otp");
}
if(userExist.otpExpireAt && userExist.otpExpireAt < new Date()){
  throw new BadRequestException("otp expired");
}
  },

async updateUser(filter:FilterQuery<IUser>,update:any){
    const userRepository = new UserRepository();
     await userRepository.update(filter,update);
},
};   