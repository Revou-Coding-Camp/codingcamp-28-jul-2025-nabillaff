document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value.trim();
    const birthdate = document.getElementById("birthdate").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const message = document.getElementById("message").value.trim();
    const outputDiv = document.getElementById("output");
  
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      alert("Nama hanya boleh berisi huruf dan spasi.");
      return;
    }
  
    if (!gender) {
      alert("Pilih jenis kelamin.");
      return;
    }
  
    if (message === "") {
      alert("Pesan tidak boleh kosong.");
      return;
    }
  
    const genderValue = gender.value;
    const currentTime = new Date().toLocaleString();
  
    outputDiv.innerHTML = `
      <h4>Hai ${name}, terima kasih atas pesanmu!</h4>
      <p><strong>Waktu:</strong> ${currentTime}</p>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${birthdate}</p>
      <p><strong>Jenis Kelamin:</strong> ${genderValue}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;
  });
  