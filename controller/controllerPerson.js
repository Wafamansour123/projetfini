const Person = require("../models/personSchema")
const bcrypt = require ("bcrypt")
const jwt = require ("jsonwebtoken")
const Product = require("../models/productSchema")
const Order = require("../models/orderSchema")
const register=async(req,res)=>{
    try{ const{name,email,password }=req.body
    const newUser= await Person.findOne({email})
    if(newUser) return res.status(400).json({msg:"user already exist , try to login "})
        else {
             const hashpwd= await bcrypt.hash(password,10)
             const createUser= await Person.create({name,email,password:hashpwd})
             const token=jwt.sign({id:createUser._id}, process.env.JWT_SECRET_KEY , {expiresIn:'7d'})
            res.status(200).json({msg:"user created", token:token , person: createUser})

            }   
    }
 catch(error){
res.status(500).json({msg:"something wont wrong / register ",   error: error.message})

 }

}

const login=async(req,res)=>{
    try{
   const {email,password}=req.body
   const userExist=await Person.findOne({email})   
    if(!userExist) return res.status(400).json({msg:"user does not exist , try to register "})  
        else { 
       const checkPwd = await bcrypt.compare(password,userExist.password)
       if (!checkPwd) res.status(404).json({msg:"password does not match pls try again "})
    const token=jwt.sign({id:userExist._id}, process.env.JWT_SECRET_KEY , {expiresIn:'7d'})
    res.status(200).json({msg:"login succes", token:token , person: userExist})
    
        }
    }
 catch(err){
res.status(500).json({msg:"something wont wrong / login ",error:err.message  })
 }

}
//user data
const getUserData=async(req,res)=>{
try{
const user = await Person.findOne({_id:req.userid})
 if (!user) res.status(400).json({msg:"user does not exist " })
    res.status(200).json({msg:"user info success", user:user})

}
catch(err){
res.status(500).json({msg:"something wont wrong / getuserdata ", error:err.message })
 }
}

// get product 
const getProducts=async(req,res)=>{
try{
const products = await Product.find()
    res.status(201).json({msg:"get all products", products:products })

}
catch(err){
res.status(500).json({msg:"something wont wrong / getuserproduct", error:err.message })
 }
}

// create orders 

const createOrder=async(req,res)=>{
try{
const{userid,productList} = req.body
const newOrder=await Order.create({products:productList,owner:userid})
    res.status(201).json({msg:"get all products", newOrder})

}
catch(err){
res.status(500).json({msg:"something wont wrong / createorder", error:err.message })
 }
}
//getuserOrder 
const getUserOrders =async(req,res)=>{
try{
const{userid} = req.body
const userOrder= await Order.find({owner:userid}) 
  res.status(201).json({msg:"get user orders", userOrder })

}
catch(err){
res.status(500).json({msg:"something wont wrong / getuserorder", error:err.message })
 }
}



module.exports ={register, login, getUserData ,getProducts,  createOrder,getUserOrders}