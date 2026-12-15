import { mountPage } from "../mount.jsx";
import Services from "../pages/Services.jsx";
import { initSiteEffects } from "../legacy/site-effects.js";
import { initServicesModal } from "../legacy/services-modal.js";

mountPage(Services, [initSiteEffects, initServicesModal]);
