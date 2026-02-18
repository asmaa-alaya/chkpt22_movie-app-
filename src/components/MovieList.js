import React from 'react'
import AddMovie from './AddMovie'
import MovieCard from './MovieCard'

function MovieList({ movies, setmovies, text, rate }) {
  return (
    <>
      <h1 className='iconicMoviesTitle'> The most iconic movies in history</h1>
      
      <div className='addmovie'>
        <AddMovie movies={movies} setmovies={setmovies} />
      </div>
      <div className='movielist'>
        {movies.filter((el) => el.title.toLowerCase().includes(text.toLowerCase()) && el.rating >= rate).map((el) => <MovieCard el={el} />).reverse()}
      </div>
    </>
  )
}

export default MovieList