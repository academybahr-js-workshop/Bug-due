import { products, formatPrice } from "../productList/products.js";
import { ProductCard, initFavorites } from "../productList/productCard.js";

const Options = (values, selected) => values.map(v =>
    `<button type="button" class="option" aria-pressed="${v === selected}">${v}</button>`).join("");

const Related = (title, list) => `
    <section class="related">
        <div class="related-title">
            <img src="src/assets/icons/market.png" alt="">
            <h2>${title}</h2><span class="line"></span>
            <a href="#/products">مشاهده بیشتر ‹</a>
        </div>
        <div class="related-track">${list.map(ProductCard).join("")}</div>
        <div class="related-buttons">
            <button type="button" data-dir="1" aria-label="قبلی">›</button>
            <button type="button" data-dir="-1" aria-label="بعدی">‹</button>
        </div>
    </section>
`;

const ProductDetailPage = (id = 1) => {
    const p = products.find(item => item.id === Number(id)) || products[0];
    const others = products.filter(item => item.id !== p.id);
    const similar = [...others].sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 8);
    const suggested = others.filter(item => !similar.includes(item)).slice(0, 8);

    return `
    <main id="productDetail">
        <nav class="breadcrumb"><a href="#/">صفحه اصلی</a> &nbsp;‹&nbsp; <a href="#/products">محصولات</a> &nbsp;‹&nbsp; <b>${p.title}</b></nav>
        <div class="product-top">
            <div class="gallery">
                <img id="mainImage" src="${p.image}" alt="${p.title}">
                <div class="thumbs">
                    ${["center", "top", "bottom", "right", "left"].map((pos, i) => `
                        <button type="button" data-pos="${pos}" aria-pressed="${i === 0}" aria-label="نمای ${i + 1}">
                            <img src="${p.image}" alt="" style="object-position:${pos}; ${i ? `transform:scale(1.6); transform-origin:${pos}` : ""}">
                        </button>`).join("")}
                </div>
            </div>
            <div class="info">
                <h1>${p.title}</h1>
                <p class="summary">${p.title} از برند ${p.brand} با پارچه‌ی نرم و دوخت باکیفیت؛ مناسب استفاده‌ی روزمره و ست شدن با استایل‌های مختلف.</p>
                <p class="rating"><span>★</span> <b>۴.۹</b> (۲۵۷ نفر)</p>
                <h2>سایز بندی</h2>
                <div class="options" data-group="size">${Options(p.sizes, p.sizes[Math.min(1, p.sizes.length - 1)])}</div>
                <h2>رنگ ها</h2>
                <div class="options" data-group="color">${Options([p.color], p.color)}</div>
                <p class="price">
                    <del>${formatPrice(p.price * 2)} تومان</del>
                    <strong>${formatPrice(p.price)} <small>تومان</small></strong>
                </p>
                <button type="button" class="primary" data-action="cart">⊕ افزودن به سبد خرید</button>
                <button type="button" class="secondary" data-action="order">همین حالا سفارش دهید</button>
                <p class="notice" role="status"></p>
            </div>
        </div>
        <div class="tabs">
            <button type="button" data-tab="description" aria-pressed="true">توضیحات محصول</button>
            <button type="button" data-tab="comments" aria-pressed="false">نظرات کاربران</button>
        </div>
        <div class="tab-panel" data-panel="description">
            <h3>درباره محصول</h3>
            <p>${p.title} با طراحی ساده و به‌روز، انتخابی راحت برای استفاده‌ی هر روز است.</p>
            <h3>نکات نگهداری</h3>
            <ul>
                <li>شستشو با آب سرد و رنگ‌های مشابه</li>
                <li>از سفیدکننده استفاده نشود</li>
                <li>خشک کردن در سایه</li>
            </ul>
        </div>
        <div class="tab-panel" data-panel="comments" hidden>
            <p>هنوز نظری ثبت نشده است.</p>
        </div>
        ${Related("محصولات مشابه", similar)}
        ${Related("محصولات پیشنهادی", suggested)}
    </main>`;
};

export const initProductDetail = () => {
    const root = document.getElementById("productDetail");
    const pressOnly = (buttons, active) => buttons.forEach(b => b.setAttribute("aria-pressed", b === active));
    initFavorites(root);

    root.addEventListener("click", e => {
        const button = e.target.closest("button");
        if (!button) return;
        const { pos, tab, action, dir } = button.dataset;

        if (button.matches(".option")) {
            pressOnly(button.parentElement.querySelectorAll(".option"), button);
        } else if (pos) {
            pressOnly(root.querySelectorAll("[data-pos]"), button);
            const main = root.querySelector("#mainImage");
            main.style.objectPosition = pos;
            main.style.objectFit = pos === "center" ? "contain" : "cover";
        } else if (tab) {
            pressOnly(root.querySelectorAll("[data-tab]"), button);
            root.querySelectorAll("[data-panel]").forEach(el => el.hidden = el.dataset.panel !== tab);
        } else if (action) {
            root.querySelector(".notice").textContent =
                action === "cart" ? "به سبد خرید اضافه شد" : "سفارش شما ثبت شد (نمایشی)";
        } else if (dir) {
            const track = button.closest(".related").querySelector(".related-track");
            track.scrollBy({ left: Number(dir) * track.clientWidth / 2, behavior: "smooth" });
        }
    });
};

export default ProductDetailPage;
