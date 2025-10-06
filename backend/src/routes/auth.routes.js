const express = require('express')
const authController = require('../controller/auth.controller')

const router = express.Router()

// User authentiaction
router.post("/user/register", authController.userRegister)
router.post("/user/login", authController.userLogin)
router.get("/user/logout", authController.userLogout)

// Food partner authentication
router.post("/foodPartner/register", authController.foodPartnerRegister)
router.post("/foodPartner/login", authController.foodPartnerLogin)
router.get("/foodPartner/logout", authController.foodPartnerLogout)


module.exports = router