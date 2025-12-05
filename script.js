document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Sahifani qayta yuklanishini to'xtatadi

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // --- Telegram bot malumotlari ---
    const BOT_TOKEN = "7708273869:AAEni5d6LU4m1pWQQPp7VtXDEG7Vs2caq1g";
    const CHAT_ID = "7885344082";

    const text = `📩 Yangi xabar!\n\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar: ${message}`;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            alert("Xabaringiz yuborildi! ✔️");
            document.getElementById("contactForm").reset();
        } else {
            alert("Xatolik yuz berdi ❌");
        }
    })
    .catch(err => {
        alert("Internet xatoligi yoki bot ishlamayapti ❗");
        console.log(err);
    });
});
