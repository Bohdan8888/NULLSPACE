import { renderPlan } from "./membership";
import { renderProfile } from "./profile";
import { getUser } from "./storage";
import { renderSettings } from "./settings"
import {paymentText} from "./payments.js"
import { renderPaymentHistory } from "./payments.js"
const registration = document.querySelector(".registration");
const dashboard = document.querySelector(".dashboard");
const userName = document.querySelector(".user-name");
const menu = document.querySelector(".menu");
const accountPages = document.querySelectorAll(".account-page");
const backBtns = document.querySelectorAll(".back-btn");


////////////////////////////FUNCTION SHOW DASHBOARD////////////////////////////
 const SESSION_STORAGE = "current-page"
export  const showDashBoard = (username) => {
  registration.classList.add("hidden");
  dashboard.classList.remove("hidden");
  userName.textContent = username;
};
export const showRegistration = () => {
    dashboard.classList.add("hidden");
  registration.classList.remove("hidden");
  userName.textContent = "";
};

const handleMenuClick = (event) => {
const eventClick = event.target.closest("button")
if (!eventClick) return
const dataPage = eventClick.dataset.page

showPage(dataPage)
}; 
 export const initNavigation = () => {
menu.addEventListener("click", handleMenuClick)
backBtns.forEach((btn)=>{
  btn.addEventListener("click", handleBackClick)
})
 };

 export const showPage = (pageId) => {
  const findId = document.getElementById(pageId)
  
  if (findId) {
    dashboard.classList.add("hidden");
    findId.classList.remove("hidden")
    sessionStorage.setItem(SESSION_STORAGE, pageId)
  }
  if (pageId === "profile") {
    const currentUser = getUser()
    if (currentUser) {
      renderProfile(currentUser)
     
    }
  }
 if (pageId === "membership") {
  const user = getUser();

  if (user) {
    renderPlan(user);
   
  }
}
if(pageId === "settings"){
  const user = getUser()
if (user) {
   renderSettings(user)
}
}
if(pageId === "payments"){
  const user = getUser()
if (user) {
   paymentText(user)
   renderPaymentHistory(user)
}
}
 };
export const handleBackClick = () => {
  accountPages.forEach((page)=>{
    page.classList.add("hidden")
  })
  dashboard.classList.remove("hidden")
  sessionStorage.setItem(SESSION_STORAGE, "dashboard");
};

export const removeSessionStorage = () => {
  sessionStorage.removeItem(SESSION_STORAGE)
}