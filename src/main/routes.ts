import express from 'express';
import FactoryRoute from './api/factory/Api';
import {authenticate} from './middleware/Authentication';

const protectedRoute = express.Router();
const unprotectedRoute = express.Router();

// Unprotected Route
unprotectedRoute.use(FactoryRoute);

// Protected Route
protectedRoute.use(authenticate);
// protectedRoute.use(FactoryRoute);

// Do not change the sequence
// in order to make unprotected route keep unprotected
export default [unprotectedRoute, protectedRoute];
