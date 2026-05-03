const express = require('express');
const { login } = require('../controllers/auth.controller');
const validate = require('../middlewares/validate.middleware');
const { loginSchema } = require('../validations/auth.validation');

const router = express.Router();

//we will need to pass it first to the validation middleware to ensure that the user sending the needed data 
router.post( '/login', validate(loginSchema),login);

module.exports = router;