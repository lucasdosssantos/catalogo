// "API" local simulada com 5 itens
const series = [
    {
      id: 1,
      titulo: "The Witcher",
      genero: "Aventura/Fantasia",
      temporadas: "3 Temporadas",
      imagem: "witcher.png",
      link: "https://www.netflix.com/title/80189685"
    },
    {
      id: 2,
      titulo: "Breaking Bad",
      genero: "Drama/Crime",
      temporadas: "5 Temporadas",
      imagem: "bb.jpg",
      link: "https://www.netflix.com/title/70143836"
    },
    {
      id: 3,
      titulo: "Loki",
      genero: "Ficção Científica/Ação",
      temporadas: "2 Temporadas",
      imagem: "loki.jpg",
      link: "https://www.disneyplus.com/series/loki/6pARMvILBGzF"
    },
    {
      id: 4,
      titulo: "WandaVision",
      genero: "Suspense/Ficção Científica",
      temporadas: "1 Temporada",
      imagem: "ww.webp",
      link: "https://www.netflix.com/title/80100172"
    },
    {
      id: 5,
      titulo: "Outer Banks",
      genero: "Drama/Crime",
      temporadas: "4 Temporadas",
      imagem: "ob.jpg",
      link: "https://www.netflix.com/title/80002479"
    }
  ];
  
  // Função que simula o consumo da API ao clicar
  function buscarSerie(id) {
    const serie = series.find(item => item.id === id);
  
    if (serie) {
      document.getElementById('titulo').textContent = serie.titulo;
      document.getElementById('genero').textContent = "Gênero: " + serie.genero;
      document.getElementById('temporadas').textContent = "Temporadas: " + serie.temporadas;
      document.getElementById('poster').src = serie.imagem;
      document.getElementById('poster').alt = serie.titulo;
      document.getElementById('link').textContent = "Assista agora";
      document.getElementById('link').href = serie.link;
    }
  }
  