const {getuser} = require('../service/auth');

function restrictonlytologgedin(req,res,next){
    if(!req.cookies) return res.render('login')
    const uid = req.cookies.uidg;
// other way, if token passed by headers
    // const uid = req.headers.authorization.split(' ')[1];
    if(!uid) return res.redirect('/login');
    const user = getuser(uid);
    if(!user) return res.redirect('/login');
    req.user = user;
    return res.render('home');
    // next();
    // return res.render('home');
}

function restricttoauthorized(roles = []){
    return (req,res,next) => {
        if(!req.user) res.redirect('/login');
        if(!roles.includes(req.user.role)) return res.json({error : 'unauthorized'});
        next();
    } 
}
module.exports = {restrictonlytologgedin,restricttoauthorized};