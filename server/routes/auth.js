import { Router } from "express"
import bcrypt from "bcryptjs"
import jwt from  "jsonwebtoken"
import User from "../models/User.js"

const router = Router()

// Register user
router.post('/register' , async (req,res)=>{
    const {username , password} = req.body
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: "Username already exists" });

    const hashedPassword = await bcrypt.hash(password,10)
    const user = new User({ username, password: hashedPassword });
    await user.save()
    res.json({ message: "User registered" });
})

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

export default router;