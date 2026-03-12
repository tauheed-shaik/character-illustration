const jwt=require('jsonwebtoken');
const signToken=(p,o={})=>jwt.sign(p,process.env.JWT_SECRET,{expiresIn:'7d',...o});
const verifyToken=(t)=>jwt.verify(t,process.env.JWT_SECRET);
module.exports={signToken,verifyToken};
