const mongoose = require('mongoose')

function connectdb (){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("database connected")
    })
    .catch((err)=>{
        console.log(err)
    }) 
}

module.exports = connectdb