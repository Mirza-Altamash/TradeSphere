const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const validateRequest = require('../../middleware/validateRequest');
const { signupSchema, loginSchema } = require('./auth.validation');

const requireAuth = require('../../middleware/requireAuth');

router.post('/signup', validateRequest(signupSchema), authController.signup);
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refresh);

// Protected routes
router.get('/me', requireAuth, authController.getProfile);

module.exports = router;
