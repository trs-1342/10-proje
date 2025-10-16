function hesaplaCevre() {
  const secilenIslem = document.querySelector('input[name="ic"]:checked').id;
  const uzunluk = parseFloat(
    document.getElementById("inccm").value.replace(",", ".")
  );

  let sonuc;

  if (secilenIslem === "inctocm") {
    sonuc = uzunluk * 2.54;
    alert(uzunluk + " inç, " + sonuc.toFixed(2) + " cm'ye eşittir.");
  } else if (secilenIslem === "cmtoinc") {
    sonuc = uzunluk / 2.54;
    alert(uzunluk + " cm, " + sonuc.toFixed(2) + " inç'e eşittir.");
  } else {
    alert("Lütfen bir işlem seçin.");
  }
}

function sifirla() {
  document.getElementById("inccm").value = "";
  document.querySelector('input[name="ic"]:checked').checked = false;
}
