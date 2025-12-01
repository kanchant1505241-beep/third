import mongoose from "mongoose";

const connectDb = async()=>{

    try {
        await mongoose.connect("mongodb+srv://kanchant1505241_db_user:kanchan57@cluster0.kut7mra.mongodb.net/?appName=Cluster0")
        console.log("Database connected successfully");

    } catch (error) {
        console.log("databse connection failed", error);
    }

}



export default connectDb