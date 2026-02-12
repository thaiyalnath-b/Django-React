import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Books() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch books with pagination
  const fetchBooks = async (pageNumber = 1) => {
    try {
      setLoading(true);

      const res = await API.get(`books/?page=${pageNumber}`);

      // Django REST pagination response
      setBooks(res.data.results);
      setNextPage(res.data.next);
      setPrevPage(res.data.previous);
      setPage(pageNumber);
    } catch (err) {
      console.log("Error fetching books:", err);
      alert("Error loading books");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete book
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;

    try {
      await API.delete(`books/${id}/`);
      fetchBooks(page); // reload current page
    } catch (err) {
      alert("Delete failed");
    }
  };

  // Load books when page changes
  useEffect(() => {
    fetchBooks(page);
  }, [page]);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">📚 Books</h2>

      {/* Loading message */}
      {loading && <p>Loading books...</p>}

      {/* No books message */}
      {!loading && books.length === 0 && <p>No books found.</p>}

      <div className="row">
        {books.map((book) => (
          <div key={book.id} className="col-md-4 mb-3">
            <div className="card p-3 shadow">
              <h5>
                <Link to={`/book/${book.id}`}>{book.title}</Link>
              </h5>

              <p>Author: {book.author}</p>

              <div>
                <Link
                  className="btn btn-primary btn-sm me-2"
                  to={`/edit-book/${book.id}`}
                >
                  Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Pagination Controls */}
      <div className="mt-4">
        <button
          className="btn btn-secondary me-2"
          disabled={!prevPage}
          onClick={() => setPage(page - 1)}
        >
          ← Previous
        </button>

        <span className="me-2">Page {page}</span>

        <button
          className="btn btn-secondary"
          disabled={!nextPage}
          onClick={() => setPage(page + 1)}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Books;
