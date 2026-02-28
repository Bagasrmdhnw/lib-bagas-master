/*
 * SearchBooks.jsx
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

import React from 'react'
import Navbar from '../component/Navbar'
import Footer from './Footer'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const SearchBooks = () => {

  const { value } = useParams();

  const [books, setBooks] = useState([]);
  const [Previous, setPrevious] = useState('');
  const [Next, setNext] = useState('');
  const [url, setUrl] = useState(`${import.meta.env.VITE_API_URL}/311914/?user_field_names=true&size=9&order_by=-_created&search=${value}`);

  const fetchBooks = async () => {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': import.meta.env.VITE_API_KEY_ANGGOTA
        },
      });
      const data = await response.json();
      setBooks(data.results);
      setPrevious(data.previous ? data.previous.replace('http', 'https') : data.previous);
      setNext(data.next ? data.next.replace('http', 'https') : data.next);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [url]);

  const handlePrevious = () => {
    setUrl(Previous);
  }

  const handleNext = () => {
    setUrl(Next);
  }



  return (
    <>
        <Navbar />
    <section className='bg-gray-100 dark:bg-gray-900'>
            <div className="flex flex-col justify-center max-w-7xl mx-auto py-20">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">Search of {value}</h1>
                <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">Explore the vast expanse of human knowledge with IndoLibray, providing access to the world's most comprehensive and curated collection of books and resources.</p>
            </div>
            
        <div className="px-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {books.map((book) => (
          <>
          <div className="bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
              <a href={`/books/${book.id}`}>
                  <img className="rounded-t-lg" src={book.gambar[0].url} alt={book.gambar[0].visible_name} />
              </a>
              <div className="p-5">
                  <a href={`/books/${book.id}`}>
                      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white hover:underline">{book.title}</h5>
                  </a>
                  <div className="mb-3 font-normal text-gray-700 dark:text-gray-400" dangerouslySetInnerHTML={{__html: book.deskripsi.slice(0, 80) + '...'}}>
                  </div>
                  <a href={`/books/${book.id}`} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                      Read more
                      <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
                      </svg>
                  </a>
              </div>
          </div>
          
          </>
        ))}
        </div>

        <div class="flex mt-4 max-w-7xl mx-auto p-4 justify-center space-x-3">
            <button onClick={handlePrevious} className="flex items-center justify-center px-3 h-8 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white" disabled={Previous === null}>
              Previous
            </button>

            <button onClick={handleNext} className="flex items-center justify-center px-3 h-8 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
              Next
            </button>
          </div>

    </section>
    <Footer />
    </>
  )
}

export default SearchBooks