import express from "express";
import { createNewUser, deleteUserData, getDataById, getUsersData, updateUserData } from "../auth/authController.js";

const router = express.Router();

router.get("/", getUsersData);
router.get("/:id", getDataById);
router.post("/create", createNewUser);
router.put("/:id/update", updateUserData);
router.delete("/:id/delete", deleteUserData);

export default router;
