import {Router} from "express";
import * as bookService from "./book.service.js";

const bookRouter = Router();


bookRouter.post("/collection/books",async(req,res)=>{
    const result = await bookService.createExplicitCollection("books")

    res.status(200).json({message:result})
})


bookRouter.post('/collection/books/index', async (req, res) => {
    const result = await bookService.CreateIndex("books");
    res.status(200).json(result);
})


bookRouter.post('/books',async(req,res)=>{
   const result = await bookService.insert_One(req.body)

   res.status(201).json(result)
})

bookRouter.post("/books/batch",async(req,res)=>{
    const result = await bookService.InsertManyBook(req.body);

    res.status(201).json(result);

})

bookRouter.patch('/books/:title', async (req, res) => {
    const result = await bookService.updateBookByTitle(req.params.title, req.body.year);
    res.status(200).json(result);
})

export default bookRouter
