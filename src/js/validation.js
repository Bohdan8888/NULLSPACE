// Registration error messages

const usernameError = document.querySelector(".username-error");
const emailError = document.querySelector(".email-error");
const passwordError = document.querySelector(".password-error");
const confirmError = document.querySelector(".confirm-error");
const paymentError = document.querySelector(".payment-error");
const agreementError = document.querySelector(".agreement-error");

// Registration inputs

const styleErrorUser = document.querySelector("#username");
const styleErrorEmail = document.querySelector("#email");
const styleErrorpassword = document.querySelector("#password");
const styleErrorConfirmPassword = document.querySelector("#confirm-password");
const styleErrorPayment = document.querySelector(
  ".registration-form .payment-options"
);
const styleErrorAgrement = document.querySelector(".agreement-label");

// Profile error messages

const profileUsernameError = document.querySelector(".profile-username-error");
const profileEmailError = document.querySelector(".profile-email-error");
const profilePhoneError = document.querySelector(".profile-phone-error");
const profileCityError = document.querySelector(".profile-city-error");

// Profile inputs

const profileUsernameId = document.querySelector("#profile-username");
const profileEmailId = document.querySelector("#profile-email");
const profilePhoneId = document.querySelector("#profile-phone");
const profileCityId = document.querySelector("#profile-city");

// Error messages

export const messages = {
  username: "Username must be at least 3 characters long!",
  email: "Please enter a valid email address!",
  password: "Password must be at least 8 characters long!",
  confirmPassword: "Passwords do not match!",
  payment: "Please select a payment method!",
  agreement: "Please accept the terms and conditions!",
  phone: "Please enter a valid phone number in the format +380XXXXXXXXX.",
  city: "City must be at least 2 characters long!",
 
};

// Individual validators

const validateUsername = (username) => {
  return username.trim().length >= 3;
};

const validEmail = (email) => {
  const splitEmail = email.split("@");

  if (
    splitEmail.length !== 2 ||
    splitEmail[0] === "" ||
    splitEmail[1] === ""
  ) {
    return false;
  }

  const splitPoint = splitEmail[1].split(".");

  if (splitPoint.length < 2 || splitPoint.includes("")) {
    return false;
  }

  if (/\s/.test(email)) return false;

  return true;
};

const validatePassword = (password) => {
  return password.length >= 8;
};

const validateConfirmPassword = (password, confirmPassword) => {
  return confirmPassword !== "" && password === confirmPassword;
};

const validatePhone = (phone) => {
  if (phone.trim() === "") return true;

  return /^\+380\d{9}$/.test(phone.trim());
};

const validateCity = (city) => {
  return city.trim() === "" || city.trim().length >= 2;
};

// Render field error

export const renderFieldError = (input, errorElement, message) => {
  errorElement.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
};

// Registration validation

export const validUsersError = (data) => {
  const isUsernameValid = validateUsername(data.username);
  const isEmailValid = validEmail(data.email);
  const isPasswordValid = validatePassword(data.password);

  const isConfirmValid = validateConfirmPassword(
    data.password,
    data.confirmPassword
  );

  const isPaymentValid = Boolean(data.payment);
  const isAgreementValid = data.agreement === true;

  renderFieldError(
    styleErrorUser,
    usernameError,
    isUsernameValid ? "" : messages.username
  );

  renderFieldError(
    styleErrorEmail,
    emailError,
    isEmailValid ? "" : messages.email
  );

  renderFieldError(
    styleErrorpassword,
    passwordError,
    isPasswordValid ? "" : messages.password
  );

  renderFieldError(
    styleErrorConfirmPassword,
    confirmError,
    isConfirmValid ? "" : messages.confirmPassword
  );

  renderFieldError(
    styleErrorPayment,
    paymentError,
    isPaymentValid ? "" : messages.payment
  );

  renderFieldError(
    styleErrorAgrement,
    agreementError,
    isAgreementValid ? "" : messages.agreement
  );

  return (
    isUsernameValid &&
    isEmailValid &&
    isPasswordValid &&
    isConfirmValid &&
    isPaymentValid &&
    isAgreementValid
  );
};

// Profile validation

export const validateProfile = (data) => {
  const isUsernameValid = validateUsername(data.username);
  const isEmailValid = validEmail(data.email);
  const isPhoneValid = validatePhone(data.phone);
  const isCityValid = validateCity(data.city);

  renderFieldError(
    profileUsernameId,
    profileUsernameError,
    isUsernameValid ? "" : messages.username
  );

  renderFieldError(
    profileEmailId,
    profileEmailError,
    isEmailValid ? "" : messages.email
  );

  renderFieldError(
    profilePhoneId,
    profilePhoneError,
    isPhoneValid ? "" : messages.phone
  );

  renderFieldError(
    profileCityId,
    profileCityError,
    isCityValid ? "" : messages.city
  );

  return (
    isUsernameValid &&
    isEmailValid &&
    isPhoneValid &&
    isCityValid
  );
};