import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookList from './BookList';
import AddBook from './AddBook';
import EditBook from './EditStudent';
import './App.css';

const App = () => {

  return (
    <>
      <h1 style={{textAlign:'center'}}><a href="https://github.com/bramhadandiswapnil" style={{ color: 'inherit', textDecoration: 'none' }}>Swapnil's</a> Books Management System</h1>
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<BookList />} exact />
          <Route path="/add" element={<AddBook />} />
          <Route path="/edit/:id" element={<EditBook />} />
        </Routes>
      </div>
    </Router>
    </>
  );
}

export default App;