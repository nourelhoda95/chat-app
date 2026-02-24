"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactionSchema = void 0;
const mongoose_1 = require("mongoose");
const utiliti_1 = require("../../../utiliti");
exports.reactionSchema = new mongoose_1.Schema({
    reaction: {
        type: Number,
        enum: utiliti_1.REACTION,
        set: (value) => Number(value),
        // required:[true , 'null not allowed'],
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });
// reactionSchema.index({userId:1}, {unique:true});
