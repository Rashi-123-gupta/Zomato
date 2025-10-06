const jwt = require('jsonwebtoken')
const foodPartnerModel = require('../models/foodpartner.model')
const userModel = require('../models/user.models')

async function authFoodPartnerMiddleware(req, res, next){
    
    const token = await req.cookies.token

    if(!token){
        res.status(401).json({
            message: "Please Login first."
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.jwt_secret)
        const foodPartner = await foodPartnerModel.findById(decoded.id)

        req.foodPartner = foodPartner
        next()

    }catch(err){
         res.status(401).json({
            message: "Invalid token."
        })
    }
}

async function authUserMiddleware(req, res, next){
    
    const token = await req.cookies.token

    if(!token){
        res.status(401).json({
            message: "Please Login first."
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.jwt_secret)
        const user = await userModel.findById(decoded.id)

        req.user = user
        next()

    }catch(err){
         res.status(401).json({
            message: "Invalid token."
        })
    }
}

module.exports = {authFoodPartnerMiddleware, authUserMiddleware}