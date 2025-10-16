function tabandnsmHesaplama() {
  var sayi = document.getElementById("sayi1").value;
  var eskiTaban = document.getElementById("eskiTabanSecenekler").value;
  var yeniTaban = document.getElementById("yeniTabanSecenekler").value;

  if (
    // yapay zekadan yardım alındı >
    !sayi.match(/^[0-9A-Fa-f]+$/) ||
    // < yapay zekadan yardım alındı
    isNaN(parseInt(eskiTaban)) ||
    isNaN(parseInt(yeniTaban))
  ) {
    document.getElementById("pass").innerHTML =
      "Hatalı giriş! Lütfen geçerli bir sayı ve taban seçin.";
    return;
  }

  var onluSayi = parseInt(sayi, eskiTaban);

  var yeniTabanliSayi = onluSayi.toString(yeniTaban);

  document.getElementById("pass").innerHTML = yeniTabanliSayi;
}

function sifirla() {
  document.getElementById("pass").innerHTML = "";
  document.getElementById("sayi1").innerHTML = "";
}
