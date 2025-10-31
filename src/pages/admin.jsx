import { useState } from "react"
import genresData from "../utils/genres"
import authorsData from "../utils/authors"

export default function Admin() {
  const [genres, setGenres] = useState(genresData)
  const [authors, setAuthors] = useState(authorsData)

  const [newGenre, setNewGenre] = useState("")
  const [newAuthor, setNewAuthor] = useState({ name: "", country: "" })

  const handleAddGenre = (e) => {
    e.preventDefault()
    if (!newGenre.trim()) return
    const newItem = { id: genres.length + 1, name: newGenre }
    setGenres([...genres, newItem])
    setNewGenre("")
  }

  const handleAddAuthor = (e) => {
    e.preventDefault()
    if (!newAuthor.name.trim() || !newAuthor.country.trim()) return
    const newItem = { id: authors.length + 1, ...newAuthor }
    setAuthors([...authors, newItem])
    setNewAuthor({ name: "", country: "" })
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Admin Panel</h2>

      {/* Genre Section */}
      <div className="mb-5">
        <h4>Genre</h4>
        <form onSubmit={handleAddGenre} className="mb-3">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Tambah genre baru..."
              value={newGenre}
              onChange={(e) => setNewGenre(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Tambah</button>
          </div>
        </form>
        <ul className="list-group">
          {genres.map((g) => (
            <li key={g.id} className="list-group-item">{g.name}</li>
          ))}
        </ul>
      </div>

      {/* Author Section */}
      <div>
        <h4>Author</h4>
        <form onSubmit={handleAddAuthor} className="mb-3">
          <div className="row g-2">
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Nama author"
                value={newAuthor.name}
                onChange={(e) => setNewAuthor({ ...newAuthor, name: e.target.value })}
              />
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Asal negara"
                value={newAuthor.country}
                onChange={(e) => setNewAuthor({ ...newAuthor, country: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">Tambah</button>
            </div>
          </div>
        </form>

        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Negara</th>
            </tr>
          </thead>
          <tbody>
            {authors.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
