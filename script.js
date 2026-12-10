async function loadSettings() {
  const { data, error } = await db.from('site_settings').select('*').eq('id', 1).single();
  if (error || !data) return;
  document.getElementById('about-text').textContent = data.about;
  document.getElementById('contact-address').textContent = data.address;
  document.getElementById('contact-phone').textContent = data.phone;
  document.getElementById('contact-email').textContent = data.email;
}

loadSettings();