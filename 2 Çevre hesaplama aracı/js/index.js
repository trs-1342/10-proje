function hesaplaCevre() {
  const secilenSekil = document.getElementById("sekilSecim").value;
  const taban = parseFloat(document.getElementById("tabana").value);
  const yukseklik = parseFloat(document.getElementById("yukseklikh").value);

  let cevre;

  switch (secilenSekil) {
    case "kare":
      cevre = 4 * taban;
      break;
    case "ucgen":
      cevre =
        taban +
        yukseklik +
        Math.sqrt(Math.pow(taban, 2) + Math.pow(yukseklik, 2));
      break;
    case "daire":
      cevre = 2 * Math.PI * taban;
      break;
    default:
      cevre = 0;
      break;
  }

  if (!isNaN(cevre)) {
    alert("Çevre: " + cevre.toFixed(2) + " cm");
  } else {
    alert("Lütfen geçerli bir değer girin.");
  }
}

function sifirla() {
  document.getElementById("tabana").value = "";
  document.getElementById("yukseklikh").value = "";
}
