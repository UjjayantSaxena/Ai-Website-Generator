import jwt from 'jsonwebtoken'
import { User } from '../models/userModel.js'

export const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({
                message: "Authentication required"
            })
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY)
        const user = await User.findById(decoded.id)
        if (!user) {
            return res.status(401).json({
                message: "User not found"
            })
        }
        req.user = user
        next()
    } catch (error) {
        console.log(error)
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
}