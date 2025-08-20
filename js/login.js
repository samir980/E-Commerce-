document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const userNameInput = document.getElementById('userName');
  const passwordInput = document.getElementById('password');

  userNameInput.focus();

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const storedUsername = localStorage.getItem('username');
    const storedPassword = localStorage.getItem('password');

    if (!userNameInput.value || !passwordInput.value) {
      alert('Please fill out all fields.');
      return;
    }

    if (
      storedUsername === userNameInput.value &&
      storedPassword === passwordInput.value
    ) {
      alert('Login successful!');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 500);
    } else {
      alert('Invalid username or password.');
    }
  });
});