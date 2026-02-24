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
exports.addReactionProvider = void 0;
const error_1 = require("../../error");
const enum_1 = require("../enum");
const addReactionProvider = (repo, id, userId, reaction) => __awaiter(void 0, void 0, void 0, function* () {
    const postExist = yield repo.exist({ _id: id });
    if (!postExist) {
        throw new error_1.NotFoundException("Post not found");
    }
    const userReactedIndex = postExist.reactions.findIndex((reaction) => {
        return reaction.userId.toString() === userId;
    });
    if (userReactedIndex !== -1) {
        // postExist.reactions.splice(userReactedIndex,1);
        // await repo.update({_id:id},
        //   {$set:{reactions:postExist.reactions}});
        // return res.sendStatus(204);
        yield repo.update({ _id: id }, { $push: { reactions: { userId,
                    reaction: { reaction: [null, undefined, ""]
                            .includes(reaction) ? enum_1.REACTION.like : reaction } } } });
    }
    else if ([undefined, null, ""].includes(reaction)) {
        yield repo.update({ _id: id }, { $pull: { reactions: { userId } } });
    }
    else {
        yield repo.update({ _id: id, "reactions.$.userId": userId }, { "reaction.$.reaction": reaction,
        });
    }
});
exports.addReactionProvider = addReactionProvider;
