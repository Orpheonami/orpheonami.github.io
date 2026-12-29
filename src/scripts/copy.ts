/** Adds a copy button to each command of a guide. Without JavaScript there is no button. */
const guide = document.querySelector<HTMLElement>('.doc-body[data-copy]');

if (guide) {
  const { copy = '', copied = '', selected = '' } = guide.dataset;
  const status = document.createElement('p');
  status.className = 'copy-status';
  status.setAttribute('role', 'status');
  guide.after(status);

  for (const command of guide.querySelectorAll('pre')) {
    const frame = document.createElement('div');
    const button = document.createElement('button');
    let reset = 0;
    frame.className = 'command';
    button.type = 'button';
    button.textContent = copy;
    command.replaceWith(frame);
    frame.append(command, button);

    button.addEventListener('click', async () => {
      let result = copied;
      try {
        await navigator.clipboard.writeText(command.textContent.trimEnd());
      } catch {
        // The browser refused, so the command is left selected to copy it by hand.
        getSelection()?.selectAllChildren(command);
        result = selected;
      }
      button.textContent = result;
      status.textContent = result;
      clearTimeout(reset);
      reset = window.setTimeout(() => {
        button.textContent = copy;
        status.textContent = '';
      }, 2000);
    });
  }
}
