import { useEffect, useState } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`books/${id}/`);
        setBook(res.data);
      } catch {
        alert("Error loading book");
      }
    };

    fetchBook();
  }, [id]);


  const deleteBook = async () => {
    if (!window.confirm("Delete this book?")) return;

    try {
      await API.delete(`books/${id}/`);
      alert("Book deleted");
      navigate("/");
    } catch {
      alert("Delete failed");
    }
  };

  if (!book) return <p>Loading...</p>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Date: {book.publication_date}</p>
      <p>{book.description}</p>

      <button onClick={() => navigate(`/edit-book/${id}`)}>
        Edit
      </button>

      <button onClick={deleteBook} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </div>
  );
}

export default BookDetails;
