import { useEffect, useState } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    publication_date: "",
    genre: "",
    description: "",
  });

  useEffect(() => {
    const fetchBook = async () => {
      const res = await API.get(`books/${id}/`);
      setForm(res.data);
    };

    fetchBook();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`books/${id}/`, form);
      alert("Book updated!");
      navigate(`/book/${id}`);
    } catch {
      alert("Update failed");
    }
  };

  return (
    <div>
      <h2>Edit Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <br /><br />

        <input
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />
        <br /><br />

        <input
          type="date"
          value={form.publication_date}
          onChange={(e) =>
            setForm({ ...form, publication_date: e.target.value })
          }
        />
        <br /><br />

        <input
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
        />
        <br /><br />

        <textarea
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        <br /><br />

        <button>Update</button>
      </form>
    </div>
  );
}

export default EditBook;
