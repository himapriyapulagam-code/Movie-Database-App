import {useEffect, useState} from 'react'

import Navbar from '../../components/Navbar'
import MovieCard from '../../components/MovieCard'
import Pagination from '../../components/Pagination'

import './index.css'

const API_KEY = 'YOUR_API_KEY'

const TopRatedMovies = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    const getMovies = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&page=${page}`,
      )

      const data = await response.json()
      setMovies(data.results)
    }

    getMovies()
  }, [page])

  return (
    <>
      <Navbar />

      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <Pagination page={page} setPage={setPage} />
    </>
  )
}

export default TopRatedMovies
