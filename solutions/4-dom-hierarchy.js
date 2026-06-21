const extractData = (root) => {
  const elements = root.querySelectorAll('p');
  return Array.from(elements).map(el => el.textContent.trim());
};

export default extractData;