function hesaplaFaktoriyel() {
  const sayi = parseInt(document.getElementById("faknumber").value);
  let faktoriyel = 1;

  if (!isNaN(sayi) && sayi >= 0) {
    for (let i = 1; i <= sayi; i++) {
      faktoriyel *= i;
    }
    alert(sayi + "! = " + faktoriyel);
  } else {
    alert("Lütfen pozitif bir tam sayı girin.");
  }
}

function sifirla() {
  document.getElementById("faknumber").value = "";
}
