const solution = (url) => {
  window.location.href = url;
  const ua = navigator.userAgent;
  const ver = ua.match(/Mozilla\/\d+\.\d+/);
  const browser = ver ? ver[0] : 'Mozilla/5.0';
  return `${browser} ${url}`;
};

export default solution;