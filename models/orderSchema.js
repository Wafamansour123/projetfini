const mongoose=require ("mongoose")
const orderSchema= mongoose.Schema({

products: Array,
createat: {type:Date, dafault:new Date ()},
owner :{type:mongoose.Schema.Types.ObjectId,
    ref:"user"

}

})
const Order= mongoose.model("Order",orderSchema)
module.exports= Order