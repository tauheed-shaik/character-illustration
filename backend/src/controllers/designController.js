const Design=require('../models/Design');

exports.list=async(req,res)=>{
  const items=await Design.find({userId:req.user.id}).sort({createdAt:-1}).limit(200);
  res.json(items);
};

exports.get=async(req,res)=>{
  const item=await Design.findOne({_id:req.params.id,userId:req.user.id});
  if(!item) return res.status(404).json({message:'Not found'});
  res.json(item);
};

exports.create=async(req,res)=>{
  const {title,traits,svg,tags}=req.body||{};
  if(!traits||!svg) return res.status(400).json({message:'Missing fields'});
  const item=await Design.create({userId:req.user.id,title:title||'Untitled',traits,svg,tags:tags||[]});
  res.status(201).json(item);
};

exports.update=async(req,res)=>{
  const {title,tags}=req.body||{};
  const item=await Design.findOneAndUpdate({_id:req.params.id,userId:req.user.id},{...(title!==undefined?{title}:{}),...(tags!==undefined?{tags}:{})},{new:true});
  if(!item) return res.status(404).json({message:'Not found'});
  res.json(item);
};

exports.remove=async(req,res)=>{
  const r=await Design.deleteOne({_id:req.params.id,userId:req.user.id});
  if(!r.deletedCount) return res.status(404).json({message:'Not found'});
  res.status(204).end();
};
