import express from 'express';
import signup from '../controllers/authController.js';
import validate from '../middlewares/validate.js';
import signupSchema from '../validators/auth.js';

const router=express.Router();

router.post('/signup',validate(signupSchema),signup);

export default router;