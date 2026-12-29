import AppHeader from "./src/components/appHeader/appHeader.js";
import AppFooter from "./src/components/appFooter/appFooter.js";
import { sliderEngine } from "./src/package/slider/slider.js"
import LandingPage from "./src/pages/landing/landing.js";
const root = document.getElementById("root");
root.innerHTML = AppHeader() + LandingPage() + AppFooter();
// root.innerHTML = AppFooter();


sliderEngine("slider1");        
sliderEngine("slider2");
sliderEngine("slider3");