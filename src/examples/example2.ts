import express, { Router, Request, Response } from 'express';

import koii from '..';

const app = express();

const router = Router();
const PORT = 3000;

// Setting single route
router.all('/user', (req: Request, res: Response) => {
    throw new Error("STUB");
});

app.use(router);
app.use(koii);

app.listen(PORT, () => {
    throw new Error("STUB");
});
