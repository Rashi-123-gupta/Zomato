//start server
require('dotenv').config()
const app = require('./src/app')
const connectdb = require('./src/database/db')

connectdb()

app.listen('3000', (req,res)=> {
    console.log("server is running at port 3000")
})