// js/auth.js
import { auth } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  const successMessage = document.getElementById('successMessage');
  const closeMessage = document.getElementById('closeMessage');
  const messageText = document.getElementById('messageText');
  const signupBtn = document.getElementById('signupBtn');
  const googleLogin = document.getElementById('googleLogin');

  // helper: ساده برای اعتبارسنجی ایمیل
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // helper: دریافت آرایه کاربران از localStorage
  function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  // helper: ذخیره آرایه کاربران در localStorage
  function setUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  // ---- ثبت‌نام با prompt + alert (بدون صفحه جدید) ----
  signupBtn.addEventListener('click', function() {
    const email = prompt('ایمیل خود را وارد کنید:');
    if (!email) {
      alert('ثبت‌نام لغو شد — ایمیل وارد نشد.');
      return;
    }
    if (!isValidEmail(email)) {
      alert('ایمیل وارد شده معتبر نیست.');
      return;
    }

    const password = prompt('رمز عبور خود را وارد کنید (حداقل ۶ کاراکتر):');
    if (!password) {
      alert('ثبت‌نام لغو شد — رمز عبور وارد نشد.');
      return;
    }
    if (password.length < 6) {
      alert('رمز عبور باید حداقل ۶ کاراکتر باشد.');
      return;
    }

    // ثبت‌نام با Firebase
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // همچنین در localStorage هم ذخیره کنیم
        const users = getUsers();
        if (!users.find(u => u.email === email)) {
          users.push({ email, password });
          setUsers(users);
        }
        
        alert('ثبت‌نام با موفقیت انجام شد! اکنون می‌توانید وارد شوید.');
        // پاک کردن فیلدها
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
      })
      .catch(err => {
        alert('❌ خطا در ثبت‌نام: ' + err.message);
      });
  });

  // ---- ورود: ابتدا اعتبارسنجی ادمین سپس کاربران Firebase ----
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // نمونه اعتبارسنجی ادمین
    if (email === 'mahdi083@gmail.com' && password === '12345678') {
      messageText.textContent = 'ورود ادمین با موفقیت انجام شد! در حال انتقال به پنل مدیریت...';
      successMessage.classList.remove('hidden');

      // هدایت
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1500);
      return;
    }

    // ورود با Firebase
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // ورود موفق
        const user = userCredential.user;
        messageText.textContent = 'ورود با موفقیت انجام شد! در حال انتقال به صفحه اصلی...';
        successMessage.classList.remove('hidden');

        // ذخیره نام کاربری
        localStorage.setItem('username', email.split('@')[0]);

        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      })
      .catch(err => {
        // اگر Firebase خطا داد، کاربران localStorage را چک کن
        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          messageText.textContent = 'ورود با موفقیت انجام شد! در حال انتقال به صفحه اصلی...';
          successMessage.classList.remove('hidden');

          localStorage.setItem('username', email.split('@')[0]);

          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        } else {
          alert('ایمیل یا رمز عبور اشتباه است. اگر ثبت‌نام نکرده‌اید، از دکمه "ایجاد حساب جدید" استفاده کنید.');
        }
      });
  });

  // ورود با گوگل
  googleLogin.addEventListener('click', function() {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        // ورود موفق با گوگل
        const user = result.user;
        messageText.textContent = 'ورود با گوگل موفق! در حال انتقال...';
        successMessage.classList.remove('hidden');
        
        localStorage.setItem('username', user.displayName || user.email.split('@')[0]);
        
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      })
      .catch(err => {
        alert('⚠️ خطا در ورود با گوگل: ' + err.message);
      });
  });

  // بستن پیام موفقیت
  closeMessage.addEventListener('click', function() {
    successMessage.classList.add('hidden');
  });

  // اگر کاربر از قبل وارد شده باشد، مستقیم به صفحه اصلی برود
  onAuthStateChanged(auth, (user) => {
    if (user && window.location.pathname.includes('login.html')) {
      console.log("کاربر از قبل وارد شده:", user.email);
      // اگر کاربر وارد شده و در صفحه لاگین است، به صفحه اصلی هدایت شود
      window.location.href = "index.html";
    }
  });
});