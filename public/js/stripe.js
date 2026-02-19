/* eslint-disable */
import axios from 'axios';
import { showAlert } from './alert';

const stripe = Stripe(
  'pk_test_51T23kUHQa0Y5P8qp0S9Cbsrljx7rKpme71jIPwEUcoOgIWHmtEQ4AbpESdUXYSBhLmhnytdBFiZuKxOWhMslFxxO00QvGrI9FC',
);

export const bookTour = async (tourId) => {
  try {
    // 1) Get checkout session from API
    const session = await axios(`/api/v1/bookings/checkout-session/${tourId}`);
    // 2) Create checkout form + charge credit card
    await stripe.redirectToCheckout({
      sessionId: session.data.session.id,
      
    });
  } catch (err) {
    console.log(err);
    showAlert('error', err);
  }
};
