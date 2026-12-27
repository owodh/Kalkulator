const angka1 = document.getElementById("angka1");
const angka2 = document.getElementById("angka2");
const tambah = document.getElementById("tambah");
const kurang = document.getElementById("kurang");
const kali = document.getElementById("kali");
const bagi = document.getElementById("bagi");
const hasil = document.getElementById("hasil");

tambah.addEventListener("click", function () {
  const a = Number(angka1.value);
  const b = Number(angka2.value);
  hasil.textContent = (a + b);
});
kurang.addEventListener("click", function () {
  const a = Number(angka1.value);
  const b = Number(angka2.value);
  hasil.textContent = (a - b);
});
kali.addEventListener("click", function () {
  const a = Number(angka1.value);
  const b = Number(angka2.value);
  hasil.textContent = (a * b);
});
bagi.addEventListener("click", function () {
  const a = Number(angka1.value);
  const b = Number(angka2.value);
  if ( b === 0) {
    hasil.textContent = ("Tidak Bisa dibagi 0");
  } else {
    hasil.textContent = ( a / b);
  }
});