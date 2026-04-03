document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('downloadBtn');
  const msg = document.getElementById('downloadMessage');

  downloadBtn.addEventListener('click', () => {
    msg.classList.remove('d-none');
    setTimeout(() => { msg.classList.add('d-none'); }, 2300);
  });
});
