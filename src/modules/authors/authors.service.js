import { DB } from '../../DB/connectionDB.js';

export const createAuthor = async (authorData) => {
    const result = await DB.collection("authors").insertOne(authorData);
    return result;
};
