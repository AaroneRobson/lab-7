const extractData = (doc) => {
  const title = doc.querySelector('h1').textContent.trim();
  const description = doc.querySelector('.description').textContent.trim();
  
  const articles = doc.querySelectorAll('.links > div');
  const items = Array.from(articles).map(article => ({
    title: article.querySelector('h2 a').textContent.trim(),
    description: article.querySelector('p').textContent.trim()
  }));
  
  return { title, description, items };
};

export default extractData;