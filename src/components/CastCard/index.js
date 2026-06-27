import './index.css'

const CastCard = ({cast}) => {
  const {original_name, character, profile_path} = cast

  return (
    <div className="cast-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${profile_path}`}
        alt={original_name}
        className="cast-image"
      />
      <h3>{original_name}</h3>
      <p>{character}</p>
    </div>
  )
}

export default CastCard
