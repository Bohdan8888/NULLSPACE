import { getUser } from "./storage.js";
import {
  showDashBoard,
  showRegistration,
  initNavigation,
  showPage
} from "./navigation.js";
import { initRegistration } from "./registration.js";
import { initMembership } from "./membership.js";
import { innitSetings, applyTheme } from "./settings.js"
import {initPaymant} from "./payments.js"
initRegistration();
initNavigation();
initMembership();
innitSetings()
initPaymant()

const currentPage = sessionStorage.getItem( "current-page")
const currentUser = getUser();
if (currentUser) {
  showDashBoard(currentUser.username);
  if (currentPage && currentPage !== "dashboard") {
    showPage(currentPage);
  }
} else {
  showRegistration();
  
}

if (currentUser && currentUser.settings) {
  applyTheme(currentUser.settings.darkMode);
} else {
  applyTheme(false);
}
