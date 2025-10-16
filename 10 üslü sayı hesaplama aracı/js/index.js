function mathPow() {
  var taban = parseFloat(document.getElementById("tabana").value);
  var kuvvet = parseInt(document.getElementById("yukseklikh").value);

  if (isNaN(taban) || isNaN(kuvvet)) {
    alert("Lütfen geçerli bir taban ve kuvvet girin.");
    return;
  }

  var sonuc = Math.pow(taban, kuvvet);
  document.getElementById("pass").innerHTML = "Sonuç: " + sonuc.toFixed(2);
}

function sifirla() {
  document.getElementById("tabana").value = "";
  document.getElementById("yukseklikh").value = "";
  document.getElementById("pass").innerHTML = "";
}
