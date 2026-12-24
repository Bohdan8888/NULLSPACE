import { getUser } from "./storage.js";
import { showDashBoard, showRegistration, initNavigation } from "./navigation.js";
import { initRegistration } from "./registration.js";
import { renderProfile } from "./profile.js"
import {getPlan, changePlan, renderPlan, handlePlanClick} from "./membership.js" 
initRegistration();
initNavigation()
const currentUser = getUser();

if (currentUser) {
  showDashBoard(currentUser.username);
} else {
  showRegistration();
}

