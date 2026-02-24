import { IComment } from "../../../utiliti";
import { AbstractRepository } from "../../abstract.repository";
import { comment } from "./comment.model";

export class commentRepository extends AbstractRepository<IComment>{
    constructor(){
        super(comment);
    }
}