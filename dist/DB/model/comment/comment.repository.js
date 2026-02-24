"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRepository = void 0;
const abstract_repository_1 = require("../../abstract.repository");
const comment_model_1 = require("./comment.model");
class commentRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(comment_model_1.comment);
    }
}
exports.commentRepository = commentRepository;
