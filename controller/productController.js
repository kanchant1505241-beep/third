import Product from "../models/product";

export const CreateProduct = async(req, res)=>{
    try {
        const{name, price, brand, color} = req.body
        const productExist = await Product.create({
            name:name,
            price:price,
            brand:brand,
            color:color

        })
        res.json({
            message:"product created",
            data:productExist
        })


        
    } catch (error) {
        console.log("error",error.message);
        res.status(400).json({
            message:"failed to create",
            erros: error.message
        })
        
    }


}