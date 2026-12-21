import { getUser, saveUser } from "./storage";
import { validateProfile } from "./validation.js";
const profileAvatar = document.querySelector(".profile-avatar");
const profileName = document.querySelector(".profile-name");
const profileEmail = document.querySelector(".profile-email");
const profileUsernameId = document.querySelector("#profile-username");
const profileEmailId = document.querySelector("#profile-email");
const formProfile = document.querySelector(".profile-form");
const profilePhoneId = document.querySelector("#profile-phone");
const profileCityId = document.querySelector("#profile-city");
const successMessageUser = document.querySelector(".success-message");


export const renderProfile = (user) => {
  profileName.textContent = user.username;
  profileEmail.textContent = user.email;
  profileAvatar.textContent = user.username.slice(0, 1);
  profileUsernameId.value = user.username;
  profileEmailId.value = user.email;
  profilePhoneId.value = user.phone ?? "";
  profileCityId.value = user.city ?? "";
};

const formProfileForm = (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(formProfile));

  data.username = data.username.trim();
  data.email = data.email.toLowerCase().trim();
  data.phone = data.phone.trim();
  data.city = data.city.trim();
 
   
      
  const isValid = validateProfile(data);

  if (!isValid) return;

  const currentUser = getUser();

  if (!currentUser) return;

  const updatedUser = {
    ...currentUser,
    ...data,
  };

  saveUser(updatedUser);
  renderProfile(updatedUser);
  successMessage()
};

formProfile.addEventListener("submit", formProfileForm);

const time = 3000;
let timeout;
const successMessage = () => {
 clearTimeout(timeout);   
successMessageUser.textContent = "Profile updated successfully!"
 timeout = setTimeout(()=>{
successMessageUser.textContent = ""
},time)
}
