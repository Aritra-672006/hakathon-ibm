const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = async (req,res)=>{
  try{
    const {name,email,password,role} = req.body; // ← include role

    // optional: validate role
    const validRoles = ["admin","staff","student","teacher"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({message:"Invalid role"});
    }

    const existing = await User.findOne({email});
    if(existing){
      return res.status(400).json({message:"Email already registered"});
    }

    const hash = await bcrypt.hash(password,10);

    const user = await User.create({
      name,
      email,
      password:hash,
      role // ← assign role here
    });

    res.json({message:"User registered"});
  }catch(err){
    res.status(500).json({message:err.message});
  }
}


exports.login = async (req,res)=>{
  const {email,password}=req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(400).json({message:"User not found"});
  const match = await bcrypt.compare(password,user.password);
  if(!match) return res.status(400).json({message:"Wrong password"});
  const token = jwt.sign({id:user._id,role:user.role},"SECRET",{expiresIn:"1d"});
  res.json({token});
}