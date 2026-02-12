import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publication_date: "",
    genre: "",
    description: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (
      !form.title ||
      !form.author ||
      !form.publication_date ||
      !form.genre ||
      !form.description
    ) {
      setError("All fields are required");
      return;
    }

    try {
      await API.post("books/", form);
      alert("✅ Book added successfully!");
      navigate("/");
    } catch (err) {
      console.log(err);
      setError("❌ Failed to add book");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center">Add New Book</h2>

        {/* Error Message */}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            className="form-control mb-3"
            placeholder="Book Title"
            value={form.title}
            onChange={handleChange}
          />

          <input
            name="author"
            className="form-control mb-3"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
          />

          <input
            name="publication_date"
            type="date"
            className="form-control mb-3"
            value={form.publication_date}
            onChange={handleChange}
          />

          <input
            name="genre"
            className="form-control mb-3"
            placeholder="Genre"
            value={form.genre}
            onChange={handleChange}
          />

          <textarea
            name="description"
            className="form-control mb-3"
            placeholder="Description"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />

          <button className="btn btn-success w-100">
            ➕ Add Book
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
