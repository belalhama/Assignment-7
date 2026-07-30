import bookCollection from "../../DB/models/book.models.js";
import { DB } from "../../DB/connectionDB.js";


export const createExplicitCollection = async (collectionName) => {

    const existing = await DB.listCollections({ name: collectionName }).toArray();
    if (existing.length > 0) {
        console.log(`Collection "${collectionName}" already exists, skipping creation.`);
        return { "ok": 1, "skipped": true };
    }

    const bookValidation = {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        minLength: 1,
                        description: "must be a non-empty string and is required"
                    }
                }
            }
        }
    }




    await DB.createCollection(collectionName, bookValidation);
    console.log(`Collection "${collectionName}" created explicitly with validation.`);
    return { "ok": 1 };
};


export const CreateIndex = async (collectionName) => {
    const indexName = await DB.collection(collectionName).createIndex({ title: 1 });
    return indexName;
};

export const insertBook = async (bookData) => {
    const result = await DB.collection("books").insertOne(bookData);
    return result;
};


export const InsertManyBook = async (bookData) => {
    const result = await DB.collection("books").insertMany(bookData)
    return result;
};
export const updateBookByTitle = async (title, newYear) => {
    const result = await DB.collection("books").updateOne(
        { title: title },
        { $set: { year: newYear } }
    );
    return result;
};
