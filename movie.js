const movies = [
  {
    name: "The Holiday",
    releaseDate: "November 29, 2006",
    cast: "Cameron Diaz, Kate Winslet, Jude Law, and Jack Black",
    imdbScore: "7.0 ★ ★ ★ ☆ ",
    img: "https://m.media-amazon.com/images/M/MV5BZmEwNDg0M2QtMDdiNy00YTliLTk4ZjctOThjZjczODVmMTdkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  },
  {
    name: "50 First Dates",
    releaseDate: "February 13, 2004",
    cast: "Adam Sandler, Drew Barrymore, Rob Schneider",
    imdbScore: "6.8 ★ ★ ★ ☆",
    img: "https://m.media-amazon.com/images/M/MV5BMjAwMzc4MDgxNF5BMl5BanBnXkFtZTYwNjUwMzE3._V1_FMjpg_UX1000_.jpg",
  },
  {
    name: "How to Lose a Guy in 10 Days",
    releaseDate: "January 27, 2003 ",
    cast: "Kate Hudson , Matthew McConaughey , Adam Goldberg , Kathryn Hahn ",
    imdbScore: "6.6  ★ ★ ★ ☆",
    img: "https://m.media-amazon.com/images/M/MV5BMjE4NTA1NzExN15BMl5BanBnXkFtZTYwNjc3MjM3._V1_.jpg",
  },
  {
    name: "The Proposal",
    releaseDate: "June 19, 2009 ",
    cast: "Sandra Bullock , Ryan Reynolds ",
    imdbScore: "6.8  ★ ★ ★ ☆",
    img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p192250_p_v8_ap.jpg",
  },
  {
    name: "Hitch",
    releaseDate: "February 11, 2005",
    cast: "Will Smith , Eva Mendes, Kevin James, and Amber Valletta ",
    imdbScore: "6.6 ★ ★ ★ ☆",
    img: "https://m.media-amazon.com/images/M/MV5BNzYyNzM2NzM2NF5BMl5BanBnXkFtZTcwNjg5NTQzMw@@._V1_FMjpg_UX1000_.jpg",
  },
  {
    name: "Love Actually",
    releaseDate: "November 6, 2003",
    cast: "Hugh Grant, Emma Thompson, Colin Firth, Keira Knightley, Liam Neeson, Alan Rickman, Rowan Atkinson ",
    imdbScore: "7.5 ★ ★ ★ ★",
    img: "https://m.media-amazon.com/images/M/MV5BYWRlZjcwYTgtYWJkOS00MGYwLTk3Y2ItNmU4NTg5Nzg2YTQ2XkEyXkFqcGc@._V1_.jpg",
  },
  {
    name: "10 Things I Hate About You",
    releaseDate: "March 31, 1999",
    cast: " Julia Stiles, Heath Ledger, Joseph Gordon-Levitt, and Larisa Oleynik ",
    imdbScore: "7.4 ★ ★ ★ ☆",
    img: "https://m.media-amazon.com/images/M/MV5BOTQwYmRhNGQtODI2Mi00ZTRlLTk0Y2QtY2NkNjE1MGNhNTgwXkEyXkFqcGc@._V1_.jpg",
  },
  {
    name: "This Means War",
    releaseDate: "February 17, 2012",
    cast: " Reese Witherspoon, Chris Pine, Tom Hardy, Til Schweiger, and Chelsea Handler ",
    imdbScore: "6.3 ★ ★ ★",
    img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8787579_p_v8_ai.jpg",
  },
  {
    name: "Crazy Rich Asians",
    releaseDate: "August 15, 2018",
    cast: " Constance Wu, Henry Golding, Michelle Yeoh, Gemma Chan, Lisa Lu, and Awkwafina ",
    imdbScore: "6.9 ★ ★ ★ ☆",
    img: "https://m.media-amazon.com/images/M/MV5BMTYxNDMyOTAxN15BMl5BanBnXkFtZTgwMDg1ODYzNTM@._V1_.jpg",
  },
  {
    name: "The Notebook",
    releaseDate: "June 25, 2004",
    cast: " Ryan Gosling and Rachel McAdams, James Garner and Gena Rowlands ",
    imdbScore: "7.8  ★ ★ ★ ★",
    img: "https://m.media-amazon.com/images/M/MV5BZjE0ZjgzMzYtMTAxYi00NGMzLThmZDktNzFlMzA2MWRmYWQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  },
];
const container = document.getElementById("movies");

for (let i = 0; i < movies.length; i++) {
  const movie = movies[i];

  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("h2");
  const releaseDate = document.createElement("p");
  const people = document.createElement("p");
  const score = document.createElement("div");
  const image = document.createElement("img");

  image.src = movie.img;
  title.textContent = movie.name;
  releaseDate.textContent = movie.releaseDate;
  people.textContent = movie.cast;
  score.textContent = movie.imdbScore;

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(releaseDate);
  card.appendChild(people);
  card.appendChild(score);

  container.appendChild(card);
}
