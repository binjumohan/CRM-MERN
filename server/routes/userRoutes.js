const express = require("express")
const router = express.Router()

const { registerUser, loginUser,logout } = require("../controllers/userControllers")

router.get("/checkUser", (req,res)=>{
    res.status(200).json({
        message:"User authenticated"
    })
})



router.get("/logout", logout)

router.post("/register", registerUser)
router.post("/login", loginUser)

module.exports = router