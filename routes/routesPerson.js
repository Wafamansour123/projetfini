const router =require("express").Router()
const {register,login,getUserData,getProducts,createOrder,getUserOrders}= require("../controller/controllerPerson")
const { authmiddleware } = require("../middleware/authmiddleware")

router.post("/register", register)
router.post("/login", login)
router.get("/getuserData",authmiddleware,getUserData)
router.get("/getproducts", getProducts)
router.post("/createorder",createOrder)
router.get("/getuserorders",getUserOrders)
module.exports= router