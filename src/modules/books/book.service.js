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

export const findBookbyTitle = async (title) => {
    const result = await DB.collection("books").find({ title: title }).toArray()
    return result
};

export const findBookbyYearRange = async (from, to) => {
    const result = await DB.collection("books").find({ year: { $gte: Number(from), $lte: Number(to) } }).toArray();
    return result;
}

export const findBooksByGenre = async (genre) => {
    const result = await DB.collection("books").find({ genres: genre }).toArray();
    return result;
};

export const getBooksSortedWithSkipLimit = async () => {
    const result = await DB.collection("books")
        .find({})
        .sort({ year: -1 })
        .skip(2)
        .limit(3)
        .toArray();
    return result;
};

export const findBooksByYearInteger = async () => {
    const result = await DB.collection("books")
        .find({ year: { $type: ["int", "long"] } })
        .toArray();
    return result;
};

export const findBooksExcludeGenres = async () => {
    const result = await DB.collection("books")
        .find({ genres: { $nin: ["Science Fiction", "Dystopian"] } })
        .toArray();
    return result;
};

export const deleteBooksBeforeYear = async (year) => {
    const result = await DB.collection("books")
        .deleteMany({ year: { $lt: Number(year) } });
    return result;
};

export const aggregateBooks1 = async () => {
    const result = await DB.collection("books").aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $sort: { year: -1 } }
    ]).toArray();
    return result;
};
