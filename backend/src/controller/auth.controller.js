const userModel  = require("../models/user.models");
const bcrypt = require('bcrypt');
const express = require("express");
const jwt = require('jsonwebtoken');
const foodPartnerModel = require("../models/foodpartner.model");


async function userRegister(req, res) {
   const {fullname, email, password} = req.body

   const isUserExist = await userModel.findOne({email})

   if(isUserExist){
    return res.status(400).json({
        message: "user already exist"
    })
   }

   const hashedPassword = await bcrypt.hash(password,10)

   const user = await userModel.create({
    fullname,
    email,
    password:hashedPassword
   })

   const jwtToken = jwt.sign({
    id: user._id,
   }, process.env.jwt_secret)

   res.cookie("token", jwtToken)

   res.status(201).json({
    message: "user created",
    user: {
        _id: user._id,
        email: user.email ,
        fullname: user.fullname,
    }
   })
}

async function userLogin(req,res){

    const { email, password} = req.body;

    const user = await userModel.findOne({email})

    if(!user){
        return res.status(404).json({
            message : "Invalid user email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(404).json({
            message : "Invalid user email or password"
        })
    }

    const token = jwt.sign({
        id: user._id,
    }, process.env.jwt_secret)

    res.cookie("token", token)

    res.status(201).json({
    message: "Login Sucessfully!",
    user: {
        _id: user._id,
        email: user.email    }
   })

}

async function userLogout(req, res){
    res.clearCookie("token")

    res.status(200).json({
        message: "User Logged out successfully!"
    })
}

async function foodPartnerRegister(req,res){
    const {fullname, email, password, phone, address, contactName} = req.body

    const isFoodPartner = await foodPartnerModel.findOne({email})

    if(isFoodPartner){
     res.status(400).json({
        message: "Food Partner already exist"
     })   
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const foodPartner = await foodPartnerModel.create({
        fullname,
        email,
        password: hashedPassword,
        phone,
        address,
        contactName
    })

    const token = jwt.sign({
        id: foodPartnerModel._id
    }, process.env.jwt_secret)

    res.cookie("token", token)

    res.status(201).json({
        message: "food partner register successfully",
        foodPartner: {
            id:foodPartner._id,
            fullname: foodPartner.fullname,
            email: foodPartner.email,
            address: foodPartner.address,
            phone: foodPartner.phone,
            contactName: foodPartner.contactName
        }
    })
}

async function foodPartnerLogin(req,res){

    const { email, password} = req.body;

    const foodPartner = await foodPartnerModel.findOne({email})

    if(!foodPartner){
        return res.status(404).json({
            message : "Invalid foodPartner email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,foodPartner.password)
    if(!isPasswordValid){
        return res.status(404).json({
            message : "Invalid foodPartner email or password"
        })
    }

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.jwt_secret)

    res.cookie("token", token)

    res.status(201).json({
    message: "Login Sucessfully!",
    foodPartner: {
        _id: foodPartner._id,
        email: foodPartner.email    }
   })

}

async function foodPartnerLogout(req, res){
    res.clearCookie("token")

    res.status(200).json({
        message: "foodPartner Logged out successfully!"
    })
}
 



module.exports =  {userRegister, userLogin, userLogout, foodPartnerLogin, foodPartnerRegister, foodPartnerLogout}