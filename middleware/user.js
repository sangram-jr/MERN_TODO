const jwt=require('jsonwebtoken');
const dotenv=require('dotenv');
dotenv.config();

const jwtSecret=process.env.JWT_SECRET;


// verify the token function 
function userAuthMiddleware(req,res,next){
    const token=req.headers.authorization;
    const word=token.split(" ");
    const exactToken=word[1];
    const verifiedToken=jwt.verify(exactToken,jwtSecret);
    
    if(!verifiedToken){
        res.json({msg:"token invalid"});
        console.log("token is invalid");
        
    }
    if(verifiedToken.userId){
        req.userId=verifiedToken.userId; //set (req.userId= id) --> that we fetch from token -->so that we easily get the userId in multiple route
        next();
    }else{
        res.status.json({msg:"userId not set in userAuthMiddleware"});
    }
}



module.exports={
    userAuthMiddleware
}