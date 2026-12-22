const imagensHero = [
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=80', // <- IMAGEM PRINCIPAL
  'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1800&q=80',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1800&q=80',
  'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1800&q=80'
];

let atual = 0;
const heroBg = document.querySelector('.hero-bg');

function mudarImagem(){
  if(!heroBg) return;
  atual = (atual + 1) % imagensHero.length;
  heroBg.style.opacity = 0;
  setTimeout(() => {
    heroBg.style.backgroundImage = `url('${imagensHero[atual]}')`;
    heroBg.style.opacity = 1;
  }, 500);
}

setInterval(mudarImagem, 4000);