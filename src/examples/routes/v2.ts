import { Router, Request, Response } from 'express';

const router = Router();

router.route('/users/:id')
  .put((req: Request, res: Response) => { throw new Error("STUB"); })
  .get((req: Request, res: Response) => { throw new Error("STUB"); });

export default router;
