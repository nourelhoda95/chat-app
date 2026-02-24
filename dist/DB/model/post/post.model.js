"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.post = void 0;
const post_schema_1 = require("./post.schema");
const mongoose_1 = require("mongoose");
exports.post = (0, mongoose_1.model)("Post", post_schema_1.PostSchema);
exports.post.syncIndexes();
