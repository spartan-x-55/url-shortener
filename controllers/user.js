const {user} = require('../models/user');
const {URL} = require('../models/url');
const {setuser,getuser} = require('../service/auth');

const {v4 : uuidv4} = require('uuid');

async function handleusersignup(req,res){
    const {username,email,password} = req.body;
    if(!username || !email || !password){
        return res.status(400).json({error : 'send all the fields'});
    }
    try{
        const result = await user.create({
            name: username,email : email,password:password
        });
        res.render('login');
    }
    catch(err){
        res.status(500).json({error : 'error creating document'})
    }
}


async function handleuserlogin(req,res){
    const {username,email,password} = req.body;
    try{
        const result = await user.findOne({email : email, password : password});
        if(!result) {
            return res.render('login',{error : 'invalid credentials'});
        }
        const token = setuser(result.toObject());
        // setuser(sessionid,result);
        res.cookie('uidg',token,{maxAge : 1000*60*60});
        const allurls = await URL.find();
        res.render('home',{urls : allurls});
    }
    catch(err){
        console.log(err);
        res.status(500).json({error : 'error creating document'})
    }
}

module.exports = {handleusersignup,handleuserlogin};