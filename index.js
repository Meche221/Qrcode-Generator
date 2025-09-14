let imgBox = document.getElementById("imgBox");
let qrImg = document.getElementById("qrImg");
let qrText = document.getElementById("qrText");
let errorMsg = document.getElementById("errorMsg")

function generateQR() {
    if (qrText.value.length > 0) {
        qrImg.src = "https://quickchart.io/qr?text=" + encodeURIComponent(qrText.value);
        qrImg.style.display = "block"

        imgBox.classList.add("show-img");
        errorMsg.textContent = "";
    } else {
        // alert("Please enter text or URL");
        qrImg.style.display = "none";
        imgBox.style.border = "none";
        errorMsg.textContent = "Tyo Mathi ko Box ma kei lekhum na";
    }
}
