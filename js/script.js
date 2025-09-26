// week10/js/script.js
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    checkLoginStatus();
  
    if(loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = this.querySelector('input[type="text"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            // Store in both localStorage and sessionStorage
            localStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);
            sessionStorage.setItem('username', username);
            window.location.href = 'cart.html';
        });
    }
 
    if(registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const password = this.querySelector('input[type="password"]').value;
   
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Validate phone number format
            const phoneRegex = /^[0-9]{10,11}$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid phone number (10-11 digits)');
                return;
            }

            const userData = {
                username,
                email,
                phone,
                password
            };

            // Store in both localStorage and sessionStorage
            localStorage.setItem('registeredUser', JSON.stringify(userData));
            sessionStorage.setItem('registeredUser', JSON.stringify(userData));
            alert('Registration successful! Please login.');
            this.reset();
        });
    }
});

function checkLoginStatus() {
    // Check both localStorage and sessionStorage
    const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');
    const username = localStorage.getItem('username') || sessionStorage.getItem('username');
    const userInfo = document.getElementById('userInfo');
    
    if(isLoggedIn && username) {
        userInfo.textContent = `Welcome, ${username}`;
    }
}

function protectRoute() {
    // Check both localStorage and sessionStorage
    const isLoggedIn = localStorage.getItem('isLoggedIn') || sessionStorage.getItem('isLoggedIn');
    if(!isLoggedIn) {
        window.location.href = 'index.html';
    }
}