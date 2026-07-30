import {MongoClient} from "mongodb";
const url = 'mongodb://localhost:27017'

const client = new MongoClient(url);
export const DB = client.db("mongoApp");

export const connectionDB = async()=>{
    try {
        await client.connect();
        console.log("The database is connected successfully")
    } catch (error) {
        console.log("The database is not connected")
    }
}