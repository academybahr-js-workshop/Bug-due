import { products, formatPrice } from "./products.js";
import { ProductCard, initFavorites } from "./productCard.js";
import { toEnglishDigits } from "../auth/validate.js";

const PER_PAGE = 12;
const MAX_PRICE = 20000000;

const FilterBox = (title, name, values) => `
    <fieldset class="filter-box">
        <div class="filter-head">
            <h2>${title}</h2>
            ${values.length > 5 ? `<button type="button" class="show-more">+ نمایش بیشتر</button>` : ""}
        </div>
        ${values.map((v, i) => `
            <label class="check ${i >= 5 ? "extra" : ""}">
                <input type="checkbox" name="${name}" value="${v}"><span>${v}</span>
            </label>`).join("")}
    </fieldset>
`;
const unique = list => [...new Set(list)];

const ProductListPage = () => `
    <main id="productList">
        <nav class="breadcrumb"><a href="#/">صفحه اصلی</a> &nbsp;‹&nbsp; <b>محصولات</b></nav>
        <div class="list-layout">
            <form id="filters" class="filters">
                <input type="search" name="search" class="filter-search" placeholder="جستجو کنید" aria-label="جستجو">
                ${FilterBox("دسته بندی", "category", unique(products.map(p => p.category)))}
                ${FilterBox("برند ها", "brand", unique(products.map(p => p.brand)))}
                ${FilterBox("سایز ها", "sizes", ["XS", "S", "M", "L", "XL", "2XL", "فری سایز"])}
                <fieldset class="filter-box">
                    <div class="filter-head"><h2>قیمت</h2></div>
                    <div class="range">
                        <div class="track"><div class="fill"></div></div>
                        <input type="range" name="min" min="0" max="${MAX_PRICE}" step="100000" value="0" aria-label="حداقل قیمت">
                        <input type="range" name="max" min="0" max="${MAX_PRICE}" step="100000" value="${MAX_PRICE}" aria-label="حداکثر قیمت">
                    </div>
                    <div class="range-labels"><span id="minLabel"></span><span id="maxLabel"></span></div>
                </fieldset>
            </form>
            <section class="results">
                <div class="toolbar">
                    <label for="sort">مرتب سازی بر اساس :</label>
                    <select id="sort">
                        <option value="new">جدید ترین ها</option>
                        <option value="cheap">ارزان ترین</option>
                        <option value="expensive">گران ترین</option>
                    </select>
                    <span id="count"></span>
                </div>
                <div id="grid" class="grid"></div>
                <nav id="pagination" class="pagination" aria-label="صفحه‌بندی"></nav>
            </section>
        </div>
    </main>
`;

export const initProductList = () => {
    const root = document.getElementById("productList");
    const form = root.querySelector("#filters");
    const grid = root.querySelector("#grid");
    const sort = root.querySelector("#sort");
    let page = 1;

    const render = () => {
        const data = new FormData(form);
        const query = toEnglishDigits(data.get("search").trim()).toLowerCase();
        const [category, brand, sizes] = ["category", "brand", "sizes"].map(n => data.getAll(n));
        const min = Number(data.get("min")), max = Number(data.get("max"));

        const list = products.filter(p =>
            (!query || `${p.title} ${p.brand}`.toLowerCase().includes(query)) &&
            (!category.length || category.includes(p.category)) &&
            (!brand.length || brand.includes(p.brand)) &&
            (!sizes.length || p.sizes.some(s => sizes.includes(s))) &&
            p.price >= min && p.price <= max
        ).sort((a, b) =>
            sort.value === "cheap" ? a.price - b.price :
            sort.value === "expensive" ? b.price - a.price : b.id - a.id
        );

        const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
        page = Math.min(Math.max(page, 1), pages);

        grid.innerHTML = list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(ProductCard).join("")
            || `<p class="empty">محصولی با این فیلترها پیدا نشد</p>`;
        root.querySelector("#count").textContent = `${list.length.toLocaleString("fa-IR")} نتیجه`;
        root.querySelector("#pagination").innerHTML = pages === 1 ? "" : `
            <button type="button" data-page="${page - 1}" ${page === 1 ? "disabled" : ""} aria-label="قبلی">‹</button>
            ${Array.from({ length: pages }, (_, i) => `
                <button type="button" data-page="${i + 1}" class="${i + 1 === page ? "active" : ""}">${(i + 1).toLocaleString("fa-IR")}</button>`).join("")}
            <button type="button" data-page="${page + 1}" ${page === pages ? "disabled" : ""} aria-label="بعدی">›</button>`;

        const fill = root.querySelector(".fill");
        fill.style.right = `${min / MAX_PRICE * 100}%`;
        fill.style.left = `${100 - max / MAX_PRICE * 100}%`;
        root.querySelector("#minLabel").textContent = formatPrice(min);
        root.querySelector("#maxLabel").textContent = formatPrice(max);
    };

    form.addEventListener("submit", e => e.preventDefault());
    form.addEventListener("input", e => {
        const { min, max } = form.elements;
        if (e.target === min && +min.value > +max.value) min.value = max.value;
        if (e.target === max && +max.value < +min.value) max.value = min.value;
        page = 1;
        render();
    });
    form.addEventListener("click", e => {
        if (!e.target.matches(".show-more")) return;
        const open = e.target.closest(".filter-box").classList.toggle("open");
        e.target.textContent = open ? "- نمایش کمتر" : "+ نمایش بیشتر";
    });
    sort.addEventListener("change", () => { page = 1; render(); });
    root.querySelector("#pagination").addEventListener("click", e => {
        const button = e.target.closest("button");
        if (!button) return;
        page = Number(button.dataset.page);
        render();
        root.scrollIntoView({ behavior: "smooth" });
    });
    initFavorites(grid);
    render();
};

export default ProductListPage;
