import { Router, Request, Response } from 'express';

const router = Router();

router.route('/media')
  .get((req: Request, res: Response) => { throw new Error("STUB"); });

router.route('/assets')
  .get((req: Request, res: Response) => { throw new Error("STUB"); })
  .patch((req: Request, res: Response) => { throw new Error("STUB"); });

export default router;
