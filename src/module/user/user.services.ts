import { UserRepository } from "../../DB/model/user/user.repository";
import type { NextFunction, Request, Response } from "express";
import { NotFoundException } from "../../utiliti";

class UserService {
  private userRepository = new UserRepository();
  constructor() {}
  getProfile = async (req: Request, res: Response, next: NextFunction) => {
    const user = await this.userRepository.getOne({ _id: req.params.id });
    if(!user){
      throw new NotFoundException("user not found");
    }
    return res.status(200).json({
      message: "user profile retrieved successfully",
      success: true,
      data: {user: req.user},
    });
  };
    
}
export default new UserService();
