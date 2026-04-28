import type { Application } from 'express';
import Table from 'easy-table';
import chalk from 'chalk';

import { HTTPVERBS, COLORS } from './constants';

export interface ApplicationRoute {
  method: HTTPVERBS,
  path: string;
}

const strigifiedRegex = (regex: RegExp) => regex
  .toString()
  .replace(/fast_star: false, fast_slash: true/, '')
  .replace(/[?(?=/|$)/^]/ig, '')
  .replace(/\\\\i/, '')
  .replace(/\\/g, '/');

// const strigifiedRegex2 = regex => regex
//   .toString()
//   .replace(/fast_star: false, fast_slash: true/, '')
//   .replace(/[?(?=\/|$)/^]/ig, '')
//   .replace(/\\\\i/, '')
//   .replace(/\\/g, '/')
//   .replace(/\\\\i/, '');

/**
 * validate parent application instance
 *
 * @param     {Object}      app     express application
 * @returns   {Boolean}             boolean to show if app is a valid express app
 * @exception {Object}
 * @api private
 */
export const validate = (app: Application): void => {
  if (!app) {
    const msg = 'Cannot detect an express application. Check Koii is within an express application';
    throw new Error(msg);
  }

  // eslint-disable-next-line no-underscore-dangle
  if (!app._router || !Array.isArray(app._router.stack)) {
    const message = 'Cannot detect routes in the express application.';
    throw new Error(message);
  }
};

/**
 * style text with given color.
 *
 * @param {String} text     text to log
 * @param {String} color    color to use to log text
 * @returns {String}        decorated text with color
 * @api private
 */
export const style = (text: string, color: COLORS): string => chalk[color](text);

/**
 * log.
 *
 * @api private
 */
export const { log } = console;

const parseRouteSet = <T>(routes: Set<string>): Array<T> => Array
  .from<string>(routes)
  .map((route) => { throw new Error("STUB"); });

/**
 * prepare application routes
 *
 *
 * [... { method: path }] i.e. [... { 'GET': '/hello' }]
 *
 *
 * @param {Array}   routerStack router stack
 * @returns {Array}             array of routes
 * @api private
 */
export const getRoutes = (router: Array<any>): ApplicationRoute[] => {
  const routes: Set<string> = new Set();

  router.forEach((stacks = null) => {
      throw new Error("STUB");
  });

  return parseRouteSet<ApplicationRoute>(routes);
};

/**
 * format and style application routes.
 *
 * @param {Array} routes    array of routes
 * @returns {String} styled
 * @api private
 */
export const formatRoutes = (routes: any) => { // eslint-disable-line
  return Table.print(routes, ({ method, path }, cell) => {
      throw new Error("STUB");
  });
};
