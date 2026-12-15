import { mountPage } from "../mount.jsx";
import Testimonials from "../pages/Testimonials.jsx";
import { initInstagram } from "../legacy/instagram.js";

mountPage(Testimonials, [initInstagram]);
