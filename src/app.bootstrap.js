import express from "express"
import bookRouter from "./modules/books/book.controller.js";
import authorRouter from "./modules/authors/author.controller.js";
import logsRouter from "./modules/logs/logs.controller.js";
import { connectionDB } from "./DB/connectionDB.js";
import { createExplicitCollection } from "./modules/books/book.service.js";



const app = express();
const port = 3000;


const bootstrap = async () => {
    app.use(express.json());

    await connectionDB();

    await createExplicitCollection("books");

    app.get('/', (req, res, next) => { res.status(200).json({ message: 'Hello World...' }); })

    app.use(bookRouter);
    app.use(authorRouter);
    app.use(logsRouter);

    app.use("{/*demo}", (req, res) => { res.status(404).json({ message: 'Not Found...!' }) })

    app.listen(port, () => { console.log(`The server is listening on port ${port}.....`); })

}


export default bootstrap;

