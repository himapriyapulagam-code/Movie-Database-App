import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

import Navbar from '../../components/Navbar'
import CastCard from '../../components/CastCard'

import './index.css'

const API_KEY = 'YOUR_API_KEY'

const MovieDetails = () => {
  const {id} = useParams()

  const [movie, setMovie] = useState({})
  const [cast, setCast] = useState([])

  useEffect(() => {
    const getMovieDetails = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`,
      )

      const data = await response.json()
      setMovie(data)
    }

    const getCastDetails = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`,
      )

      const data = await response.json()
      setCast(data.cast)
    }

    getMovieDetails()
    getCastDetails()
  }, [id])

  return (
    <>
      <Navbar />

      <div className="movie-details">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="movie-poster"
        />

        <div>
          <h1>{movie.title}</h1>
          <p>⭐ {movie.vote_average}</p>
          <p>{movie.runtime} mins</p>
          <p>{movie.release_date}</p>
          <p>{movie.overview}</p>
        </div>
      </div>

      <h2 className="cast-heading">Cast</h2>

      <div className="cast-grid">
        {cast.map(each => (
          <CastCard key={each.id} cast={each} />
        ))}
      </div>
    </>
  )
}

export default MovieDetails
