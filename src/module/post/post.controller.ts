import  {Router} from "express";
import { isAuthenticated } from "../../middleware/auth.middleware";
import postServices from "./post.service";
import { commentRouter } from "..";
const router = Router({});
router.use("/:postId/comment", commentRouter);
router.post("/", isAuthenticated(), postServices.create)
// router.post("/post",createPost);
router.patch("/:id", isAuthenticated(), postServices.addReaction)
router.get("/:id", postServices.getSpecific);
export default router;