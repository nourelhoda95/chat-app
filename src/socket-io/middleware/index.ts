import { verifyToken } from "../../utiliti/token";
import { NotFoundException } from "../../utiliti/error";
import { UserRepository } from "../../DB";
import { Socket } from "socket.io";

export const socketAuth = async(socket: Socket, next: Function) => {
    try {
      const { authorization } = socket.handshake.auth as any;

      const payload = verifyToken(authorization as string);
      // attach payload for later use
    const userRepoitory =new UserRepository();
    const user= await userRepoitory.getOne({ _id: payload._id });
      if (!user)throw new NotFoundException("User not found");
      socket.data.user=user;
      next();
    } catch (err) {
      return next(new Error("Unauthorized"));
    }
  };
  