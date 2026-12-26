import { getUser, saveUser } from "./storage";

const form = document.querySelector(".payment-form");
const currentPayment = document.querySelector(".current-payment");
const statusBadge = document.querySelector("#paymant");
const successMessage = document.querySelector(".success-message-payment");
const paymentMethods = {
  card: "Credit card",
  paypal: "PayPal",
  cash: "Cash",
};

const paymentForm = (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  paymentText(data);
  const user = getUser();
  if (!user) return;
  const updatedUser = updatePayment(user, data);
  saveUser(updatedUser);
  SuccessMessageSettings();
};
export const initPaymant = () => {
  form.addEventListener("submit", paymentForm);
};

export const paymentText = (obj) => {
  const paymentMethod = paymentMethods[obj.payment];
  if (paymentMethod) {
    currentPayment.textContent = paymentMethod;
    statusBadge.textContent = "Selected";
  } else {
    currentPayment.textContent = "";
    statusBadge.textContent = "Noselected";
  }
  const radio = form.querySelector(`input[value="${obj.payment}"]`);

  if (radio) {
    radio.checked = true;
  }
};
export const updatePayment = (user, payment) => {
  const newPayment = {
    ...user,
    ...payment,
  };
  return newPayment;
};
const time = 3000;
let timeout;
const SuccessMessageSettings = () => {
  clearTimeout(timeout);
  successMessage.textContent = "Settings saved successfully!";
  timeout = setTimeout(() => {
    successMessage.textContent = "";
  }, time);
};
