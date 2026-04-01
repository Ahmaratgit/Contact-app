//yaha schema define karenge model folder ke andar
const mongoose = require('mongoose')
const contactSchema = mongoose.Schema({
    name :{
        type:String
    },
    phone :{
        type:String
    },
    email:{
        type:String
    }
})

const contact = mongoose.model("Contact",contactSchema)
module.exports= contact
