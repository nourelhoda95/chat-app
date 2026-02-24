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
exports.PostSchema = void 0;
const mongoose_1 = require("mongoose");
const common_1 = require("../common");
const comment_model_1 = require("../comment/comment.model");
exports.PostSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    content: {
        type: String,
        // required:function (this:IPost) {
        //   if (this.attachments?.length) return false;
        //   return true;
        // },
        trim: true,
        minlength: 6,
        maxlength: 1000
    },
    reactions: [common_1.reactionSchema],
    attachments: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Attachment"
        }]
}, {
    timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true }
});
exports.PostSchema.virtual("comments", {
    ref: "Comment",
    localField: "_id",
    foreignField: "postId"
});
exports.PostSchema.pre("deleteOne", function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        // const filter =  typeof this.getFilter == "function" ? this.getFilter():{};
        // const firstLayer = await Comment.find({postId:filter._id , parentIds:null});
        // if(firstLayer.length){
        //     for(const comment of firstLayer){
        //         await Comment.deleteOne({_id:comment._id});
        //     }
        // }
        // next();
        yield comment_model_1.Comment.deleteMany({ postId: this.getFilter()._id });
        next();
    });
});
