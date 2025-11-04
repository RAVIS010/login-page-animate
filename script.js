  const loginBox = document.querySelector('.login-box');
    const signupBox = document.querySelector('.signup-box');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');

    // Switch to Signup
    showSignup.addEventListener('click', (e) => {
      e.preventDefault();
      loginBox.classList.remove('active');
      loginBox.classList.add('exit');
      setTimeout(() => {
        loginBox.classList.remove('exit');
        signupBox.classList.add('active');
      }, 300);
    });

    // Switch to Login
    showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      signupBox.classList.remove('active');
      signupBox.classList.add('exit');
      setTimeout(() => {
        signupBox.classList.remove('exit');
        loginBox.classList.add('active');
      }, 300);
    });

    // Login Form Validation
    document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (username === "codehal" && password === "12345") {
        alert("Login successful!");
      } else {
        alert("Invalid username or password!");
      }
    });

    // Signup Form Validation
    document.getElementById("signupForm").addEventListener("submit", function(e) {
      e.preventDefault();
      const username = document.getElementById("signupUsername").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();
      const confirmPassword = document.getElementById("confirmPassword").value.trim();

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      if (username && email && password) {
        alert("Signup successful! You can now login.");
        showLogin.click(); // Switch back to login
      } else {
        alert("Please fill all fields!");
      }
    });
  
