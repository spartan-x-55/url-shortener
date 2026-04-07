const mongoose = require('mongoose');

async function connectmongodb(url){
    try{
        const res = await mongoose.connect(url);
        console.log('connected to mongodb');
    }
    catch(err){
        console.log(`error connecting mongodb`);
    }
}

module.exports = {connectmongodb};