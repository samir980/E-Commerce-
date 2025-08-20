document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('register-form');
  const userNameInput = document.getElementById('userName');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');

  userNameInput.focus();

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = userNameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!username || !email || !password) {
      alert('Please fill out all fields.');
      return;
    }

    localStorage.setItem('username', username);
    localStorage.setItem('email', email);
    localStorage.setItem('password', password);

    alert('Registration successful! Redirecting to login page.');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500);
  });
});