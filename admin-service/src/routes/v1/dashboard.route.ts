import { userController } from '../../controllers';
import auth from '../../middlewares/auth';
import validate from '../../middlewares/validate';
import { userValidation } from '../../validations';
import express from 'express';

const router = express.Router();

// Dashboard route to get user statistics
router
    .route('/stats')
    // .get(auth('getDashboardStats'), userController.getDashboardStats);

export default router;
