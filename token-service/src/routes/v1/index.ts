import express from 'express';
// import authRoute from './auth.route';
import healthRoute from './health.route';
import tokenRoute from "./token.route"

const router = express.Router();

const defaultRoutes = [
  {
    path: '/health',
    route: healthRoute,
  },
  {
    path: '/token',
    route: tokenRoute,
  },
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
