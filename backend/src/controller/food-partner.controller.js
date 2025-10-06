


const foodModel = require('../models/food.model');
const foodPartnerModel = require('../models/foodpartner.model');

async function getFoodPartnerById(req, res) {
    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId)
    const FoodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId })
    if (!foodPartner) {
        return res.status(404).json({ message: "Food partner not found" })
    }
    res.status(200).json({
        message: "Food partner fetched successfully",
        foodPartner: {
            ...foodPartner.toObject(),
            foodItems: FoodItemsByFoodPartner
        },

    })
}


module.exports = {getFoodPartnerById}