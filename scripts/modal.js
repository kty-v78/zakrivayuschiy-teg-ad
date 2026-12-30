const saveButton = document.querySelector('#save-button');
const memoryDialog = document.querySelector('#memory-dialog');
const closeDialogButton = document.querySelector('#close-dialog');

saveButton.addEventListener('click', () => {
  memoryDialog.showModal();
});

closeDialogButton.addEventListener('click', () => {
  memoryDialog.close();
});

memoryDialog.addEventListener('click', (event) => {
  if (event.target === memoryDialog) {
    memoryDialog.close();
  }
});
