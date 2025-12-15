document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const submitBtn = document.getElementById('submitBtn');
    const successModal = document.getElementById('successModal');
    const forgotPasswordLink = document.querySelector('.forgot-password');
    const forgotPasswordModal = document.getElementById('forgotPasswordModal');
    const recoverySentModal = document.getElementById('recoverySentModal');
    const cancelRecoveryBtn = document.getElementById('cancelRecovery');
    const closeRecoveryModalBtn = document.getElementById('closeRecoveryModal');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    const recoveryEmailInput = document.getElementById('recovery-email');
    
    // دکمه‌های ورود با شبکه‌های اجتماعی
    const googleBtn = document.querySelector('.google-btn');
    const githubBtn = document.querySelector('.github-btn');
    const microsoftBtn = document.querySelector('.microsoft-btn');
    
    // اعتبارسنجی زمان تایپ
    usernameInput.addEventListener('input', validateUsername);
    passwordInput.addEventListener('input', validatePassword);
    
    // نمایش/مخفی کردن رمز عبور
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // تغییر آیکون
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });
    
    // توابع اعتبارسنجی
    function validateUsername() {
        const username = usernameInput.value.trim();
        const errorElement = document.getElementById('username-error');
        
        if (username.length < 3) {
            showError(errorElement, "نام کاربری یا ایمیل باید حداقل ۳ کاراکتر باشد.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validatePassword() {
        const password = passwordInput.value;
        const errorElement = document.getElementById('password-error');
        
        if (password.length < 6) {
            showError(errorElement, "رمز عبور باید حداقل ۶ کاراکتر باشد.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    // نمایش خطا
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    // پاک کردن خطا
    function clearError(errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
    
    // اعتبارسنجی نهایی فرم
    function validateForm() {
        const isUsernameValid = validateUsername();
        const isPasswordValid = validatePassword();
        
        return isUsernameValid && isPasswordValid;
    }
    
    // شبیه‌سازی ورود
    function simulateLogin(username, password) {
        // در حالت واقعی، این اطلاعات باید به سرور ارسال شود
        // برای دمو، چند حساب نمونه در نظر می‌گیریم
        
        const demoAccounts = [
            { username: 'demo', password: 'demo123' },
            { username: 'test', password: 'test123' },
            { username: 'admin', password: 'admin123' },
            { username: 'user@example.com', password: 'user123' }
        ];
        
        // بررسی وجود حساب در لیست دمو
        const isValidAccount = demoAccounts.some(account => 
            (account.username === username || account.username + '@example.com' === username) && 
            account.password === password
        );
        
        return isValidAccount;
    }
    
    // مدیریت ارسال فرم
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            
            // نمایش انیمیشن لودینگ روی دکمه
            const originalText = submitBtn.querySelector('.btn-text').textContent;
            submitBtn.querySelector('.btn-text').textContent = 'در حال ورود...';
            submitBtn.disabled = true;
            
            // تأخیر برای نمایش انیمیشن
            setTimeout(() => {
                if (simulateLogin(username, password)) {
                    // نمایش مدال موفقیت
                    successModal.style.display = 'flex';
                    
                    // شبیه‌سازی انتقال به داشبورد بعد از 3 ثانیه
                    setTimeout(() => {
                        alert('به داشبورد کاربری خوش آمدید!');
                        // در حالت واقعی، کاربر به داشبورد منتقل می‌شود
                        // window.location.href = '/dashboard';
                    }, 3000);
                } else {
                    // نمایش خطای اعتبارسنجی
                    showError(document.getElementById('password-error'), "نام کاربری یا رمز عبور اشتباه است.");
                    
                    // انیمیشن خطا روی inputها
                    usernameInput.classList.add('error');
                    passwordInput.classList.add('error');
                    
                    setTimeout(() => {
                        usernameInput.classList.remove('error');
                        passwordInput.classList.remove('error');
                    }, 1000);
                }
                
                // بازگرداندن دکمه به حالت اولیه
                submitBtn.querySelector('.btn-text').textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
    
    // مدیریت لینک "فراموشی رمز عبور"
    forgotPasswordLink.addEventListener('click', function(e) {
        e.preventDefault();
        forgotPasswordModal.style.display = 'flex';
    });
    
    // بستن مدال بازیابی رمز عبور
    cancelRecoveryBtn.addEventListener('click', function() {
        forgotPasswordModal.style.display = 'none';
    });
    
    // مدیریت فرم بازیابی رمز عبور
    forgotPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = recoveryEmailInput.value.trim();
        const errorElement = document.getElementById('recovery-email-error');
        
        // اعتبارسنجی ایمیل
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showError(errorElement, "لطفاً یک ایمیل معتبر وارد کنید.");
            return;
        }
        
        // نمایش انیمیشن لودینگ
        const sendBtn = document.getElementById('sendRecoveryLink');
        const originalText = sendBtn.textContent;
        sendBtn.textContent = 'در حال ارسال...';
        sendBtn.disabled = true;
        
        // شبیه‌سازی ارسال ایمیل
        setTimeout(() => {
            // بستن مدال فعلی
            forgotPasswordModal.style.display = 'none';
            
            // نمایش مدال تأیید ارسال
            recoverySentModal.style.display = 'flex';
            
            // بازگرداندن دکمه به حالت اولیه
            sendBtn.textContent = originalText;
            sendBtn.disabled = false;
            
            // پاک کردن فیلد ایمیل
            recoveryEmailInput.value = '';
        }, 1500);
    });
    
    // بستن مدال تأیید ارسال
    closeRecoveryModalBtn.addEventListener('click', function() {
        recoverySentModal.style.display = 'none';
    });
    
    // بستن مدال‌ها با کلیک خارج از آنها
    window.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
        
        if (e.target === forgotPasswordModal) {
            forgotPasswordModal.style.display = 'none';
        }
        
        if (e.target === recoverySentModal) {
            recoverySentModal.style.display = 'none';
        }
    });
    
    // دکمه‌های ورود با شبکه‌های اجتماعی
    googleBtn.addEventListener('click', function() {
        alert('ورود با گوگل در حال توسعه است.');
    });
    
    githubBtn.addEventListener('click', function() {
        alert('ورود با گیت‌هاب در حال توسعه است.');
    });
    
    microsoftBtn.addEventListener('click', function() {
        alert('ورود با مایکروسافت در حال توسعه است.');
    });
    
    // افزودن انیمیشن به فیلدهای فرم هنگام فوکوس
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // افزودن استایل برای حالت فوکوس و خطا
    const style = document.createElement('style');
    style.textContent = `
        .form-group.focused label {
            color: #0D5EA6;
        }
        
        .form-group.focused label i {
            color: #EAA64D;
            animation: pulse 1s infinite;
        }
        
        input.error {
            border-color: #dc3545 !important;
            animation: shake 0.5s;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        .submit-btn.loading {
            position: relative;
            color: transparent;
        }
        
        .submit-btn.loading::after {
            content: '';
            position: absolute;
            width: 20px;
            height: 20px;
            border: 2px solid white;
            border-top-color: transparent;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    

    window.demoLogin = function(username, password) {
        usernameInput.value = username || 'demo';
        passwordInput.value = password || 'demo123';
        

        validateUsername();
        validatePassword();
        

        setTimeout(() => {
            form.dispatchEvent(new Event('submit'));
        }, 500);
    };
    
    window.demoForgotPassword = function() {
        forgotPasswordLink.click();
    };
});