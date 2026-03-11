const User = require("../models/userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// REGISTER
exports.registerUser = async (req, res) => {

    try {

        const { username, email, password } = req.body

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            username,
            email,
            password: hashedPassword
        })

        res.status(201).json(user)

    } catch (error) {

        res.status(500).json({ message: error.message })

    }
}


// LOGIN
exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.json({ token })

    } catch (error) {

        res.status(500).json({ message: error.message })

    }

}


// LOGOUT
exports.logout = (req, res) => {

    res.clearCookie("token")

    res.status(200).json({
        message: "Logged out successfully"
    })

}