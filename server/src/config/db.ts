import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({path: './config.env'});



export async function connectDB() {
    const uri = process.env.ATLAS_URI as string;

    try{
         await mongoose.connect(uri)
        console.log("Mongoose connected to MongoDB")
        
        const database = await mongoose.connection.db;
        if(!database){
            console.log("No database found");
            throw new Error("No database found");
        }
        const collections =  await database.listCollections().toArray();
        collections.forEach((collection => {
            console.log(`${collection.name}`)
        }));
        }catch (e) {
            console.log(`we got an error :(`);
            console.error(e);
        }finally{
            await mongoose.connection.close()
            console.log(`Connection with mongodb closed`);
        }
    }

