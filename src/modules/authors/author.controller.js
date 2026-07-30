import { Router } from 'express';
import * as authorService from './authors.Service.js';

const authorRouter = Router();

authorRouter.post('/collection/authors', async (req, res) => {
    const result = await authorService.createAuthor(req.body);
    res.status(201).json(result);
});

export default authorRouter;