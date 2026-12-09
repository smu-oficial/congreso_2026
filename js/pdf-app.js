function loadImage(url) {
  return new Promise(resolve => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.responseType = "blob";
    xhr.onload = function (e) {
      const reader = new FileReader();
      reader.onload = function (event) {
        const res = event.target.result;
        resolve(res);
      }
      const file = this.response;
      reader.readAsDataURL(file);
    }
    xhr.send();
  });
}
let signaturePad = null;
window.addEventListener('load', async () => {
  const form = document.querySelector('#file-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let nombres = document.getElementById("name-input").value.toUpperCase();
    generatePDF(nombres);
  })
});
async function generatePDF(nombres) {
  const image = await loadImage("assets/doc/letter.jpg");
  const pdf = new jsPDF('p', 'px', 'letter');
  pdf.addImage(image, 'JPG', 0, 0, 458, 595);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const dias_semana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const date = new Date();
  pdf.setFontSize(12);
  pdf.setFont(undefined, 'bold');
  pdf.setTextColor (24, 46, 108);
  pdf.text((dias_semana[date.getDay()] + ', ' + date.getDate() + ' de ' + meses[date.getMonth()]).toString(), 260, 120);
  pdf.setFontSize(12);
  pdf.setFont(undefined, 'bold');
  pdf.text(nombres, 70, 150);
  pdf.save("CARTA_INVITACION_SMU-2026.pdf");
}