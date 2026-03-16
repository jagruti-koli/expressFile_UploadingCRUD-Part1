const mongoose = require ('mongoose')

const profileSchema = new mongoose.Schema({
    "userName":{
        type:String,
        require:true,
        unique: true
    },
    "userEmail":String,
    "userPassword":String,
    "userProfile":String,
    "createdAt":{
        type:Date,
        default:Date.now()
    }
})

module.exports = mongoose.model("user", profileSchema)