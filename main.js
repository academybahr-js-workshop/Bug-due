import AppHeader from "./src/components/appHeader/appHeader.js";
import AppFooter from "./src/components/appFooter/appFooter.js";
import { sliderEngine } from "./src/package/slider/slider.js";
import { useNavigation } from "./src/package/router/router.js";
import { initTheme, toggleTheme } from "./src/package/theme/theme.js";
import LandingPage from "./src/pages/landing/landing.js";
import LoginPage, { initLogin } from "./src/pages/auth/login/login.js";
import RegisterPage, { initRegister } from "./src/pages/auth/register/register.js";
import ProductListPage, { initProductList } from "./src/pages/productList/productList.js";
import ProductDetailPage, { initProductDetail } from "./src/pages/productDetail/productDetail.js";

const root = document.getElementById("root");
const navigate = useNavigation();

const initHeader = (page) => {
    const authBtn = document.getElementById("authBtn");
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    if (loggedIn) authBtn.textContent = "خروج";
    authBtn.addEventListener("click", () => {
        if (!loggedIn) return navigate("/login");
        localStorage.removeItem("loggedIn");
        render();
    });

    document.querySelector("#appHeader .logo").addEventListener("click", () => navigate("/"));

    document.querySelector("#appHeader .header-btns .btns").addEventListener("click", toggleTheme);

    const items = document.querySelectorAll("#header-nav .btn");
    items.forEach((item, i) => {
        item.classList.toggle("selected-btn", page === "" ? i === 0 : false);
        item.addEventListener("click", () => navigate(i === 0 ? "/" : "/products"));
    });
};

const showPage = (page, html, init) => {
    root.innerHTML = AppHeader() + html + AppFooter();
    initHeader(page);
    init?.();
};

const initLanding = () => {
    ["slider1", "slider2", "slider3"].forEach(sliderEngine);
    document.querySelectorAll("#landing .more, #moreProductsBox .btn").forEach(button =>
        button.addEventListener("click", () => navigate("/products")));
};

function render() {
    const [, page = "", id] = window.location.hash.slice(1).split("/");

    if (page === "login") {
        root.innerHTML = LoginPage();
        initLogin();
    } else if (page === "register") {
        root.innerHTML = RegisterPage();
        initRegister();
    } else if (page === "products") {
        showPage(page, ProductListPage(), initProductList);
    } else if (page === "product") {
        showPage(page, ProductDetailPage(id), initProductDetail);
    } else {
        showPage("", LandingPage(), initLanding);
    }
    window.scrollTo(0, 0);
}

initTheme();
window.addEventListener("hashchange", render);
render();
