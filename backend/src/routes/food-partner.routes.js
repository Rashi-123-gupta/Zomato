const express = require('express')
const FoodPartnerController = require('../controller/food-partner.controller')
const authMiddleware = require('../middleware/auth.midddleware')

const router = express.Router()

// get
router.get('/:id', authMiddleware.authUserMiddleware, FoodPartnerController.getFoodPartnerById)


module.exports = router