const Tour = require('../models/tourModel');
const catchAsync = require('../utils/catchAsync');
const Booking = require('../models/bookingModel');


exports.getOverview = catchAsync(async (req, res) => {
    // Get tour from collection
    const tours = await Tour.find();

    res.status(200).render('overview', {
        title: 'All Tours',
        tours
    });
});

exports.getTour = catchAsync(async (req, res) => {
    const tour = await Tour.findOne({ slug: req.params.slug }).populate({
        path: 'reviews',
        select: 'review rating user'
    });
    res.status(200).render('tour', { 
        title: tour.name,
        tour,
    });
});

exports.getLoginForm = (req, res) => {
    res.status(200).render('login', { 
        title: 'Log in to your account',
    });
};

exports.getAccount = (req, res) => {
    res.status(200).render('account', {
        title: 'Your account',
    });
};

exports.getMyTours = catchAsync(async (req, res, next) => {
    // 1) Find all bookings for the current user
    const bookings = await Booking.find({ user: req.user.id });

    // 2) Find all tours that the user has booked
    const tourIds = bookings.map(el => el.tour);
    const tours = await Tour.find({ _id: { $in: tourIds } });

    res.status(200).render('overview', {
        title: 'My Tours',
        tours
    });
});
 