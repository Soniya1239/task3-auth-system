const gateWrapper = document.getElementById('gateWrapper');
const memberPanel = document.getElementById('memberPanel');
const noticeBanner = document.getElementById('noticeBanner');

function showBanner(text, isError = true) {
  noticeBanner.textContent = text;
  noticeBanner.className = `banner ${isError ? 'banner-err' : 'banner-ok'}`;
}

function toggleView(target) {
  noticeBanner.classList.add('hidden');
  if (target === 'signup') {
    document.getElementById('signinBox').classList.add('hidden');
    document.getElementById('signupBox').classList.remove('hidden');
  } else {
    document.getElementById('signupBox').classList.add('hidden');
    document.getElementById('signinBox').classList.remove('hidden');
  }
}

document.getElementById('signupBox').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    full_name: document.getElementById('upName').value,
    user_email: document.getElementById('upEmail').value,
    password: document.getElementById('upPass').value
  };

  const res = await fetch('/api/user/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();

  if (!res.ok) {
    showBanner(data.message, true);
  } else {
    e.target.reset();
    toggleView('signin');
    showBanner(data.message, false);
  }
});

document.getElementById('signinBox').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    user_email: document.getElementById('inEmail').value,
    password: document.getElementById('inPass').value
  };

  const res = await fetch('/api/user/signin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();

  if (!res.ok) {
    showBanner(data.message, true);
  } else {
    localStorage.setItem('gateToken', data.token);
    e.target.reset();
    openMemberArea();
  }
});

async function openMemberArea() {
  const token = localStorage.getItem('gateToken');
  if (!token) return;

  const res = await fetch('/api/user/profile', {
    headers: { 'Authorization': `Bearer ${token}` }
  });

  if (!res.ok) {
    localStorage.removeItem('gateToken');
    return;
  }

  const data = await res.json();
  gateWrapper.classList.add('hidden');
  memberPanel.classList.remove('hidden');
  document.getElementById('memberGreeting').textContent = data.greeting;
  document.getElementById('accId').textContent = `#${data.account.id}`;
  document.getElementById('accEmail').textContent = data.account.email;
  document.getElementById('protectedNotice').textContent = data.notice;
}

function signOut() {
  localStorage.removeItem('gateToken');
  memberPanel.classList.add('hidden');
  gateWrapper.classList.remove('hidden');
  showBanner('Signed out successfully.', false);
}

openMemberArea();