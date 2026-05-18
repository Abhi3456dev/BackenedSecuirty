const mongoose = require('mongoose');
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI,{dbName:'securityDB'});
        console.log("Database connected successfully")
    } catch(err){
         console.error("Database connection error:",err)
    };
    
}
module.exports = connectDB