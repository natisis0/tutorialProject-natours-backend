import '@babel/polyfill';
import { login, logout  } from './login';
import { updateSettings } from './updateSettings';
import { bookTour } from './stripe';

const logoutBtn = document.querySelector('.nav__el--logout');
if(logoutBtn) {
  logoutBtn.addEventListener('click', logout);
}

const loginForm = document.querySelector('.form--login');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    login(email, password);
  });
}

const updateSettingsBtn = document.querySelector('.form-user-data');
if(updateSettingsBtn) {
  updateSettingsBtn.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('name', document.getElementById('name').value);
    form.append('email', document.getElementById('email').value);
    form.append('photo', document.getElementById('photo').files[0]);
    console.log(form); 
    updateSettings(form, 'data');
  });
}

const updatePasswordBtn = document.querySelector('.form-user-password');
if(updatePasswordBtn) {
  updatePasswordBtn.addEventListener('submit', async (e) => {
    e.preventDefault();
    const passwordCurrent = document.getElementById('password-current').value;
    const password = document.getElementById('password').value;
    const passwordConfirm = document.getElementById('password-confirm').value;
    await updateSettings({passwordCurrent, password, passwordConfirm}, 'password');
    document.getElementById('password-current').value = '';
    document.getElementById('password').value = '';
    document.getElementById('password-confirm').value = '';
  });
}
 
const bookBtn = document.querySelector('#book-tour');
if(bookBtn) {
  bookBtn.addEventListener('click', (e) => {
    e.target.textContent = 'Processing...';
    const { tourId } = e.target.dataset;
    bookTour(tourId);
  });
} 