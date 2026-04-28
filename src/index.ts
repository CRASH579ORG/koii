import express, { type Application } from 'express';

import {
  validate,
  log,
  style,
  getRoutes,
  formatRoutes,
} from './utils';
import { COLORS } from './constants';

const koii = express();

/**
 * method for displaying routes in an express application
 *
 * @param   {express.Application}   parent instance of the parent app
 * @returns {null}                  log details containing app routes
 */
const displayRoutes = (parent: Application) => {
    throw new Error("STUB");
};

koii.on('mount', displayRoutes);

export default koii;
