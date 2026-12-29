import { slider1 , slider2 , slider3} from "../../package/slider/slider.js";
const LandingPage = () => {
    return `
        <div id="landing">
            ${slider1()}

            ${slider2()}
            
            ${slider3()}            
            
            <div id="categoryBox">
                <div class="side">
                    <div class="top"><img src="./src/assets/images/products/boy3.png"><span>شلوار</span></div>        
                    <div class="bottom"><img src="./src/assets/images/products/black-hat.jpg"><span>کلاه بیسبال</span></div> 
                </div>
                <div class="middle"><img src="./src/assets/images/products/boy1.png"><span>بلوز</span></div>             
                <div class="side">
                    <div class="top"><img src="./src/assets/images/products/boy2.png"><span>هودی</span></div>  
                    <div class="bottom"><img src="./src/assets/images/products/blue-hat.jpg"><span>کلاه زمستونه</span></div> 
                </div>
            </div>

            <div id="moreProductsBox">
                    <div class="img-box"><img src="./src/assets/images/products/clothes.png"></div>
                <div class="description-box">
                    <h3>استایل خودت رو پیدا کن و با اعتماد به‌نفس بدرخش.</h3>
                    <p>ما جدیدترین مدل‌های زنانه و مردانه رو با ترکیبی از طراحی مد روز، متریال باکیفیت و راحتی بی‌نظیر برات آماده کردیم. با هر لباسی که انتخاب می‌کنی، جلوه‌ای تازه از خودت رو نشون بده چون مد یعنی اینکه خودت باشی، اما با استایل!</p>
                    <button class="btn">مشاهده محصولات</button>
                </div>
            </div>
        </div>
    `;
};
export default LandingPage;