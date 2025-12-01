import mongoose from "mongoose";


const Product = mongoose.model('Product',new mongoose.Schema({
    name:{type:String, required:true},
    brand:{type:String, required:true},
    price:{type:Number, required:true},
    color:{type:String, required:true}
}))

export default Product;