// Parallax: cada elemento com data-speed se move conforme o scroll
const itens = document.querySelectorAll('[data-speed]');
const semAnimacao = matchMedia('(prefers-reduced-motion: reduce)').matches;
function parallax() {
  itens.forEach(el => {
    const base = el.closest('section').getBoundingClientRect().top;
    el.style.translate = `0 ${base * el.dataset.speed}px`;
  });
}
if (semAnimacao) document.querySelector('.bg').pause();
else { addEventListener('scroll', parallax, { passive: true }); parallax(); }

// Carrossel: o projeto do meio é sempre o maior
const track = document.querySelector('.track');
const modal = document.querySelector('dialog');
let aberto;

// Fotos de cada projeto: preencha data-images no HTML, separadas por vírgula
let fotos = [], atual = 0;
const shot = document.querySelector('.shot');

function mostrarFoto() {
  const foto = fotos[atual];
  shot.style.backgroundImage = foto ? `url("${foto}")` : '';
  shot.textContent = foto ? '' : `Imagem ${atual + 1} de ${fotos.length}`;
}
function mostrar(item) {
  const { title, type, text, code, images } = item.dataset;
  const pessoal = type === 'Personal';
  document.querySelector('#m-title').textContent = title;
  document.querySelector('#m-type').textContent = `- ${type.toLowerCase()}`;
  document.querySelector('#m-text').textContent = text;
  document.querySelector('#m-code').href = code;
  document.querySelector('#m-code').hidden = !pessoal;
  document.querySelector('#m-rights').hidden = pessoal;
  fotos = images ? images.split(',').map(f => f.trim()) : ['', '', ''];
  atual = 0;
  mostrarFoto();
}

document.querySelectorAll('.arrow').forEach(b => b.onclick = () => {
  const dir = Number(b.dataset.dir);
  if (modal.open) {
    atual = (atual + dir + fotos.length) % fotos.length;
    mostrarFoto();
  } else if (dir > 0) track.append(track.firstElementChild);
  else track.prepend(track.lastElementChild);
});
document.querySelectorAll('.card').forEach(card => card.onclick = () => {
  mostrar(card.parentElement);
  modal.showModal();
});
