function hesaplaAlan() {
  const secilenSekil = document.querySelector('input[name="secim"]:checked').id;
  const taban = parseFloat(document.getElementById("tabana").value);
  const yukseklik = parseFloat(document.getElementById("yukseklikh").value);

  let alan;

  switch (secilenSekil) {
    case "kare":
      alan = taban * taban;
      break;
    case "ucgen":
      alan = (taban * yukseklik) / 2;
      break;
    case "daire":
      alan = Math.PI * Math.pow(taban / 2, 2);
      break;
    default:
      alan = 0;
      break;
  }

  if (!isNaN(alan)) {
    alert("Alan: " + alan.toFixed(2) + " cm²");
  } else {
    alert("Lütfen geçerli bir değer girin.");
  }
}

function sifirla() {
  document.getElementById("tabana").value = "";
  document.getElementById("yukseklikh").value = "";
  document.querySelector('input[name="secim"]:checked').checked = false;
}
