import { useNavigation } from "../../../package/router/router.js";
import { identifierError, showError } from "../validate.js";

const RegisterPage = () => `
    <main class="auth-page">
        <div class="auth-card">
            <div class="auth-logo"><img src="src/assets/icons/tshirt.png" alt=""><span>لوگو</span></div>
            <h1>ایجاد حساب کاربری</h1>
            <p class="subtitle">برای شروع، شماره تماس خود را وارد کنید تا حساب شما ساخته شود.</p>
            <form class="auth-form" id="registerForm" novalidate>
                <div class="auth-field">
                    <label for="identifier">ایمیل یا شماره تماس</label>
                    <input id="identifier" placeholder="ایمیل یا شماره تماس خود را وارد کنید">
                    <span class="error"></span>
                </div>
                <button class="auth-submit">ثبت نام</button>
                <p class="auth-message" role="status"></p>
            </form>
            <p class="auth-switch">حساب کاربری دارید ؟<button type="button" data-go="/login">وارد شوید</button></p>
        </div>
    </main>
`;

export const initRegister = () => {
    const navigate = useNavigation();
    const form = document.getElementById("registerForm");

    document.querySelector("[data-go]").addEventListener("click", e => navigate(e.target.dataset.go));

    // ثبت نام نمایشی: به سرور وصل نیست
    form.addEventListener("submit", e => {
        e.preventDefault();
        const { identifier } = form.elements;
        const message = identifierError(identifier.value);
        showError(identifier, message);
        if (message) return;

        form.querySelector(".auth-message").textContent = "حساب شما ساخته شد";
        form.querySelector(".auth-submit").disabled = true;
        setTimeout(() => navigate("/login"), 800);
    });
};

export default RegisterPage;
