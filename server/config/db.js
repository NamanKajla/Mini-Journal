import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI , {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        console.log("Mongo DB connected");
    }
    catch(err){
        console.log(err.message);        
        process.exit(1);
    }
}

export default connectDB