/* ==========================================================
   SİTENİN KÜÇÜK YARDIMCI KODLARI

   Bu dosyayı normalde değiştirmeniz gerekmez.
   Metinler index.html, görünüm css/style.css içindedir.
   ========================================================== */


/* ----------------------------------------------------------
   1. Alt bilgideki yılı her yıl kendiliğinden günceller
   ---------------------------------------------------------- */

document.getElementById("yil").textContent = new Date().getFullYear();


/* ----------------------------------------------------------
   2. Profil fotoğrafı bulunamazsa boş çerçeve yerine
      sade bir arka plan gösterir
   ---------------------------------------------------------- */

const profilFotografi = document.getElementById("profilFotografi");

profilFotografi.addEventListener("error", function () {
    profilFotografi.style.visibility = "hidden";
});


/* ----------------------------------------------------------
   3. İletişim formu

   Formun gönderileceği adres index.html içinde, formun
   action="..." kısmında yazar. Adres henüz girilmediyse
   form gönderilmez ve ziyaretçiye e-posta veya WhatsApp
   ile ulaşması söylenir.
   ---------------------------------------------------------- */

const form = document.getElementById("iletisimFormu");
const formDurumu = document.getElementById("formDurumu");
const gonderButonu = form.querySelector("button");
const butonYazisi = gonderButonu.textContent;

// Aynı tarayıcıdan iki mesaj arasında beklenecek süre (dakika)
const BEKLEME_DAKIKA = 3;

let aktifGonderim = null;
let zamanAsimi = null;

function durumYaz(mesaj, hataMi) {
    formDurumu.textContent = mesaj;
    formDurumu.classList.toggle("hata", Boolean(hataMi));
}

function butonuSerbestBirak() {
    aktifGonderim = null;
    clearTimeout(zamanAsimi);
    gonderButonu.disabled = false;
    gonderButonu.textContent = butonYazisi;
}

function sonGonderimZamani() {
    try {
        return Number(localStorage.getItem("sonMesajZamani") || 0);
    } catch (hata) {
        return 0;
    }
}

form.addEventListener("submit", function (olay) {

    // Form adresi henüz ayarlanmadıysa gönderme
    const adres = form.getAttribute("action") || "";
    if (!adres.startsWith("https://")) {
        olay.preventDefault();
        durumYaz(
            "Mesaj formu çok yakında aktif olacak. Şimdilik bana e-posta veya WhatsApp ile ulaşabilirsiniz.",
            true
        );
        return;
    }

    // Gönderim sürerken tekrar basılırsa bir şey yapma
    if (aktifGonderim) {
        olay.preventDefault();
        return;
    }

    // Az önce mesaj gönderildiyse biraz beklet
    const gecenDakika = (Date.now() - sonGonderimZamani()) / 60000;
    if (gecenDakika < BEKLEME_DAKIKA) {
        olay.preventDefault();
        durumYaz(
            "Mesajınız zaten iletildi. Yeni bir mesaj için lütfen birkaç dakika bekleyin.",
            true
        );
        return;
    }

    aktifGonderim = Date.now() + "-" + Math.random().toString(36).slice(2);
    form.elements.requestId.value = aktifGonderim;

    durumYaz("Mesajınız gönderiliyor...");
    gonderButonu.disabled = true;
    gonderButonu.textContent = "Gönderiliyor...";

    // 25 saniyede cevap gelmezse ziyaretçiyi bilgilendir
    zamanAsimi = setTimeout(function () {
        butonuSerbestBirak();
        durumYaz(
            "Mesajınızın iletildiği doğrulanamadı. Lütfen e-posta veya WhatsApp ile ulaşın.",
            true
        );
    }, 25000);
});

// Form gönderildikten sonra gelen cevabı ekrana yazar
window.addEventListener("message", function (olay) {
    const cevap = olay.data;

    // Yalnızca Google'dan gelen cevapları dikkate al
    if (!/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/.test(olay.origin)) return;
    if (!cevap || cevap.type !== "form-result") return;
    if (!aktifGonderim || cevap.requestId !== aktifGonderim) return;

    butonuSerbestBirak();
    durumYaz(cevap.message, !cevap.success);

    if (cevap.success) {
        form.reset();
        try {
            localStorage.setItem("sonMesajZamani", String(Date.now()));
        } catch (hata) {
            // Tarayıcı izin vermezse sınırı yalnızca sunucu uygular
        }
    }
});
