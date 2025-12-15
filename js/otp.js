// صبر می‌کنیم تا DOM کاملاً لود شود
document.addEventListener('DOMContentLoaded', function() {
    // گرفتن المنت‌های مورد نیاز
    const form = document.getElementById('otpForm');
    const otpDigits = document.querySelectorAll('.otp-digit');
    const timerElement = document.getElementById('timer');
    const resendBtn = document.getElementById('resendBtn');
    const submitBtn = document.getElementById('submitBtn');
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');
    const tryAgainBtn = document.getElementById('tryAgainBtn');
    const requestNewCodeBtn = document.getElementById('requestNewCodeBtn');
    const voiceCallBtn = document.getElementById('voiceCallBtn');
    const emailResendBtn = document.getElementById('emailResendBtn');
    const otpError = document.getElementById('otp-error');
    
    // تنظیمات تایمر
    let timeLeft = 300; // 5 دقیقه به ثانیه
    let timerInterval;
    
    // شروع تایمر
    startTimer();
    
    // مدیریت حرکت بین inputها
    otpDigits.forEach((digit, index) => {
        // فقط اعداد مجاز هستند
        digit.addEventListener('input', function(e) {
            const value = this.value;
            
            // فقط اعداد مجاز هستند
            if (!/^\d*$/.test(value)) {
                this.value = value.replace(/\D/g, '');
                return;
            }
            
            // اگر عدد وارد شد، به input بعدی برو
            if (value.length === 1 && index < otpDigits.length - 1) {
                otpDigits[index + 1].focus();
                otpDigits[index + 1].select();
            }
            
            // کلاس filled را اضافه/حذف کن
            if (value.length === 1) {
                this.classList.add('filled');
            } else {
                this.classList.remove('filled');
            }
            
            // پاک کردن خطا
            clearError();
        });
        
        // مدیریت کلیدهای کیبورد
        digit.addEventListener('keydown', function(e) {
            // اگر backspace زده شد و input خالی است، به input قبلی برو
            if (e.key === 'Backspace' && this.value === '' && index > 0) {
                e.preventDefault();
                otpDigits[index - 1].focus();
                otpDigits[index - 1].select();
            }
            
            // اگر arrow left زده شد
            if (e.key === 'ArrowLeft' && index > 0) {
                e.preventDefault();
                otpDigits[index - 1].focus();
                otpDigits[index - 1].select();
            }
            
            // اگر arrow right زده شد
            if (e.key === 'ArrowRight' && index < otpDigits.length - 1) {
                e.preventDefault();
                otpDigits[index + 1].focus();
                otpDigits[index + 1].select();
            }
        });
        
        // جلوگیری از paste کردن متن طولانی
        digit.addEventListener('paste', function(e) {
            e.preventDefault();
            const pasteData = e.clipboardData.getData('text').trim();
            
            // اگر متن paste شده 6 رقم باشد، بین inputها تقسیم کن
            if (/^\d{6}$/.test(pasteData)) {
                otpDigits.forEach((digitEl, idx) => {
                    digitEl.value = pasteData.charAt(idx);
                    digitEl.classList.add('filled');
                });
                
                // فوکوس به آخرین input
                otpDigits[5].focus();
                clearError();
            } else {
                showError('لطفاً یک کد ۶ رقمی وارد کنید.');
            }
        });
    });
    
    // تابع شروع تایمر
    function startTimer() {
        clearInterval(timerInterval);
        timeLeft = 300; // 5 دقیقه
        updateTimerDisplay();
        
        timerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                resendBtn.disabled = false;
                resendBtn.classList.add('active');
            }
        }, 1000);
    }
    
    // تابع به‌روزرسانی نمایش تایمر
    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '۰')}:${seconds.toString().padStart(2, '۰')}`;
        
        // تغییر رنگ تایمر وقتی کمتر از 1 دقیقه مانده
        if (timeLeft <= 60) {
            timerElement.style.color = '#dc3545';
        } else if (timeLeft <= 120) {
            timerElement.style.color = '#EAA64D';
        }
    }
    
    // تابع گرفتن کد OTP از inputها
    function getOTPCode() {
        let code = '';
        otpDigits.forEach(digit => {
            code += digit.value;
        });
        return code;
    }
    
    // تابع اعتبارسنجی کد OTP
    function validateOTP() {
        const otpCode = getOTPCode();
        
        if (otpCode.length !== 6) {
            showError('لطفاً کد ۶ رقمی را کامل وارد کنید.');
            return false;
        }
        
        if (!/^\d{6}$/.test(otpCode)) {
            showError('کد تأیید باید فقط شامل اعداد باشد.');
            return false;
        }
        
        // اینجا در حالت واقعی باید با سرور چک شود
        // برای دمو، کد 123456 را معتبر در نظر می‌گیریم
        if (otpCode === '123456') {
            return true;
        } else {
            showError('کد تأیید وارد شده صحیح نمی‌باشد.');
            
            // انیمیشن خطا روی inputها
            otpDigits.forEach(digit => {
                digit.classList.add('error');
                setTimeout(() => {
                    digit.classList.remove('error');
                }, 1000);
            });
            
            return false;
        }
    }
    
    // نمایش خطا
    function showError(message) {
        otpError.textContent = message;
        otpError.classList.add('show');
    }
    
    // پاک کردن خطا
    function clearError() {
        otpError.textContent = '';
        otpError.classList.remove('show');
    }
    
    // تابع شبیه‌سازی ارسال کد
    function simulateSendCode(method) {
        submitBtn.querySelector('.btn-text').textContent = 'در حال ارسال...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert(`کد تأیید جدید از طریق ${method} ارسال شد. کد جدید: 123456`);
            submitBtn.querySelector('.btn-text').textContent = 'تأیید و ادامه';
            submitBtn.disabled = false;
            
            // ریست کردن inputها
            otpDigits.forEach(digit => {
                digit.value = '';
                digit.classList.remove('filled');
            });
            
            // فوکوس به اولین input
            otpDigits[0].focus();
            
            // شروع مجدد تایمر
            startTimer();
            resendBtn.disabled = true;
            resendBtn.classList.remove('active');
            clearError();
        }, 1500);
    }
    
    // مدیریت ارسال فرم
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateOTP()) {
            // نمایش انیمیشن لودینگ روی دکمه
            submitBtn.querySelector('.btn-text').textContent = 'در حال تأیید...';
            submitBtn.disabled = true;
            
            // تأخیر برای نمایش انیمیشن
            setTimeout(() => {
                successModal.style.display = 'flex';
                
                // شبیه‌سازی انتقال به داشبورد بعد از 3 ثانیه
                setTimeout(() => {
                    alert('در حال انتقال به داشبورد کاربری...');
                    // در حالت واقعی، کاربر به داشبورد منتقل می‌شود
                }, 3000);
            }, 1500);
        }
    });
    
    // دکمه ارسال مجدد
    resendBtn.addEventListener('click', function() {
        if (!resendBtn.disabled) {
            simulateSendCode('پیامک');
        }
    });
    
    // دکمه درخواست کد صوتی
    voiceCallBtn.addEventListener('click', function() {
        simulateSendCode('تماس صوتی');
    });
    
    // دکمه ارسال مجدد به ایمیل
    emailResendBtn.addEventListener('click', function() {
        simulateSendCode('ایمیل');
    });
    
    // دکمه تلاش مجدد در مدال خطا
    tryAgainBtn.addEventListener('click', function() {
        errorModal.style.display = 'none';
        
        // پاک کردن inputها
        otpDigits.forEach(digit => {
            digit.value = '';
            digit.classList.remove('filled');
        });
        
        // فوکوس به اولین input
        otpDigits[0].focus();
        clearError();
    });
    
    // دکمه درخواست کد جدید در مدال خطا
    requestNewCodeBtn.addEventListener('click', function() {
        errorModal.style.display = 'none';
        simulateSendCode('پیامک');
    });
    
    // شبیه‌سازی ورود کد نادرست برای نمایش مدال خطا
    // این فقط برای نمایش قابلیت‌ها است
    window.demoWrongCode = function() {
        otpDigits.forEach((digit, index) => {
            digit.value = index + 1;
            digit.classList.add('filled');
        });
        
        setTimeout(() => {
            errorModal.style.display = 'flex';
        }, 500);
    };
    
    // شبیه‌سازی ورود کد درست
    window.demoCorrectCode = function() {
        otpDigits.forEach((digit, index) => {
            const code = '123456';
            digit.value = code.charAt(index);
            digit.classList.add('filled');
        });
    };
    
    // افزودن استایل برای حالت فوکوس
    const style = document.createElement('style');
    style.textContent = `
        .otp-digit:focus {
            animation: pulse-border 1.5s infinite;
        }
        
        @keyframes pulse-border {
            0% { box-shadow: 0 0 0 3px rgba(13, 94, 166, 0.1); }
            50% { box-shadow: 0 0 0 3px rgba(234, 166, 77, 0.3); }
            100% { box-shadow: 0 0 0 3px rgba(13, 94, 166, 0.1); }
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
    
    // تایمر برای تست: کاهش زمان تایمر به 10 ثانیه برای تست سریع
    // در حالت واقعی باید خط زیر حذف شود
    // timeLeft = 10;
});