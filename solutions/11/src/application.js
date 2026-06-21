import 'whatwg-fetch';

export default () => {
  const fields = document.querySelectorAll('[data-autocomplete]');
  
  fields.forEach((field) => {
    const endpoint = field.dataset.autocomplete;
    const key = field.dataset.autocompleteName;
    const targetList = document.querySelector(`[data-autocomplete-name="${key}"]`);
    
    if (!targetList) return;
    
    let timer = null;
    
    field.addEventListener('input', (e) => {
      const query = e.target.value;
      
      if (timer) {
        clearTimeout(timer);
      }
      
      if (query === '') {
        targetList.innerHTML = '';
        return;
      }
      
      timer = setTimeout(async () => {
        try {
          const res = await fetch(`${endpoint}?search=${encodeURIComponent(query)}`);
          const items = await res.json();
          
          targetList.innerHTML = '';
          
          if (items.length === 0) {
            const placeholder = document.createElement('li');
            placeholder.textContent = 'Nothing';
            targetList.appendChild(placeholder);
          } else {
            items.forEach((item) => {
              const entry = document.createElement('li');
              entry.textContent = item;
              targetList.appendChild(entry);
            });
          }
        } catch (err) {
          console.error(err);
        }
      }, 300);
    });
  });
};