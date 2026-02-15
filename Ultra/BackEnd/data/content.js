const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'content.json');

const defaultContent = [
  {
    id: '1',
    title: 'Aventura no Espaço',
    year: 2024,
    cast: ['Chris Evans', 'Scarlett Johansson', 'Robert Downey Jr.'],
    director: 'James Cameron',
    genre: 'Ficção Científica',
    type: 'movie',
    duration: '2h 15min',
    description: 'Em um futuro distante, uma tripulação de exploradores espaciais descobre um mistério que pode mudar o destino da humanidade.',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '2',
    title: 'Cidade das Luzes',
    year: 2024,
    cast: ['Emma Stone', 'Ryan Gosling', 'Nicole Kidman'],
    director: 'Damien Chazelle',
    genre: 'Drama',
    type: 'series',
    seasons: 3,
    description: 'Histórias que iluminam a noite na cidade que nunca dorme.',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '3',
    title: 'Risos em Paris',
    year: 2024,
    cast: ['Owen Wilson', 'Rachel McAdams', 'Jean Dujardin'],
    director: 'Wes Anderson',
    genre: 'Comédia',
    type: 'movie',
    duration: '1h 45min',
    description: 'Comédia romântica na capital francesa. Uma história de amor e humor.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '4',
    title: 'Fronteiras',
    year: 2024,
    cast: ['Tom Hardy', 'Charlize Theron', 'Idris Elba'],
    director: 'George Miller',
    genre: 'Ação',
    type: 'series',
    seasons: 2,
    description: 'Ação sem limites nas fronteiras do possível.',
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '5',
    title: 'O Último Adeus',
    year: 2023,
    cast: ['Cate Blanchett', 'Joaquin Phoenix', 'Rooney Mara'],
    director: 'Todd Phillips',
    genre: 'Drama',
    type: 'movie',
    duration: '2h',
    description: 'Um drama emocionante sobre perda e redenção.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '6',
    title: 'Velocidade Máxima',
    year: 2024,
    cast: ['Dwayne Johnson', 'Jason Statham', 'Gal Gadot'],
    director: 'Justin Lin',
    genre: 'Ação',
    type: 'movie',
    duration: '2h 10min',
    description: 'Adrenalina nas pistas. Corridas que definem destinos.',
    image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '7',
    title: 'Noite Sombria',
    year: 2024,
    cast: ['Florence Pugh', 'Anya Taylor-Joy', 'Timothée Chalamet'],
    director: 'Ari Aster',
    genre: 'Terror',
    type: 'movie',
    duration: '2h 30min',
    description: 'Um pesadelo que não termina quando você acorda.',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '8',
    title: 'Estrelas do Oceano',
    year: 2023,
    cast: ['Zendaya', 'Timothée Chalamet', 'Austin Butler'],
    director: 'Denis Villeneuve',
    genre: 'Ficção Científica',
    type: 'movie',
    duration: '2h 45min',
    description: 'Uma épica jornada pelo desconhecido.',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '9',
    title: 'Amor em Nova York',
    year: 2024,
    cast: ['Julia Roberts', 'George Clooney', 'Jennifer Aniston'],
    director: 'Nancy Meyers',
    genre: 'Romance',
    type: 'movie',
    duration: '1h 55min',
    description: 'Uma história de amor na cidade que nunca dorme.',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  },
  {
    id: '10',
    title: 'O Mistério Final',
    year: 2024,
    cast: ['Benedict Cumberbatch', 'Elizabeth Olsen', 'Paul Bettany'],
    director: 'Rian Johnson',
    genre: 'Suspense',
    type: 'series',
    seasons: 2,
    description: 'Um detetive enfrenta seu caso mais difícil.',
    image: 'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=400',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoUrl: ''
  }
];

function getContent() {
  try {
    const data = fs.readFileSync(FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    fs.writeFileSync(FILE, JSON.stringify(defaultContent, null, 2));
    return defaultContent;
  }
}

function saveContent(items) {
  fs.writeFileSync(FILE, JSON.stringify(items, null, 2));
}

module.exports = { getContent, saveContent };
