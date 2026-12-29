// import {html} from "../../../index.html"
import {useNavigation} from "../../package/router/router.js";
const AppHeader = () => {

    return`
        <header id="appHeader">
            <div class="header-top">
                <div class="logo">
                    <img class="icon" src="src/assets/icons/tshirt.png">                
                    <h2>لوگو</h2>
                </div>
                <div class="search">
                    <input id="searchBox" placeholder="نام لباس، برند و...">
                    <button id="searchBtn">
                        <img class="icon" src="src/assets/icons/search.png">
                    </button>                
                </div>
                <div class="auth">
                    <button id="authBtn">ورود / ثبت نام</button>
                </div>                
            </div>
            <div class="header-bottom">
                <ul id="header-nav">
                    <li class="btn selected-btn" >صفحه اصلی</li>
                    <li class="btn" >زنانه</li>
                    <li class="btn" >مردانه</li>
                    <li class="btn" >جدیدترین ها</li>
                    <li class="btn" >فروش ویژه</li>            
                </ul>
                <div class="header-btns">
                    <button class="btns"><img class="icon" src="src/assets/icons/dark-mode.png"></button>
                    <button class="btns"><img class="icon" src="src/assets/icons/market.png"></button>            
                </div>
            </div>
        </header>
    `;

};
export default AppHeader


                // <ul id="header-nav">
                //     <li class="btn selected-btn" onclick=""${() => navigation('/')}>صفحه اصلی</li>
                //     <li class="btn" onclick=""${() => navigation('/women')}>زنانه</li>
                //     <li class="btn" onclick=""${() => navigation('/men')}>مردانه</li>
                //     <li class="btn" onclick=""${() => navigation('/newest')}>جدیدترین ها</li>
                //     <li class="btn" onclick=""${() => navigation('/sale')}>فروش ویژه</li>            
                // </ul>