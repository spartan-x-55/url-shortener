// const sessiontouser = new Map();
const jwt = require('jsonwebtoken');
const signature = 'gthegoat@1';

function setuser(user){
    // console.log('user set');
    // sessiontouser.set(id,user);
    const token = jwt.sign(user,signature);
    return token;
}

function getuser(token){
    const user = jwt.verify(token,signature);
    return user;
}

function getall(){
    sessiontouser.forEach((key,value)=>{
        console.log(key+"   "+value,'\n');
    })
}


module.exports = {setuser,getuser};