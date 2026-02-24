import { Router } from "express";
import { isAuthenticated } from "../../middleware/auth.middleware";
import commentServices from "./comment.service.js";
const router = Router({mergeParams:true });
router.post("{/:id}", isAuthenticated(), commentServices.create);
router.get("{/:id}", isAuthenticated(), commentServices.getSpecific);
router.delete("{/:id}", isAuthenticated(), commentServices.deleteComment);
router.patch("{/:id}", isAuthenticated(), commentServices.addReaction);
export default router;