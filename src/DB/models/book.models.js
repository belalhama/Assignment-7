import { DB } from '../connectionDB.js';

const bookModel = DB.collection("books");

export default bookModel;