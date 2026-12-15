// Used only at build time to pre-render the public pages to static HTML.
import React from "react";
import { renderToString } from "react-dom/server";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Testimonials from "./pages/Testimonials.jsx";

const pages = { Home, Services, Testimonials };
export const render = (name) => renderToString(React.createElement(pages[name]));
