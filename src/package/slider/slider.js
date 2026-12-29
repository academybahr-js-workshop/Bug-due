import { leftArrow , rightArrow , leftArrow2 , rightArrow2 , leftArrow3 , rightArrow3 } from "../../components/icon-comp/icon-comp.js"
const sliderProducts = [
	{
		image:"./src/assets/images/products/black-top.jpg",
		title:"تاپ بیسیک کالرز منگو",
		price:"435,000"
	},
	{
		image:"./src/assets/images/products/green-top.jpg",
		title:" تاپ بیسیک ویکند اچ اند ام ",
		price:"299,000"
	},
	{
		image:"./src/assets/images/products/white-tshirt.jpg",
		title:" تیشرت کراپ زارا ",
		price:"495,000 "
	},
	{
		image:"./src/assets/images/products/black-hat.jpg",
		title:" کلاه کپ ان وای ",
		price:"435,000 "
	},
	{
		image:"./src/assets/images/products/striped-crop.jpg",
		title:" کراپ تاپ ویلر زارا ",
		price:"435,000 "
	},
	{
		image:"./src/assets/images/products/red-top.jpg",
		title:" تاپ بافت نیم تنه شاینی کالایپی ",
		price:"435,000 "
	},
	{
		image:"./src/assets/images/products/white-jacket.jpg",
		title:" کاپشن پافر گلوریا ",
		price:"435,000 "
	},
	{
		image:"./src/assets/images/products/gray-crop.jpg",
		title:" سویشرت پایین گت پریتی لیتل تینگز ",
		price:"435,000 "
	}	
];



export const slider1 = () => {
return `
    <div id="slider1">               
        <div id="gallery1">	

            <div class="items">  
				<img src="./src/assets/images/slider/slider1.jpg">			
            </div>
            <div class="items">  
				<img src="./src/assets/images/slider/slider1.jpg">			
            </div>
            <div class="items">  
				<img src="./src/assets/images/slider/slider1.jpg">			
            </div>
            <div class="items">  
				<img src="./src/assets/images/slider/slider1.jpg">			
            </div>    

        </div>
		<div class="slider-options">
			<div class="btn-holder">
				<button id="left">${leftArrow()}</button>	
				<button id="right">${rightArrow()}</button>								
			</div>
			<ul id="sliderBtns">
				<li class="selected"><span></span></li>
				<li><span></span></li>	
				<li><span></span></li>
				<li><span></span></li>					
			</ul>
		</div>



    </div>
    `;
};

export const slider2 = () => {
return`
<div class="slider-holder">
    <div class="slider-title">
        <div class="title">پرفروش ترین ها</div>
        <div class="line"></div>
        <button class="more">${rightArrow()}مشاهده بیشتر</button>
    </div>
    <div id="slider2">               
        <div id="gallery2">	
			${sliderProducts.map(product => {
			return`
            <div class="items">  
				<img src="${product.image}">
                <h4>${product.title}</h4>
                <p>${product.price} تومان</p>			
			</div>
			`	
			}).join("")}



		</div>
    </div>
	<div class="btn-holder">
		<button id="left2">${leftArrow2()}</button>	
		<button id="right2">${rightArrow2()}</button>	
	
	</div>
</div>


    `;
};

export const slider3 = () => {
return`
<div class="slider-holder">
    <div class="slider-title">
        <div class="title">جدیدترین ها</div>
        <div class="line"></div>
        <button class="more">${rightArrow()}مشاهده بیشتر</button>
    </div>
    <div id="slider3">               
        <div id="gallery3">	
			${sliderProducts.map(product => {
			return`
            <div class="items">  
				<img src="${product.image}">
                <h4>${product.title}</h4>
                <p>${product.price} تومان</p>			
			</div>
			`	
			}).join("")}



		</div>
    </div>
	<div class="btn-holder">
		<button id="left3">${leftArrow2()}</button>	
		<button id="right3">${rightArrow2()}</button>	
	
	</div>
</div>
`;
};


// Slider engine

const sliderIndexes = new WeakMap();

export const sliderEngine = (sliderId) => {

    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const gallery = slider.querySelector('[id^="gallery"]');
    if (!gallery) return;

    const isMainSlider = sliderId === "slider1";

    const holder = isMainSlider
        ? slider
        : slider.closest(".slider-holder");

    if (!holder) return;

    const items = gallery.querySelectorAll(".items");
    if (!items.length) return;

    sliderIndexes.set(gallery, 0);

    const updateSlider = () => {

        const itemWidth = items[0].getBoundingClientRect().width;

        const gap = isMainSlider
            ? 0
            : parseFloat(getComputedStyle(gallery).columnGap) || 0;

        const step = itemWidth + gap;

        const visibleItems = Math.round(
            (slider.clientWidth + gap) / step
        );

        const maxIndex = Math.max(
            0,
            items.length - visibleItems
        );

        let index = sliderIndexes.get(gallery);

        index = Math.min(index, maxIndex);

        const pos = index * step;

        gallery.style.transform = `translateX(${pos}px)`;

        if (isMainSlider) {

            const dots = holder.querySelectorAll("#sliderBtns li");

            dots.forEach((dot, i) => {
                dot.classList.toggle("selected", i === index);
            });

        }
    };

    holder.addEventListener("click", (event) => {

        // Pagination dots
        const dot = event.target.closest("#sliderBtns li");

        if (dot && isMainSlider) {

            const dots = [...holder.querySelectorAll("#sliderBtns li")];

            const index = dots.indexOf(dot);

            if (index === -1) return;

            sliderIndexes.set(gallery, index);

            updateSlider();

            return;
        }

        // Navigation buttons
        const button = event.target.closest(
            ".btn-holder button, #left, #right"
        );

        if (!button || !holder.contains(button)) return;

        let index = sliderIndexes.get(gallery);

        const itemWidth = items[0].getBoundingClientRect().width;

        const gap = isMainSlider
            ? 0
            : parseFloat(getComputedStyle(gallery).columnGap) || 0;

        const step = itemWidth + gap;

        const visibleItems = Math.round(
            (slider.clientWidth + gap) / step
        );

        const maxIndex = Math.max(
            0,
            items.length - visibleItems
        );

        if (button.id.startsWith("right")) {

            index++;

            if (index > maxIndex) {
                index = 0;
            }

        } else if (button.id.startsWith("left")) {

            index--;

            if (index < 0) {
                index = maxIndex;
            }

        } else {
            return;
        }

        sliderIndexes.set(gallery, index);

        updateSlider();

    });

    // Recalculate position when window resizes
    window.addEventListener("resize", updateSlider);

};

