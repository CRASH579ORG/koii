import { Router, Request, Response } from 'express';

const router = Router();

router.route('/stuff')
  .get((req: Request, res: Response) => { throw new Error("STUB"); });

export default router;
