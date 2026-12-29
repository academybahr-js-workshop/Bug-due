// تبدیل ارقام فارسی و عربی به انگلیسی
export const toEnglishDigits = (value) =>
    value.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
        .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

export const identifierError = (value) => {
    const v = toEnglishDigits(value.trim());
    if (!v) return "ایمیل یا شماره تماس را وارد کنید";
    const isPhone = /^09\d{9}$/.test(v);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    return isPhone || isEmail ? "" : "ایمیل یا شماره تماس معتبر نیست";
};

export const showError = (input, message) => {
    input.setAttribute("aria-invalid", message ? "true" : "false");
    input.parentElement.querySelector(".error").textContent = message;
};
