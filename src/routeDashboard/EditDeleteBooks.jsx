/*
 * EditDeleteBooks.jsx
 * Copyright (C) 2024  Ari Bagas
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

const EditDeleteBooks = () => {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');
  const [skip, setSkip] = useState(1);
  const [itemsPerPage] = useState(10); // Set the number of items per page
  const [searchInput, setSearchInput] = useState(''); // State for search input

  const navigate = useNavigate();

  useEffect(() => {
    const apiKey = Cookies.get('apiKey');

    if (!apiKey) {
      navigate('/login');
    }

    const fetchBooks = async () => {
      try {
        const filter = searchInput ? `&search=${searchInput}` : '';
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/?user_field_names=true&size=${itemsPerPage}&page=${skip}${filter}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setBooks(data.results);
        } else {
          setError(data.error || 'Failed to fetch books.');
        }
      } catch (error) {
        setError('Failed to fetch books.');
      }
    };

    fetchBooks();
  }, [skip, itemsPerPage, searchInput, navigate]);

  const handlePrevious = () => {
    setSkip((prevSkip) => Math.max(prevSkip - 1, 1));
  };

  const handleNext = () => {
    setSkip((prevSkip) => prevSkip + 1);
  };

  const handleSearchInputChange = (event) => {
    setSearchInput(event.target.value);
    setSkip(1);
  };

  const handleDelete = async (id) => {
    const apiKey = Cookies.get('apiKey');
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/${id}/?user_field_names=true`, {
        method: 'DELETE',
        headers: {
          'Authorization': apiKey,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete book');
      }

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    } catch (error) {
      setError('Failed to delete book');
    }
  };

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="w-full">
          <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg">
            <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
              <div className="w-full md:w-1/2">
                <form className="flex items-center">
                  <label htmlFor="simple-search" className="sr-only">Search</label>
                  <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <svg aria-hidden="true" className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="simple-search"
                      className="block w-full p-2 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      placeholder="Search"
                      value={searchInput}
                      onChange={handleSearchInputChange}
                      required
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="relative overflow-x-auto mt-4">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Title
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Cover
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Author
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Publisher
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Pages
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Tahun
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Stock
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {error && (
                  <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td colSpan="8" className="px-6 py-4 font-medium text-red-600 dark:text-red-400">
                      {error}
                    </td>
                  </tr>
                )}
                {!error && books.length === 0 && (
                  <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td colSpan="8" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      Loading...
                    </td>
                  </tr>
                )}
                {books.map((book) => (
                  <tr key={book.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      {book.title}
                    </th>
                    <td className="px-6 py-4">
                      <img src={book.gambar[0]?.thumbnails?.small?.url} alt={book.title} className="w-10 h-10 object-cover" />
                    </td>
                    <td className="px-6 py-4">
                      {book.author}
                    </td>
                    <td className="px-6 py-4">
                      {book.publisher}
                    </td>
                    <td className="px-6 py-4">
                      {book.pages}
                    </td>
                    <td className="px-6 py-4">
                      {book.tahun}
                    </td>
                    <td className="px-6 py-4">
                      {book.stock}
                    </td>
                    <td className="px-6 py-4 flex items-center justify-center">
                      <a href={`/dashboard/edit-books/${book.id}`} className="font-medium text-blue-600 dark:text-blue-500 hover:underline mt-2">
                      <svg className="" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M11.32 6.176H5c-1.105 0-2 .949-2 2.118v10.588C3 20.052 3.895 21 5 21h11c1.105 0 2-.948 2-2.118v-7.75l-3.914 4.144A2.46 2.46 0 0 1 12.81 16l-2.681.568c-1.75.37-3.292-1.263-2.942-3.115l.536-2.839c.097-.512.335-.983.684-1.352l2.914-3.086Z" clipRule="evenodd"/>
                        <path fillRule="evenodd" d="M19.846 4.318a2.148 2.148 0 0 0-.437-.692 2.014 2.014 0 0 0-.654-.463 1.92 1.92 0 0 0-1.544 0 2.014 2.014 0 0 0-.654.463l-.546.578 2.852 3.02.546-.579a2.14 2.14 0 0 0 .437-.692 2.244 2.244 0 0 0 0-1.635ZM17.45 8.721 14.597 5.7 9.82 10.76a.54.54 0 0 0-.137.27l-.536 2.84c-.07.37.239.696.588.622l2.682-.567a.492.492 0 0 0 .255-.145l4.778-5.06Z" clipRule="evenodd"/>
                      </svg>
                      </a>
                      <button onClick={() => handleDelete(book.id)} className="font-medium text-red-600 dark:text-red-500 hover:underline mt-2 ml-4">
                      <svg className="" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z" clipRule="evenodd"/>
                      </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex w-full items-center justify-between mt-4">
              <button 
                onClick={handlePrevious} 
                className="flex items-center justify-center px-4 h-10 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                disabled={skip === 1}
              >
                Previous
              </button>

              <button 
                onClick={handleNext} 
                className="flex items-center justify-center px-4 h-10 ml-3 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default EditDeleteBooks;
