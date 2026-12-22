const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu?.addEventListener('click', () => {
  const open = nav.style.display === 'flex';
  nav.style.display = open ? '' : 'flex';
  nav.style.position = open ? '' : 'absolute';
  nav.style.top = open ? '' : '66px';
  nav.style.left = open ? '' : '0';
  nav.style.right = open ? '' : '0';
  nav.style.padding = open ? '' : '24px 6%';
  nav.style.background = open ? '' : '#fffdf7';
  nav.style.flexDirection = open ? '' : 'column';
  menu.textContent = open ? '☰' : '×';
});
