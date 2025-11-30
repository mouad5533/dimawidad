// زر التنبيه البسيط
document.getElementById('magicBtn').addEventListener('click', function(){
  alert('مرحبا! هذا تنبيه بسيط من JavaScript.');
});

// نموذج الاتصال الوهمي
const form = document.getElementById('contactForm');
const result = document.getElementById('result');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  result.textContent = `شكرًا يا ${name || 'صديقي'} — سنرسل رسالة إلى ${email || 'البريد'} (هذا مجرد مثال).`;

  form.reset();
});
