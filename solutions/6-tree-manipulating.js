const prettify = (document) => {
  const containers = document.querySelectorAll('div');
  
  containers.forEach(container => {
    const children = Array.from(container.childNodes);
    
    children.forEach(child => {
      if (child instanceof Text && child.textContent.trim() !== '') {
        const paragraph = document.createElement('p');
        paragraph.textContent = child.textContent;
        child.replaceWith(paragraph);
      }
    });
  });
};

export default prettify;