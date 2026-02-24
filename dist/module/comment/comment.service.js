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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const DB_1 = require("../../DB");
const utiliti_1 = require("../../utiliti");
const factory_1 = __importDefault(require("./factory"));
const react_provider_1 = require("../../utiliti/common/providers/react.provider");
class CommentService {
    constructor() {
        this.postRepository = new DB_1.PostRepository();
        this.commentRepository = new DB_1.commentRepository();
        this.commentFactoryService = new factory_1.default();
        this.create = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { postId, id } = req.params;
            const createCommentDto = req.body;
            const postExist = yield this.postRepository.exist({ _id: postId });
            if (!postExist)
                throw new utiliti_1.NotFoundException("post not found");
            let commentExist = undefined;
            if (id) {
                commentExist = yield this.commentRepository.exist({ _id: id });
                if (!commentExist)
                    throw new utiliti_1.NotFoundException("comment not found");
            }
            const comment = this.commentFactoryService.createComment(createCommentDto, req.user, postExist, commentExist);
            const createdComment = yield this.commentRepository.create(comment);
            // createdComment.parentIds =[]; 
            // createdComment.markModified("parentIds");
            // await createdComment.save();
            return res.status(201).json({ message: "comment created successfully", success: true, data: { createdComment } });
        });
        this.getSpecific = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const comment = yield this.commentRepository.getOne({ _id: id }, {}, { populate: [{ path: "replies" },
                    { path: "userId", select: "fullName firstName lastName" },
                    { path: "reaction.userId", select: "fullName firstName lastName" },
                    { path: "comments.userId", select: "fullName firstName lastName" },
                    { path: "comments.reaction.userId", select: "fullName firstName lastName" },
                ] });
            if (!comment)
                throw new utiliti_1.NotFoundException("comment not found");
            return res.status(200).json({ message: "comment found successfully", success: true, data: { comment } });
        });
        this.deleteComment = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const comment = yield this.commentRepository.getOne({ _id: id }, {}, { populate: [{ path: "postId", select: "userId" }] });
            if (!comment)
                throw new utiliti_1.NotFoundException("comment not found");
            if (comment.userId.toString() !== req.user._id.toString() && comment.postId.toString() !== req.user._id.toString()) {
                throw new utiliti_1.UnAuthorizedException("You are not authorized to delete this post");
            }
            yield this.commentRepository.delete({ _id: id });
            return res.status(200).json({ message: "comment deleted successfully", success: true });
        });
        this.addReaction = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const { reaction } = req.body;
            const userId = req.user._id;
            yield (0, react_provider_1.addReactionProvider)(this.commentRepository, id, userId.toString(), reaction);
            return res.sendStatus(204);
        });
    }
}
exports.default = new CommentService();
