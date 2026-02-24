import { IUser } from "../utiliti";
import { Document } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      user: IUser & Document;
    }
  }
}
