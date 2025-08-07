document.getElementById('registrationForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const username = this.username.value.trim();
  const email = this.email.value.trim();
  const password = this.password.value;
  const confirmPassword = this.confirmPassword.value;
  const messageEl = document.getElementById('message');

  if (!username || !email || !password || !confirmPassword) {
    messageEl.textContent = 'Please fill in all fields.';
    messageEl.className = 'error';
    return;
  }

  if (password.length < 6) {
    messageEl.textContent = 'Password must be at least 6 characters.';
    messageEl.className = 'error';
    return;
  }

  if (password !== confirmPassword) {
    messageEl.textContent = 'Passwords do not match.';
    messageEl.className = 'error';
    return;
  }

  // Basic email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    messageEl.textContent = 'Please enter a valid email.';
    messageEl.className = 'error';
    return;
  }

  messageEl.textContent = 'Registration successful!';
  messageEl.className = 'success';

  // Here you could send data to your server or do other actions
  this.reset();
});
