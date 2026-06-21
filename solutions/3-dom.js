const prettify = () => {
  const content = document.body.innerHTML;
  const lines = content.trim().split('\n');
  const wrapped = lines
    .map(line => line.trim())
    .filter(line => line !== '')
    .map(line => `<p>${line}</p>`)
    .join('\n');
  
  document.body.innerHTML = wrapped;
};

prettify();