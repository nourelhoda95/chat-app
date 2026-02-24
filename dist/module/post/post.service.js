"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const factory_1 = require("./factory");
const DB_1 = require("../../DB");
const utiliti_1 = require("../../utiliti");
const react_provider_1 = require("../../utiliti/common/providers/react.provider");
class PostService {
    constructor() {
        this.postFactoryService = new factory_1.PostFactoryService();
        this.postRepository = new DB_1.PostRepository();
        this.create = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const createPostDto = req.body;
            const post = this.postFactoryService.createPost(createPostDto, req.user);
            const createPost = yield this.postRepository.create(post);
            return res.status(201).json({
                success: true,
                message: "Post created successfully",
                data: { createPost },
            });
        });
        this.addReaction = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const { reaction } = req.body;
            const userId = req.user._id;
            yield (0, react_provider_1.addReactionProvider)(this.postRepository, id, userId.toString(), reaction);
            return res.sendStatus(204);
        });
        this.getSpecific = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const post = yield this.postRepository.getOne({ _id: id }, {}, { populate: [
                    { path: "userId", select: "fullName firstName lastName" },
                    { path: "reaction.userId", select: "fullName firstName lastName" },
                    { path: "comments.userId", select: "fullName firstName lastName" },
                    { path: "comments.reaction.userId", select: "fullName firstName lastName" },
                ] });
            if (!post)
                throw new utiliti_1.NotFoundException("Post not found");
            return res.status(200).json({
                success: true,
                message: "Post found successfully",
                data: { post },
            });
        });
        this.deletePost = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const postExist = yield this.postRepository.exist({ _id: id });
            if (!postExist)
                throw new utiliti_1.NotFoundException("Post not found");
            if (postExist.userId.toString() !== req.user._id.toString()) {
                throw new utiliti_1.UnAuthorizedException("You are not authorized to delete this post");
            }
            yield this.postRepository.delete({ _id: id });
            return res.status(200).json({
                success: true,
                message: "Post deleted successfully",
            });
        });
    }
}
;
exports.default = new PostService();
