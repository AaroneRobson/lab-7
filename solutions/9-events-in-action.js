export default () => {
  const triggers = document.querySelectorAll('[data-bs-toggle="tab"]');
  
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetSelector = trigger.getAttribute('data-bs-target');
      const targetPanel = document.querySelector(targetSelector);
      
      const allNavLinks = document.querySelectorAll('.nav-link');
      allNavLinks.forEach((link) => link.classList.remove('active'));
      
      const allContentPanels = document.querySelectorAll('.tab-pane');
      allContentPanels.forEach((panel) => panel.classList.remove('active'));
      
      trigger.classList.add('active');
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
};