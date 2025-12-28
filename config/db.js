const mongoose = require('mongoose');
const colors = require('colors')
// function mongodb Database connection


 const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected TO DataBase ${mongoose.connection.host}`.bgCyan);
        
    } catch (error) {
        console.log('DB Error' , error.bgRed);
        
    }
}

module.exports = connectDb;