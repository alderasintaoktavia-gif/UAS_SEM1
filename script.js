const formKontak = document.getElementById("formKontak");
if (formKontak) {
  formKontak.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    const nama = document.getElementById("namaInput");
    const email = document.getElementById("emailInput");
    const pesan = document.getElementById("pesanInput");

    [nama, email, pesan].forEach(function (el) {
      const err = el.parentElement.querySelector(".error-msg");
      if (!el.value.trim()) {
        if (err) err.style.display = "block";
        valid = false;
      } else {
        if (err) err.style.display = "none";
      }
    });

    if (!valid) return;

    const alertSukses = document.getElementById("alertSukses");
    if (alertSukses) {
      alertSukses.classList.add("tampil");
      formKontak.reset();
      setTimeout(function () {
        alertSukses.classList.remove("tampil");
      }, 5000);
    }
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-menu a").forEach(function (link) {
  const href = link.getAttribute("href");
  if (href === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

function updateInfoBar() {
  const el = document.getElementById("infoBar");
  if (!el) return;
  const now = new Date();
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const bulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const salam =
    now.getHours() < 11
      ? "Selamat pagi"
      : now.getHours() < 15
        ? "Selamat siang"
        : now.getHours() < 18
          ? "Selamat sore"
          : "Selamat malam";
  el.innerHTML =
    salam +
    "<br>" +
    hari[now.getDay()] +
    ", " +
    now.getDate() +
    " " +
    bulan[now.getMonth()] +
    " " +
    now.getFullYear();
}

updateInfoBar();
