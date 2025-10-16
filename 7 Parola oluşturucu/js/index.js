function passCreater() {
  var charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+";
  var password = "";

  for (var i = 1; i <= 5; i++) {
    for (var j = 1; j <= 8; j++) {
      var randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    password += "<br>";
  }

  document.getElementById("pass").innerHTML = password;
}

function sifirla() {
  document.getElementById("pass").innerHTML = "";
}
