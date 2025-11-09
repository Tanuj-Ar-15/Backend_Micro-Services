import express from 'express';
import validate from '../../middlewares/validate';
import { userValidation } from '../../validations';
import auth from '../../middlewares/auth';
import { userController } from '../../controllers';

const router = express.Router();

// set up user routes
router.get('/', auth(), validate(userValidation.getUsers), userController.getProfile);
router.patch('/:userId', auth(), validate(userValidation.updateUser), userController.updateProfile);
router.delete('/:userId', auth(), validate(userValidation.deleteUser), userController.deleteProfile);

export default router;
