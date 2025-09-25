import bcrypt from "bcryptjs";
import { User } from '../Models/User.js';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    //  console.log("printing the data",req.body);

    if (name == "" || email == "" || password == "") return res.json({ message: "all fields required" });
    let user = await User.findOne({ email });
    if (user) return res.json({ message: "user already exist", success: false });
    const hashPassword = await bcrypt.hash(password, 10);
    user = await User.create({ name, email, password: hashPassword });



    res.json({ Message: "user created successfully", success: true, user });
}

export const login = async (req, res) => {

    const { email, password } = req.body;
    if (email == "" || password == "") return res.json({ message: "all fields required" });
    const user = await User.findOne({ email });
    if (!user) return res.json({ message: "user not exist", success: false });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.json({ message: "invalid password", success: false });

    const token = jwt.sign({ userId: user._id }, 'cffvdfdfvffv', {
        expiresIn: '1d'
    })

    res.json({ message: `welcome ${user.name}`, token, success: true });

}