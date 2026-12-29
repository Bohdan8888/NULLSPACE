import { getUser, saveUser } from "./storage";
import { createPayment, addPayment } from "./payments.js"
const currentPlanName = document.querySelector(".current-plan-name");
const statusBadge = document.querySelector(".status-badge");
const planBtn = document.querySelector(".plans-list");
const successMessage = document.querySelector("#membership .success-message");

const planPrices = {
  free: 0,
  standard: 15,
  premium: 30
} 

export const getPlan = (user) => {
  return user.membership?.plan ?? "";
};

export const changePlan = (user, newPlan) => {
  const updatedUser = {
    ...user,
    membership: {
      ...user.membership,
      plan: newPlan,
    },
  };

  return updatedUser;
};

export const renderPlan = (user) => {
  const plan = getPlan(user);

  if (plan === "") {
    currentPlanName.textContent = "Inactive";
    statusBadge.textContent = "No active plan";
  } else {
    currentPlanName.textContent = plan;
    statusBadge.textContent = "Active";
  }
};

export const handlePlanClick = (event) => {
  const button = event.target.closest(".plan-btn");
  if (!button) return;
  const data = button.dataset.plan;

  const user = getUser();
  if (!user) return;
  const currentPlan = getPlan(user);
  if (currentPlan === data) return;
  
  let updatedUser = changePlan(user, data);
  const amount = planPrices[data];
  if (amount > 0) {
  const payment =  createPayment(data, amount);
  updatedUser = addPayment(updatedUser, payment)
 }
 
  saveUser(updatedUser);
  renderPlan(updatedUser);
  showSuccessMessage();


};

const time = 3000;
let timeout;
const showSuccessMessage = () => {
  clearTimeout(timeout);
  successMessage.textContent = "Plan updated successfully!";
  timeout = setTimeout(() => {
    successMessage.textContent = "";
  }, time);
};

export const initMembership = () => {
  planBtn.addEventListener("click", handlePlanClick);
};
