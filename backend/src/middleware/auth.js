const {verifyToken}=require('../utils/jwt');
function requireAuth(req,res,next){const h=req.headers.authorization||'';const t=h.startsWith('Bearer ')?h.slice(7):null;if(!t)return res.status(401).json({message:'Unauthorized'});try{req.user=verifyToken(t);next();}catch(e){return res.status(401).json({message:'Unauthorized'});}}
module.exports={requireAuth};
