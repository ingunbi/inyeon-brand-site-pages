(() => {
  'use strict';

  const dialogButtons = [...document.querySelectorAll('button[data-dialog-open]')];

  for (const dialog of document.querySelectorAll('dialog[id]')) {
    const openButtons = dialogButtons.filter(button => button.dataset.dialogOpen === dialog.id);
    const closeButton = dialog.querySelector('[data-dialog-close]');
    if (!openButtons.length || typeof dialog.showModal !== 'function' || !closeButton) continue;

    let opener = null;

    for (const button of openButtons) {
      button.addEventListener('click', () => {
        if (dialog.open) return;

        opener = button;
        dialog.showModal();
        dialog.scrollTop = 0;
        closeButton.focus({ preventScroll: true });
      });
      button.hidden = false;
    }

    closeButton.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;

      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      const outside = event.clientX < left || event.clientX > right
        || event.clientY < top || event.clientY > bottom;

      if (outside) dialog.close();
    });

    dialog.addEventListener('close', () => {
      if (opener?.isConnected) opener.focus({ preventScroll: true });
      opener = null;
    });
  }

  const promptText = document.querySelector('[data-prompt-text]');
  const nextPromptButton = document.querySelector('button[data-prompt-next]');

  if (promptText && nextPromptButton) {
    const prompts = [
      '다음 모퉁이에서는, 평소와 다른 쪽으로.',
      '익숙한 길에서 처음 보는 색을 찾아보세요.',
      '오늘의 목적지에 가는 길을 한 줄로 그려보세요.',
      '눈길이 머문 작은 것을 한 문장으로 남겨보세요.',
      '돌아오는 길에는 하늘을 한 번 바라보세요.',
    ];
    let promptIndex = 0;

    nextPromptButton.addEventListener('click', () => {
      promptIndex = (promptIndex + 1) % prompts.length;
      promptText.textContent = prompts[promptIndex];
    });
    nextPromptButton.hidden = false;
  }
})();
