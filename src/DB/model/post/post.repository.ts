import {IPost} from "../../../utiliti";
import { AbstractRepository } from "../../abstract.repository";
import {post} from "./post.model";
export class PostRepository extends AbstractRepository<IPost>{
    constructor(){
        super(post);
    }
}
