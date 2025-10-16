function mtnhesapla() {
  var metin = document.getElementById("metinde").value;
  var kelime = metin.trim().split(/\s+/);
  var kelimeSayisi = kelime.length;
  alert("Metinde " + kelimeSayisi + " kelime bulunmaktadır.");
}


function sifirla() {
    document.getElementById("metinde").value = "";
}