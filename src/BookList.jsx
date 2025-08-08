import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './BookList.css'; 

const BookList = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('http://localhost:9091/books');
      setBooks(response.data);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    }
  };

  const deleteBook = async (id) => {
    try {
      await axios.delete(`http://localhost:9091/books/${id}`);
      fetchBooks(); 
    } catch (error) {
      console.error("Failed to delete book:", error);
    }
  };

  return (
    <div className="book-list">
      <h2>List of all Books</h2>
      <Link to="/add">Add New Book</Link>
      <div className="book-container">
        {books.map((book) => (
          <div key={book.id} className="book-item">
            <div>Name: {book.name}</div>
            <div>Author: {book.author}</div>
            <button onClick={() => deleteBook(book.id)}>Delete</button>
            <Link to={`/edit/${book.id}`}>Edit</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
