const toast = document.querySelector('.toast');
const dialog = document.querySelector('#confirm-dialog');
let timer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-toast]').forEach((button) => {
  button.addEventListener('click', () => showToast(button.dataset.toast));
});

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const token = button.dataset.copy;
    try { await navigator.clipboard.writeText(token); } catch { /* El aviso sigue funcionando sin portapapeles. */ }
    showToast(`${token} copiado`);
  });
});

document.querySelectorAll('[data-open-dialog]').forEach((button) => button.addEventListener('click', () => dialog.showModal()));
document.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
document.querySelector('[data-confirm-delete]').addEventListener('click', () => {
  dialog.close();
  showToast('Estado crítico confirmado');
});
