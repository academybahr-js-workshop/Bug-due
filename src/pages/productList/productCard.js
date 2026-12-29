import { formatPrice } from "./products.js";

export const ProductCard = p => `
    <article class="product-card">
        <div class="thumb">
            <a href="#/product/${p.id}"><img src="${p.image}" alt="${p.title}"></a>
            <button type="button" class="fav" aria-label="افزودن به علاقه‌مندی" aria-pressed="false">
                <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>
            </button>
        </div>
        <h3><a href="#/product/${p.id}">${p.title}</a></h3>
        <p>${formatPrice(p.price)} تومان</p>
    </article>
`;

export const initFavorites = container => container.addEventListener("click", e => {
    const button = e.target.closest(".fav");
    if (button) button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
});
