import { getUser, saveUser } from "./storage";

const form = document.querySelector(".payment-form");
const currentPayment = document.querySelector(".current-payment");
const statusBadge = document.querySelector("#paymant");
const successMessage = document.querySelector(".success-message-payment");
const historyList = document.querySelector(".history-list");
const historyEmpty  = document.querySelector(".history-empty")
const paymentMethods = {
  card: "Credit card",
  paypal: "PayPal",
  applepay: "Apple pay",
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

export const createPayment = (plan, amount) => {
const shortId = Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");

  const formatted = `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const objPaymant = {
    id: shortId,
    date: formatted,
    plan: plan,
    amount: amount,
    status: "Paid",
  };
  return objPaymant;
};



export const addPayment = (user, payment) => {
return {
  ...user,
paymentHistory: [...(user.paymentHistory || []), payment]
}
};


export const renderPaymentHistory = (user) => {
if (!user.paymentHistory || user.paymentHistory.length === 0) {
  historyEmpty.classList.remove("hidden");
  historyList.innerHTML = "";
  return;
}
historyEmpty.classList.add("hidden");
const createMarcup =  user.paymentHistory.map(({date, id, plan, status,amount})=>{
 return `<li class="history-item" data-id="${id}">
  <span>${date}</span>
  <span>${plan}</span>
  <span>${amount}$</span>
  <span>${status}</span>
</li>`
}).join("")
historyList.innerHTML = createMarcup;

};