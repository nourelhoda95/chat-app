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
exports.commentSchema = void 0;
const mongoose_1 = require("mongoose");
const common_1 = require("../common");
exports.commentSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    postId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Post",
        required: true,
    },
    parentIds: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Comment",
        }],
    content: {
        type: String,
        reactions: [common_1.reactionSchema],
        required: true,
        trim: true,
        minlength: 6,
        maxlength: 1000,
    },
    attachments: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Attachment"
        }],
    mentions: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "User"
        }],
}, {
    timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true }
});
exports.commentSchema.virtual("replies", {
    ref: "Comment",
    localField: "_id",
    foreignField: "parentIds",
});
exports.commentSchema.pre('deleteOne', function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        const filter = this.getFilter();
        const replies = yield this.model.find({ parentIds: filter._id });
        if (replies.length) {
            for (const reply of replies) {
                yield this.model.deleteOne({ _id: reply._id });
            }
        }
        next();
    });
});
