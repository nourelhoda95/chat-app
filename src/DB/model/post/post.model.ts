import { PostSchema } from "./post.schema";
import {model} from "mongoose";

export const post = model("Post",PostSchema);
post.syncIndexes();


