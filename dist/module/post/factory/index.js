"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostFactoryService = void 0;
const entity_1 = require("../entity");
class PostFactoryService {
    createPost(createPostDTO, userId) {
        const newPost = new entity_1.Post();
        newPost.content = createPostDTO.content;
        newPost.userId = userId._id;
        newPost.reactions = [];
        newPost.attachments = [];
        return newPost;
    }
    updatePost() { }
}
exports.PostFactoryService = PostFactoryService;
