import { Router } from "express";
import * as userService from "../services/user.service.js";

const router = Router();

router.get("/", (req, res) => {
    res.json(userService.getAll());
});

router.post("/", (req, res) => {
    const user = userService.create(req.body);
    res.status(201).json(user);
});

export default router;
