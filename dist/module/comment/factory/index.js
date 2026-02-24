"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const entity_1 = require("../entity");
class CommentFactoryService {
    createComment(createCommentDto, user, post, comment) {
        const newComment = new entity_1.Comment();
        newComment.userId = user._id;
        newComment.content = createCommentDto.content;
        newComment.postId = post._id || comment.postId;
        newComment.parentIds = comment._id;
        // newComment.parentIds.push(comment._id);
        newComment.reactions = [];
        newComment.mentions = [];
        return newComment;
    }
}
exports.default = CommentFactoryService;
