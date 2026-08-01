import { Router } from "express";
import * as bookService from "./book.service.js";

const bookRouter = Router();


bookRouter.post("/collection/books", async (req, res) => {
    const result = await bookService.createExplicitCollection("books")

    res.status(200).json({ message: result })
})


bookRouter.post('/collection/books/index', async (req, res) => {
    const result = await bookService.CreateIndex("books");
    res.status(200).json(result);
})


bookRouter.post('/books', async (req, res) => {
    const result = await bookService.insertBook(req.body)

    res.status(201).json(result)
})

bookRouter.post("/books/batch", async (req, res) => {
    const result = await bookService.InsertManyBook(req.body);

    res.status(201).json(result);

})

bookRouter.patch('/books/:title', async (req, res) => {
    const result = await bookService.updateBookByTitle(req.params.title, req.body.year);
    res.status(200).json(result);
})


bookRouter.get('/books/title', async (req, res) => {
    const result = await bookService.findBookbyTitle(req.query.title)

    res.status(200).json(result)
})


bookRouter.get('/books/title/years', async (req, res) => {
    const result = await bookService.findBookbyYearRange(req.query.from, req.query.to);
    res.status(200).json(result)
})



bookRouter.get('/books/genre', async (req, res) => {
    const result = await bookService.findBooksByGenre(req.query.genre);
    res.status(200).json(result);
})

bookRouter.get('/books/skip-limit', async (req, res) => {
    const result = await bookService.getBooksSortedWithSkipLimit();
    res.status(200).json(result);
})

bookRouter.get('/books/year-integer', async (req, res) => {
    const result = await bookService.findBooksByYearInteger();
    res.status(200).json(result);
})

bookRouter.get('/books/exclude-genres', async (req, res) => {
    const result = await bookService.findBooksExcludeGenres();
    res.status(200).json(result);
})

bookRouter.delete('/books/before-year', async (req, res) => {
    const result = await bookService.deleteBooksBeforeYear(req.query.year);
    res.status(200).json(result);
})

bookRouter.get('/books/aggregate1', async (req, res) => {
    const result = await bookService.aggregateBooks1();
    res.status(200).json(result);
})

export default bookRouter
