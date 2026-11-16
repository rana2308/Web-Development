import './App.css'
import { useState } from 'react'

function App() {
const [name, setName] = useState('')
const [review, setReview] = useState('')
const [rating, setRating] = useState(1)
const [movies, setMovies] = useState([])

function addMovie() {
  if (name.trim() === '') {
    return
  }


  const newMovie = {
    id: crypto.randomUUID(),
    name: name,
    review: review,
    rating: rating
  }

  setMovies([...movies, newMovie])
  setName('')
  setReview('')
  setRating(1)
}

function deleteMovie(id) {
  setMovies(movies.filter((movie) => movie.id !== id))

}
  return (
    <div>
      <h1>Movies Watch List</h1>
      <label>
        Movie name:
        <input
          type="text"
          placeholder="Enter movie name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Review:
        <textarea
          placeholder="Write your review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        ></textarea>
      </label>

      <label>
        Rating:
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
      </label>

      <button type="button" onClick={addMovie}>
        Add movie
      </button>
      {movies.map((movie) => (
        <div key={movie.id}>
          <h2>{movie.name}</h2>
          <p>{movie.review}</p>
          <p>{'⭐'.repeat(movie.rating)}</p>
          <button
            type="button"
            onClick={() => deleteMovie(movie.id)}
          >
            Delete
          </button>
        </div>
      ))}
      <p>Movies added: {movies.length}</p>
    </div>
  )
}

export default App