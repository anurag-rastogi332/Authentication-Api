import jwt from "jsonwebtoken"
import { User } from "../Models/User.js"

export const isAuthenticated = async (req, res, next) => {
    const token = req.header('Auth')
    // console.log("checking token=",token)
    if (!token) return res.json({ Message: "login first" })
    const decoded = jwt.verify(token, 'cffvdfdfvffv');

    console.log("token data=", decoded)

    const id = decoded.userId;
    let user = await User.findById(id)
    if (!user) return res.json({ Message: "user not found" });

    req.user = user;

    next();
}


