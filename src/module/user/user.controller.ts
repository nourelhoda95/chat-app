import { Router } from "express";
import userService from "./user.services";

const router = Router();

router.get("/:id",userService.getProfile);
export default router;