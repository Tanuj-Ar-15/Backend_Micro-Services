import express from 'express';
import validate from '../../middlewares/validate';
import { tokenValidation } from '../../validations';
import auth from '../../middlewares/auth';
import { tokenController } from '../../controllers';

const router = express.Router();

router.post('/create',auth(), validate(tokenValidation.createToken), tokenController.createToken );


export default router;
