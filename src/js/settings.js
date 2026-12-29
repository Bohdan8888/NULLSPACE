import { getUser, saveUser, removeUser } from "./storage";
const form = document.querySelector(".settings-form");
const darkModeInput = document.querySelector('input[name="darkMode"]');
const languageSelect = document.querySelector(".language-select");
const notification = document.querySelector('input[name="notifications"]');
const newsletter = document.querySelector('input[name="newsletter"]');
const rootElement = document.documentElement
const successMessageSettings = document.querySelector(".success-message-settings")
const deleteAccountBtn = document.querySelector(".delete-account-btn")

export const newObjSetings = (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  data.darkMode = Boolean(data.darkMode);
  data.notifications = Boolean(data.notifications);
  data.newsletter = Boolean(data.newsletter);
  const user = getUser();
   if (!user) return;
  const updatedUser = updateSettings(user, data);
  applyTheme(updatedUser.settings.darkMode)
 saveUser(updatedUser)
SuccessMessageSettings()
   
};

export const updateSettings = (user, settings) => {
  const newSettings = {
    ...user,
    settings: {
      ...user.settings,
      ...settings,
    },
  };
  return newSettings;
};

export const innitSetings = () => {
  form.addEventListener("submit", newObjSetings);
};

export const renderSettings = (user) => {
  if (user.settings) {
    darkModeInput.checked = user.settings.darkMode;
    languageSelect.value = user.settings.language;
    notification.checked = user.settings.notifications;
    newsletter.checked = user.settings.newsletter;
  } else {
    darkModeInput.checked = false;
    languageSelect.value = "en";
    notification.checked = true;
    newsletter.checked = false;
  }
};

 export const applyTheme = (darkMode) => { 
if (darkMode) {
    rootElement.dataset.theme = "dark"
} else {
    rootElement.dataset.theme = "light"
}
};

const time = 3000;
let timeout;
const SuccessMessageSettings = () => {
  clearTimeout(timeout);
  successMessageSettings.textContent = "Settings saved successfully!";
  timeout = setTimeout(() => {
    successMessageSettings.textContent = "";
  }, time);
};


const deleteAcc = () =>{
  const isConfirmed = confirm("Are you sure you want to delete your account?");
if (isConfirmed) {
     removeUser()
}else{
  return
}
}; 
deleteAccountBtn.addEventListener("click", deleteAcc)