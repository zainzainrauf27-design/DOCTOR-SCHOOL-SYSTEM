const loginBox = document.getElementById('login-box');
const panelBox = document.getElementById('panel-box');
const loginMsg = document.getElementById('login-msg');

function showPanel(loggedIn) {
  loginBox.classList.toggle('hidden', loggedIn);
  panelBox.classList.toggle('hidden', !loggedIn);
}

async function checkSession() {
  const { data } = await db.auth.getSession();
  showPanel(!!data.session);
}

document.getElementById('login-btn').addEventListener('click', async () => {
  loginMsg.textContent = 'Please wait...';
  const email = document.getElementById('admin-email').value;
  const password = document.getElementById('admin-password').value;
  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) {
    loginMsg.textContent = 'Email ya password galat hai.';
    return;
  }
  loginMsg.textContent = '';
  showPanel(true);
});

document.getElementById('logout-btn').addEventListener('click', async () => {
  await db.auth.signOut();
  showPanel(false);
});

checkSession();
