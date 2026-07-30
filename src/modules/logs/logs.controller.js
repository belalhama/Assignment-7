import { Router } from 'express';
import * as logsService from './logs.service.js';

const logsRouter = Router();

logsRouter.post('/collection/log', async (req, res) => {
    const result = await logsService.createLogCollection();
    res.status(200).json(result);
});

logsRouter.post('/logs',async(req,res)=>{
    const result = await logsService.insertOneLog(req.body);
    res.status(201).json(result);
})

export default logsRouter;
