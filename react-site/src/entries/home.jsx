import { mountPage } from "../mount.jsx";
import Home from "../pages/Home.jsx";
import { initSiteEffects } from "../legacy/site-effects.js";
import { initParticles } from "../legacy/particles.js";
import { initInstagram } from "../legacy/instagram.js";

mountPage(Home, [initSiteEffects, initParticles, initInstagram]);
