import express from "express";
import { register, login } from "../Controllers/user.js";

const router = express.Router();

//user register ka route

router.post('/register', register)


router.post('/login', login)

export default router;