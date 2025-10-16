function km() {
  var ilSecim = document.getElementById("eskiTabanSecenekler").value;
  var mesafe = document.getElementById("kmsd").value;

  if (ilSecim === "" || mesafe === "") {
    alert("Lütfen tüm alanları doldurun.");
    return;
  }

  var tabanFiyat = 0;
  switch (ilSecim) {
    case "istanbul":
      tabanFiyat = 10;
      break;
    case "ankara":
      tabanFiyat = 8;
      break;
    case "izmir":
      tabanFiyat = 12;
      break;
    case "hatay":
      tabanFiyat = 9;
      break;
    case "antalya":
      tabanFiyat = 15;
      break;
    default:
      alert("Geçersiz il seçimi.");
      return;
  }

  var sonuc = tabanFiyat * parseFloat(mesafe);
  document.getElementById("pass").innerHTML =
    "Toplam Ücret: " + sonuc.toFixed(2) + " TL";
}

function sifirla() {
  document.getElementById("eskiTabanSecenekler").selectedIndex = 0;
  document.getElementById("kmsd").value = "";
  document.getElementById("pass").innerHTML = "";
}
