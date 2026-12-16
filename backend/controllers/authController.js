import { User } from "../models/userModel.js"
import jwt from 'jsonwebtoken'

const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
}

export const googleAuth = async (req, res) => {
    try {
        const { name, email, avatar } = req.body
        if (!email) {
            return res.status(400).json({ message: "Email is required" })
        }
        let user = await User.findOne({ email })
        if (!user) {
            user = await User.create({ name: name || email.split("@")[0], email, avatar })
        }

        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "7d" })
        res.cookie("token", token, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })

        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const logoutUser = async (_, res) => {
    try {
         res.clearCookie("token", cookieOptions)
         return res.status(200).json({message:"User Logout Successfully"})
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
