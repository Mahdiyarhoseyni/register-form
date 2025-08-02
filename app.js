const form = document.getElementById('registerForm');
const msg = document.getElementById('responseMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch("https://mahdiyar425.app.n8n.cloud/webhook-test/aefc83b5-2961-4b54-9949-5d1adbd67ae1", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (res.ok) {
      msg.textContent = "اطلاعات با موفقیت ارسال شد.";
      form.reset();
    } else {
      msg.textContent = "خطا در ارسال اطلاعات!";
      msg.style.color = "red";
    }
  } catch (err) {
    msg.textContent = "خطای اتصال به سرور!";
    msg.style.color = "red";
    console.error(err);
  }
});
