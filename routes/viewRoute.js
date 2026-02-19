const express = require('express');
const router = express.Router();
const { getOverview, getTour, getLoginForm, getAccount, getMyTours } = require('../controllers/viewsController');
const authController = require('../controllers/authController');
const bookingController = require('../controllers/bookingController');
// router.get('/', getBase);

router.get('/', bookingController.createBookingCheckout,authController.isLoggedIn,getOverview);

router.get('/tour/:slug', authController.isLoggedIn, getTour);

router.get('/login', authController.isLoggedIn, getLoginForm);

router.get('/me', authController.protect, getAccount);

router.get('/my-tours', authController.protect, getMyTours);

module.exports = router;