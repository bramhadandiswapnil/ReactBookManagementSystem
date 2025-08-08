import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditBook = () => {
  const [book, setBook] = useState({
    name: '',
    author: '',
  });

  const { id } = useParams();
  const navigate = useNavigate(); 

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const result = await axios.get(`http://localhost:9091/books/${id}`);
        setBook(result.data);
      } catch (error) {
        console.error("Failed to fetch book data:", error);
      }
    };
    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:9091/books/${id}`, book);
      navigate('/'); 
    } catch (error) {
      console.error("Failed to update book:", error);
    }
  };

  return (
    <div className='editBook'>
      <h2>Edit Book</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input type="text" name="name" value={book.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Author:</label>
          <input type="text" name="author" value={book.author} onChange={handleChange} required />
        </div>
        <button type="submit">Update Book</button>
      </form>
    </div>
  );
};

export default EditBook;
