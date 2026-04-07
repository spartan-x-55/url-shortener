const {nanoid} = require('nanoid');
const {URL} = require('../models/url');

async function handleGenerateNewShortUrl(req,res){
    const body = req.body;
    if(!body || !body.url) return res.status(400).json({error : 'url required'});
    console.log('reached here');
    const shortId = nanoid(8);
    try{
        const resultt = await URL.create({
            shortid : shortId,
            redirecturl : body.url,
            visitHistory : [],
            createdBy : req.user._id
        });
        const allurls = await URL.find({createdBy : req.user._id});
        res.status(201).render('home',{id : shortId,urls : allurls});
    }
    catch(err){
        res.status(500).json({error : err});
    }
    
}

async function handlegetanalytics(req,res){
    try{
        const result = await URL.findOne({shortid : req.params.shortId, createdBy: req.user._id});
        if(!result) return res.status(400).json({error : 'shortid not found'});
        const visits = result.visitHistory.length;
        res.status(200).json({history : result, clicks : visits});
    }
    catch(err){
        res.status(500).json({error : err});
    }
}

module.exports = {handleGenerateNewShortUrl,handlegetanalytics};