import {BrowserRouter, Switch, Route} from 'react-router-dom'

import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import SearchMovies from './pages/SearchMovies'
import MovieDetails from './pages/MovieDetails'

import './App.css'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/" component={PopularMovies} />
      <Route exact path="/top-rated" component={TopRatedMovies} />
      <Route exact path="/upcoming" component={UpcomingMovies} />
      <Route exact path="/search/:query" component={SearchMovies} />
      <Route exact path="/movie/:id" component={MovieDetails} />
    </Switch>
  </BrowserRouter>
)

export default App
