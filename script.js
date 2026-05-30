function hitungBelanja() {
  let barang = document.getElementById("barang").value;

  let harga = parseInt(document.getElementById("harga").value);

  let jumlah = parseInt(document.getElementById("jumlah").value);

  let total = harga * jumlah;

  let diskon = 0;
  let status = "";

  // if else kompleks
  if (total >= 500000) {
    diskon = total * 0.2;
    status = "Diskon 20%";
  } else if (total >= 250000) {
    diskon = total * 0.1;
    status = "Diskon 10%";
  } else {
    diskon = 0;
    status = "Tidak dapat diskon";
  }

  let bayar = total - diskon;

  document.getElementById("hasil").innerHTML = `
    <h2>Hasil Belanja</h2>

    <p><b>Nama Barang:</b> ${barang}</p>

    <p><b>Harga:</b> Rp ${harga}</p>

    <p><b>Jumlah:</b> ${jumlah}</p>

    <p><b>Total:</b> Rp ${total}</p>

    <p><b>Status:</b> ${status}</p>

    <p><b>Total Bayar:</b> Rp ${bayar}</p>
    `;
}
