export default () => {
  let counter = 0;
  const btn = document.getElementById('alert-generator');
  const container = document.querySelector('.alerts');
  
  if (btn) {
    btn.addEventListener('click', () => {
      counter++;
      const alert = document.createElement('div');
      alert.className = 'alert alert-primary';
      alert.textContent = `Alert ${counter}`;
      
      if (container) {
        container.prepend(alert);
      }
    });
  }
};