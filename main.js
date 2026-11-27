
(function () {
    'use strict';
  
    // --- Hardcoded Credentials ---
    // You can change the username and password here
    const CORRECT_USERNAME = 'rayyankv';
    const CORRECT_PASSWORD = 'kv.com';
    // ---------------------------
  
    const $ = (sel) => document.querySelector(sel);
    const loginCard    = $('.login-card');
    const loginForm    = $('#loginForm');
    const usernameInput= $('#username');
    const passwordInput= $('#password');
    const togglePw     = $('#togglePw');
    const eyeIcon      = $('#eyeIcon');
    const loginBtn     = $('#loginBtn');
    const rememberChk  = $('#remember');
    const toastContainer = $('#toastContainer');
    const appContent   = $('#app-content');
  
    /* =========================================================
       TOASTS
       ========================================================= */
    function showToast(message, type = 'info') {
      const icons = {
        success: 'fa-circle-check',
        error:   'fa-circle-exclamation',
        info:    'fa-circle-info'
      };
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
      toastContainer.appendChild(toast);
  
      setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
      }, 3200);
    }
  
    function escapeHtml(str) {
      const div = document.createElement('div');
      div.textContent = String(str);
      return div.innerHTML;
    }
  
    /* =========================================================
       PASSWORD TOGGLE
       ========================================================= */
    togglePw.addEventListener('click', () => {
      const isPw = passwordInput.type === 'password';
      passwordInput.type = isPw ? 'text' : 'password';
      eyeIcon.className = isPw ? 'fas fa-eye-slash' : 'fas fa-eye';
      togglePw.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
    });
  
    /* =========================================================
       VALIDATION & LOGIN
       ========================================================= */
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const username = usernameInput.value.trim();
      const password = passwordInput.value;
  
      if (!username) {
        showToast('Please enter your username', 'error');
        usernameInput.focus();
        return;
      }
  
      if (!password) {
        showToast('Please enter your password', 'error');
        passwordInput.focus();
        return;
      }
  
      loginBtn.disabled = true;
      loginBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Signing in…';
  
      setTimeout(() => {
        if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
          handleSuccessfulLogin();
        } else {
          handleFailedLogin();
        }
      }, 1000);
    });
  
    function handleSuccessfulLogin() {
      showToast('Signed in successfully!', 'success');
      loginBtn.innerHTML = '<i class="fas fa-circle-check"></i> Success!';
      
      window.location.href = 'home.html';
    }
  
    function handleFailedLogin() {
      showToast('Invalid username or password', 'error');
      loginBtn.disabled = false;
      loginBtn.innerHTML = '<i class="fas fa-arrow-right-to-bracket"></i> Sign in';
      passwordInput.focus();
      passwordInput.select();
    }
  
    /* =========================================================
       REMEMBER ME
       ========================================================= */
    try {
      const saved = localStorage.getItem('media_hub_remember_username');
      if (saved) {
        usernameInput.value = saved;
        rememberChk.checked = true;
      }
    } catch(_) {}
  
    rememberChk.addEventListener('change', () => {
        if(rememberChk.checked) {
            try { localStorage.setItem('media_hub_remember_username', usernameInput.value.trim()); } catch(_) {}
        } else {
            try { localStorage.removeItem('media_hub_remember_username'); } catch(_) {}
        }
    });
  
    usernameInput.addEventListener('input', () => {
        if(rememberChk.checked) {
            try { localStorage.setItem('media_hub_remember_username', usernameInput.value.trim()); } catch(_) {}
        }
    })
  
  
    /* focus first empty field */
    if (!usernameInput.value) usernameInput.focus();
    else passwordInput.focus();
  
  })();
  