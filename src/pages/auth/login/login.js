import { useNavigation } from "../../../package/router/router.js";
import { identifierError, showError } from "../validate.js";

const LoginPage = () => `
    <main class="auth-page">
        <div class="auth-card">
            <div class="auth-logo"><img src="src/assets/icons/tshirt.png" alt=""><span>لوگو</span></div>
            <h1>ورود به حساب کاربری</h1>
            <p class="subtitle">برای ورود به حساب کاربری مشخصات خود را وارد کنید</p>
            <form class="auth-form" id="loginForm" novalidate>
                <div class="auth-field">
                    <label for="identifier">ایمیل یا شماره تماس</label>
                    <input id="identifier" placeholder="ایمیل یا شماره تماس خود را وارد کنید">
                    <span class="error"></span>
                </div>
                <div class="auth-field">
                    <label for="password">رمز عبور</label>
                    <input id="password" type="password" placeholder="رمز عبور خود را وارد کنید">
                    <span class="error"></span>
                </div>
                <button class="auth-submit">ورود به حساب کاربری</button>
                <p class="auth-message" role="status"></p>
            </form>
            <p class="auth-switch">تازه وارد هستید ؟<button type="button" data-go="/register">ایجاد حساب کاربری</button></p>
        </div>
    </main>
`;

export const initLogin = () => {
    const navigate = useNavigation();
    const form = document.getElementById("loginForm");

    document.querySelector("[data-go]").addEventListener("click", e => navigate(e.target.dataset.go));

    // ورود نمایشی: به سرور وصل نیست و رمز ذخیره نمی‌شود
    form.addEventListener("submit", e => {
        e.preventDefault();
        const { identifier, password } = form.elements;
        const idMessage = identifierError(identifier.value);
        const passMessage = password.value.length < 6 ? "رمز عبور باید حداقل ۶ کاراکتر باشد" : "";
        showError(identifier, idMessage);
        showError(password, passMessage);
        if (idMessage || passMessage) return;

        // فقط وضعیت ورود نگه داشته می‌شود
        localStorage.setItem("loggedIn", "true");
        form.querySelector(".auth-message").textContent = "با موفقیت وارد شدید";
        form.querySelector(".auth-submit").disabled = true;
        setTimeout(() => navigate("/"), 800);
    });
};

export default LoginPage;
