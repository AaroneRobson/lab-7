import camelCase from 'lodash/camelCase';

const normalize = (document) => {
  const nodes = document.body.getElementsByTagName('*');
  
  Array.from(nodes).forEach(node => {
    const classNames = Array.from(node.classList);
    
    classNames.forEach(name => {
      const newName = camelCase(name);
      if (name !== newName) {
        node.classList.remove(name);
        node.classList.add(newName);
      }
    });
  });
};

export default normalize;