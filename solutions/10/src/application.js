import escapeHtml from 'escape-html';

const initFeedbackForm = () => {
  const form = document.querySelector('form');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = escapeHtml(form.querySelector('[name="email"]').value);
    const name = escapeHtml(form.querySelector('[name="name"]').value);
    const comment = escapeHtml(form.querySelector('[name="comment"]').value);
    
    const result = document.createElement('div');
    result.innerHTML = `
      <p>Feedback has been sent</p>
      <div>Email: ${email}</div>
      <div>Name: ${name}</div>
      <div>Comment: ${comment}</div>
    `;
    
    form.replaceWith(result);
  });
};

initFeedbackForm();
export default initFeedbackForm;