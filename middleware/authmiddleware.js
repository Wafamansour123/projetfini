const jwt = require("jsonwebtoken")


module.exports.authmiddleware = async (req,res,next )=>{
try{ 
    const token = req.headers.token
    if(!token)
        res.status(401).json({msg:"not authorized"})

    else{
    const verfyToken = jwt.verify(token, process.env.JWT_SECRET_KEY)
    req.userid=verfyToken.id
    next()
    }

}
catch(err){
res.status(500).json({msg:"something wont wrong / authmiddleware ", error:err.message })
 }
}
