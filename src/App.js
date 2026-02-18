import { useState } from 'react';
import './App.css';
import Card_animated from './components/Card_animated';
import Footerr from './components/Footerr';
import MovieList from './components/MovieList';
import Navbarr from './components/Navbarr';
import SliderList from './components/SliderList';
import 'bootstrap/dist/css/bootstrap.min.css';
import Contact from './components/Contact';
import { Route, Routes } from 'react-router-dom';
import About from './components/About';
import Trailer from './components/Trailer';

function App() {
  const TopBoxOffice = [
    // {
    //   id:1,
    //     name: "Send Help",
    //     poster: "https://horrorbrains.com/wp-content/uploads/2026/01/Send-Help-2026-Horror-Movie-Poster-02.jpg",
    //     rating: "93% Critics / 89% Audience (est)",
    //     genre: "Survival Horror / Thriller",
    //     mainActors: ["Rachel McAdams", "Dylan O'Brien", "Edyll Ismail", "Xavier Samuel"],
    //     info: "Directed by Sam Raimi; survival horror about co-workers stranded on a deserted island after a plane crash. Released Jan 30, 2026. Positive reviews and strong opening weekend. Distributed by 20th Century Studios. Runtime ~115 min. :contentReference[oaicite:1]{index=1}"
    // },
    {
      id: 2,
      name: "Iron Lung",
      poster: "https://img.cnmhstng.com/promohd/2025/md/Iron_Lung748.jpg",
      rating: "Mixed reviews / High audience interest",
      genre: "Sci-Fi Horror",
      mainActors: ["Mark Fischbach", "Caroline Rose Kaplan", "Troy Baker", "Elsie Lovelock"],
      info: "Sci-fi horror adaptation directed by and starring Markiplier (Mark Fischbach) based on the video game; set in a post-apocalyptic future exploring an ocean of blood on a moon. Runtime ~125 min. :contentReference[oaicite:2]{index=2}"
    },
    {
      id: 3,
      name: "Melania",
      poster: "https://i.ytimg.com/vi/8NPkjdsH_Mc/maxresdefault.jpg",
      rating: "Documentary (critically panned)",
      genre: "Documentary / Political",
      mainActors: ["Melania Trump"],
      info: "Documentary film focused on Melania Trump in the 20 days before Donald Trump's 2025 inauguration. Directed/produced by Brett Ratner. Grossed strongly for a documentary but received poor critical reception. Runtime ~104 min. :contentReference[oaicite:3]{index=3}"
    },
    // {id:4,
    //     name: "Zootopia 2",
    //     poster: "https://img.englishcinemaparis.com/-PcuBX127v_6G6O_s81D7iISCYf4sX3pN2dk-WyI-4s/resize:fill:800:450:1:0/gravity:sm/aHR0cHM6Ly9leHBhdGNpbmVtYXByb2QuYmxvYi5jb3JlLndpbmRvd3MubmV0L2ltYWdlcy8zY2RkYWIyZi1iODE4LTQ0MmItYTc2ZS0zNGE4NTE2Y2Y1NWIuanBn.jpg",
    //     rating: "High general audience approval",
    //     genre: "Animated / Family / Adventure",
    //     mainActors: ["Ginnifer Goodwin", "Jason Bateman", "Idris Elba"], // example voice cast
    //     info: "Disney animated sequel; continued strong worldwide box office from late 2025 into Jan 2026. One of the highest-grossing animated films of all time. :contentReference[oaicite:4]{index=4}"
    // },
    // {id:5,
    //     name: "Shelter",
    //     poster: "https://i0.wp.com/teaser-trailer.com/wp-content/uploads/2025/12/Shelter-movie-Her-safety-his-mission.jpg?ssl=1",
    //     rating: "B+ CinemaScore (est)",
    //     genre: "Action Thriller",
    //     mainActors: ["Jason Statham", "Naomi Ackie", "Bill Nighy", "Daniel Mays"],
    //     info: "Action thriller starring Jason Statham as a former government assassin living as a recluse who rescues a young girl—triggering dangerous events. Released Jan 30, 2026. Runtime ~107 min. :contentReference[oaicite:5]{index=5}"
    // }
  ];
  const [movies, setmovies] = useState(
    [
      {
        id: 1,
        title: "The Godfather",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8F9hpABISwNl4sXh8a2lpL-EoQ7EUkDYicQ&s",
        year: 1972,
        genre: "Crime / Drama",
        director: "Francis Ford Coppola",
        mainActors: ["Marlon Brando", "Al Pacino", "James Caan"],
        iconicWhy: "Often considered the greatest film ever made; defined the mafia genre."
        , rating: 3
      },
      {
        id: 2,
        title: "Star Wars: A New Hope",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3shwei3Sd4VFMPkkc7qZOZqR27E_ONyVpIA&s",
        year: 1977,
        genre: "Sci-Fi / Adventure",
        director: "George Lucas",
        mainActors: ["Mark Hamill", "Harrison Ford", "Carrie Fisher"],
        iconicWhy: "Revolutionized special effects and blockbuster cinema."
        , rating: 3
      },
      {
        id: 3,
        title: "Titanic",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-tb3cQDqC8rHhziAFYz-5vhKctwmc_fKXBA&s",
        year: 1997,
        genre: "Romance / Drama",
        director: "James Cameron",
        mainActors: ["Leonardo DiCaprio", "Kate Winslet"],
        iconicWhy: "A global phenomenon with unforgettable music and romance."
        , rating: 2
      },
      {
        id: 4,
        title: "The Dark Knight",
        img: "https://preview.redd.it/whatre-ur-thoughts-on-the-dark-knight-is-it-still-the-v0-z19ndjd7m2ac1.jpeg?auto=webp&s=76033d75fd7e180ef5df3f2112f0a6664bc9413c",
        year: 2008,
        genre: "Action / Crime / Drama",
        director: "Christopher Nolan",
        mainActors: ["Christian Bale", "Heath Ledger"],
        iconicWhy: "Redefined superhero movies with a darker, realistic tone.", rating: 4
      },
      {
        id: 5,
        title: "Pulp Fiction",
        img: "",
        year: 1994,
        genre: "Crime / Drama",
        director: "Quentin Tarantino",
        mainActors: ["John Travolta", "Samuel L. Jackson", "Uma Thurman"],
        iconicWhy: "Non-linear storytelling and legendary dialogue."
      },
      {
        id: 6,
        title: "Forrest Gump",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-dfPkkQlzhX3kv_wn4HKF5vrf82oX6Ds0DQ&s",
        year: 1994,
        genre: "Drama / Comedy",
        director: "Robert Zemeckis",
        mainActors: ["Tom Hanks", "Robin Wright"],
        iconicWhy: "An emotional journey through modern American history.", rating: 1
      },
      {
        id: 7,
        title: "The Matrix",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCmdTjDDA5_lfC0UnUwNRQMRZCmQGcjSNO5w&s",
        year: 1999,
        genre: "Sci-Fi / Action",
        director: "The Wachowskis",
        mainActors: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
        iconicWhy: "Changed action cinema and visual effects forever.", rating: 5
      },
      {
        id: 8,

        title: "Jurassic Park",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGyQHA4cD7r9ieToLXoNDEbhJLIHpe_UQUfg&s",
        year: 1993,
        genre: "Adventure / Sci-Fi",
        director: "Steven Spielberg",
        mainActors: ["Sam Neill", "Laura Dern", "Jeff Goldblum"],
        iconicWhy: "Set new standards for CGI and blockbuster storytelling."
        , rating: 1
      },
      {
        id: 9,

        title: "The Lord of the Rings: The Fellowship of the Ring",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjkwKSVxs6dzPWk_6q60T-udiDiLWjOSPDzw&s",
        year: 2001,
        genre: "Fantasy / Adventure",
        director: "Peter Jackson",
        mainActors: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"],
        iconicWhy: "Epic fantasy brought to life on an unprecedented scale."
        , rating: 5
      },
      {
        id: 10,

        title: "Back to the Future",
        img: "https://m.media-amazon.com/images/M/MV5BMTNlOTRmOTEtMTAyMi00NjFiLTk3NDMtNWI0YzA3ZTZlYjZiXkEyXkFqcGc@._V1_.jpg",
        year: 1985,
        genre: "Sci-Fi / Comedy",
        director: "Robert Zemeckis",
        mainActors: ["Michael J. Fox", "Christopher Lloyd"],
        iconicWhy: "Timeless time-travel story loved by every generation."
        , rating: 5
      }
    ]);

  const [text, settext] = useState("");
  const [rate, setrate] = useState("");

  return (
    <div className="App">
      <Navbarr settext={settext} setrate={setrate} />
      {/* <SliderList TopBoxOffice={TopBoxOffice}/> */}
      <Routes>
        <Route path="/" element={<MovieList movies={movies} setmovies={setmovies} text={text} rate={rate} />} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/trailer/:title" element={<Trailer movies={movies}/>} />

      </Routes>
      {/* <Card_animated /> */}
      <Footerr />
    </div>
  );
}
export default App;

