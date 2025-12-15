document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('registrationForm');
    const fullnameInput = document.getElementById('fullname');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const birthdateInput = document.getElementById('birthdate');
    const educationInput = document.getElementById('education');
    const termsInput = document.getElementById('terms');
    const submitBtn = document.getElementById('submitBtn');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');
    

    const today = new Date();
    const minDate = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate());
    const maxDate = new Date(today.getFullYear() - 10, today.getMonth(), today.getDate());
    
    birthdateInput.min = minDate.toISOString().split('T')[0];
    birthdateInput.max = maxDate.toISOString().split('T')[0];
    
  
    const defaultDate = new Date(today.getFullYear() - 25, today.getMonth(), today.getDate());
    birthdateInput.value = defaultDate.toISOString().split('T')[0];
    

    fullnameInput.addEventListener('input', validateFullname);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);
    birthdateInput.addEventListener('change', validateBirthdate);
    educationInput.addEventListener('change', validateEducation);
    termsInput.addEventListener('change', validateTerms);
    

    function validateFullname() {
        const fullname = fullnameInput.value.trim();
        const errorElement = document.getElementById('fullname-error');
        
        if (fullname.length < 3) {
            showError(errorElement, "نام کامل باید حداقل ۳ کاراکتر باشد.");
            return false;
        } else if (!/^[\u0600-\u06FF\s]+$/.test(fullname)) {
            showError(errorElement, "نام کامل باید فقط شامل حروف فارسی باشد.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateEmail() {
        const email = emailInput.value.trim();
        const errorElement = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showError(errorElement, "لطفاً یک ایمیل معتبر وارد کنید.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validatePhone() {
        const phone = phoneInput.value.trim();
        const errorElement = document.getElementById('phone-error');
        const phoneRegex = /^09\d{9}$/;
        
        if (!phoneRegex.test(phone)) {
            showError(errorElement, "لطفاً یک شماره موبایل معتبر وارد کنید (مانند 09123456789).");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validatePassword() {
        const password = passwordInput.value;
        const errorElement = document.getElementById('password-error');
        
        if (password.length < 8) {
            showError(errorElement, "رمز عبور باید حداقل ۸ کاراکتر باشد.");
            return false;
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
            showError(errorElement, "رمز عبور باید شامل حروف کوچک، بزرگ و اعداد باشد.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateConfirmPassword() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const errorElement = document.getElementById('confirm-password-error');
        
        if (password !== confirmPassword) {
            showError(errorElement, "رمز عبور و تأیید رمز عبور مطابقت ندارند.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateBirthdate() {
        const birthdate = new Date(birthdateInput.value);
        const errorElement = document.getElementById('birthdate-error');
        
        if (birthdate > maxDate || birthdate < minDate) {
            showError(errorElement, "لطفاً تاریخ تولد معتبری وارد کنید (بین ۱۰ تا ۱۰۰ سال).");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateEducation() {
        const education = educationInput.value;
        const errorElement = document.getElementById('education-error');
        
        if (!education) {
            showError(errorElement, "لطفاً سطح تحصیلات خود را انتخاب کنید.");
            return false;
        } else {
            clearError(errorElement);
            return true;
        }
    }
    
    function validateTerms() {
        const termsChecked = termsInput.checked;
        const errorElement = document.getElementById('terms-error');
        
        if (!termsChecked) {
            showError(errorElement, "برای ادامه باید قوانین و شرایط را بپذیرید.");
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
        const isFullnameValid = validateFullname();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isBirthdateValid = validateBirthdate();
        const isEducationValid = validateEducation();
        const isTermsValid = validateTerms();
        
        return isFullnameValid && isEmailValid && isPhoneValid && 
               isPasswordValid && isConfirmPasswordValid && 
               isBirthdateValid && isEducationValid && isTermsValid;
    }
    
 
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
       
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        submitBtn.querySelector('.btn-text').textContent = 'در حال پردازش...';
        submitBtn.disabled = true;
        
        
        setTimeout(() => {
            if (validateForm()) {
                
                console.log('اطلاعات ثبت نام:');
                console.log('نام کامل:', fullnameInput.value);
                console.log('ایمیل:', emailInput.value);
                console.log('شماره تماس:', phoneInput.value);
                console.log('تاریخ تولد:', birthdateInput.value);
                console.log('سطح تحصیلات:', educationInput.value);
                
                
                successModal.style.display = 'flex';
                
               
                setTimeout(() => {
                    form.reset();
                    
                    birthdateInput.value = defaultDate.toISOString().split('T')[0];
                }, 3000);
            }
            
            
            submitBtn.querySelector('.btn-text').textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    // بستن مدال
    closeModalBtn.addEventListener('click', function() {
        successModal.style.display = 'none';
    });
    
    
    window.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
  
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    
    const googleBtn = document.querySelector('.google-btn');
    const githubBtn = document.querySelector('.github-btn');
    
    googleBtn.addEventListener('click', function() {
        alert('ورود با گوگل در حال توسعه است.');
    });
    
    githubBtn.addEventListener('click', function() {
        alert('ورود با گیت‌هاب در حال توسعه است.');
    });
    
  
    const style = document.createElement('style');
    style.textContent = `
        .form-group.focused label {
            color: #0D5EA6;
        }
        
        .form-group.focused label i {
            color: #EAA64D;
            animation: pulse 1s infinite;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});