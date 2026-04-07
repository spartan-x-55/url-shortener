const express = require('express');
const app = express();
const {connectmongodb} = require('./connection');
const router = require('./Routes/url');
const userrouter = require('./Routes/user');
const {URL} = require('./models/url');
const {restrictonlytologgedin,restricttoauthorized} = require('./middlewares/auth');
const {handleuserlogin} = require('./controllers/user');
const cookieParser = require('cookie-parser');

const path = require('path');
const PORT = 8000;

app.listen(PORT,(err)=>{
    if(err) console.log(`error : ${err}`);
    else console.log(`server listening to PORT : ${PORT}`);
});


connectmongodb('mongodb://127.0.0.1:27017/urlshortener');

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());

app.get('/login',(req,res)=>{
    res.render('login');
})

app.post('/users/login',handleuserlogin);

app.use(restrictonlytologgedin);

app.use('/users',userrouter);

app.use('/url',restricttoauthorized(['normal']),router);

app.get('/',(req,res)=>{

    res.render('home');
});

app.get('/test',async (req,res)=>{
    try{
        const allurls = await URL.find({});
        res.render('home',{url : allurls});
    }
    catch(err){
        res.json({error : err});
    }
});

// app.post('/login')
app.get('/:shortId',async(req,res)=>{
    try{ 
        const id = req.params.shortId;
        const result = await URL.findOneAndUpdate({shortid : id},
        {$push:{visitHistory : {timestamp : Date.now()}}});
            
        if(!result) return res.status(400).json({error : 'shortid not found'})
        const redirec = result.redirecturl;
        res.status(301).redirect(redirec);
    }
    catch(err){
        console.log(`error : ${err}`);
    }
    
})



