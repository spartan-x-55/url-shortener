const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    shortid: {
        type : String,
        required : true,
        unique : true
    },
    redirecturl:{
        type : String,
        required : true
    },
    visitHistory : [{
        timestamp :{
            type : Number,
        }
    }],
    createdBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'users'     // refers to another collection, ie it is a foreign key, point to primary key of other collection
    }
},{timestamps : true}

);

const URL = mongoose.model('url',urlSchema);

module.exports = {URL};
