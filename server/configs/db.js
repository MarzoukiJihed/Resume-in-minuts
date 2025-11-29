import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected",()=>{
            console.log("Database connected successfully")
        })
        let mongodbURI = process.env.MONGO_URI;

        const projectName = 'resume_app';

        if(!mongodbURI){
            throw new Error("MONGODB_URI envirement variable no set")
        }

        if(mongodbURI.endsWith("/")){
            mongodbURI = mongodbURI.slice(0,-1);}

        await mongoose.connect(`${mongodbURI}/${projectName}`)
    } catch (error) {
        console.error("Error connecting to MongoDB:" , error);
    }
}

export default connectDB