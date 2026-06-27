import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

import Navbar from '../../components/Navbar'
import MovieCard from '../../components/MovieCard'

import './index.css'

const API_KEY = 'YOUR_API_KEY'

const SearchMovies = () => {
  const {query} = useParams()
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const getMovies = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`,
      )

      const data = await response.json()
      setMovies(data.results)
    }

    getMovies()
  }, [query])

  return (
    <>
      <Navbar />

      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  )
}

export default SearchMovies
