function hesaplaGunSayisi() {
  const baslangicTarihi = new Date(document.getElementById("tarihb").value);
  const bitisTarihi = new Date(document.getElementById("tarihbi").value);

  const birGun = 1000 * 60 * 60 * 24;

  const gecenGunSayisi = Math.ceil((bitisTarihi - baslangicTarihi) / birGun);

  if (!isNaN(gecenGunSayisi) && gecenGunSayisi >= 0) {
    alert("İki tarih arasındaki gün sayısı: " + gecenGunSayisi);
  } else {
    alert("Lütfen geçerli tarihler girin.");
  }
}

function sifirla() {
  document.getElementById("tarihb").value = "";
  document.getElementById("tarihbi").value = "";
}
