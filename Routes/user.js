const express = require('express');
const router = express.Router();
const {handleusersignup,handleuserlogin} = require('../controllers/user.js');


router.post('/',handleusersignup);
// router.get('/',handlemainpa)
router.post('/login',handleuserlogin);

module.exports = router;