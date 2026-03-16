const mongoose = require('mongoose')

const connection = async ()=>{
    try {
        await mongoose.connect('mongodb+srv://jagrutikoli1204:jagrutikoli1204@cluster0.96fv0jv.mongodb.net/linkedInDB')
        console.log("DB Connection successfully");
        
    } catch (error) {
        console.log("DB Connection failed" + error);
        
    }
}

connection()

module.exports = connection