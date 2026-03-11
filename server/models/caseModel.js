const mongoose = require("mongoose")

const caseSchema = new mongoose.Schema({

    customer_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Customer"
    },

    title:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    priority:{
        type:String,
        default:"medium"
    },

    status:{
        type:String,
        default:"open"
    },

    created_at:{
        type:Date,
        default:Date.now
    }

})

module.exports = mongoose.model("Case",caseSchema)