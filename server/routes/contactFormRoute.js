const { Router } = require('express');

const { publicContactForm }=require("../controllers/contactFormController");

const router = Router();
router.post('/public-contactform', publicContactForm);

module.exports = router;