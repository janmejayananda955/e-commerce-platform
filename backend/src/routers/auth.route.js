import express from 'express'
import authController from '../controller/auth.controller.js';

const authRouter = express.Router();

/**
 * @route POST /auth/register
 * @description register a new user
 * @access public
 */
authRouter.post("/register",authController.registerUserController)

export default authRouter