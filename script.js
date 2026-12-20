function injecter(mission, payload) {
  document.getElementById(mission + '-vuln').innerHTML = payload;
  document.getElementById(mission + '-safe').textContent = payload;
}

function injecterOnerror() {
  var payload = '<img src=x onerror="this.parentNode.style.background=\'#ffe3e3\';this.parentNode.innerHTML=\'JavaScript exécuté par onerror\'">';
  document.getElementById('m3-vuln').innerHTML = payload;
  document.getElementById('m3-safe').textContent = payload;
}

document.getElementById('btn-m1').addEventListener('click', function () {
  injecter('m1', '<span style="color:green;font-size:30px">Boké</span>');
});
document.getElementById('btn-m2-gras').addEventListener('click', function () {
  injecter('m2', '<b>Boké en gras</b>');
});
document.getElementById('btn-m2-italique').addEventListener('click', function () {
  injecter('m2', '<i>Boké en italique</i>');
});
document.getElementById('btn-m2-souligne').addEventListener('click', function () {
  injecter('m2', '<u>Boké souligné</u>');
});
document.getElementById('btn-m2-rouge').addEventListener('click', function () {
  injecter('m2', '<span style="color:red">Boké en rouge</span>');
});
document.getElementById('btn-m3').addEventListener('click', injecterOnerror);

document.getElementById('btn-m4').addEventListener('click', function () {
  var payload = document.getElementById('m4-input').value;
  injecter('m4', payload);
});
