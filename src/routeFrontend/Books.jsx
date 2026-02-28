/*
 * Books.jsx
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

const Books = () => {

  const [books, setBooks] = useState([]);
  const [Previous, setPrevious] = useState('');
  const [Next, setNext] = useState('');
  const [url, setUrl] = useState(`${import.meta.env.VITE_API_URL}/311914/?user_field_names=true&size=9&order_by=-_created`);
  const [searchInput, setSearchInput] = useState('');

  const fetchBooks = async () => {
    try {
      const filter = searchInput ? `&search=${searchInput}` : '';
      const response = await fetch(url+filter, {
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
  }, [searchInput, url]);

  const handlePrevious = () => {
    setUrl(Previous);
  }

  const handleNext = () => {
    setUrl(Next);
  }

  const handleSearchInputChange = (event) => {
    setSearchInput(event.target.value);
  };

  return (
    <>
        <Navbar />
    <section className='bg-gray-100 dark:bg-gray-900 p-4'>
            <div className="flex flex-col justify-center max-w-7xl mx-auto py-20">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">List of Books</h1>
                <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">Explore the vast expanse of human knowledge with IndoLibray, providing access to the world's most comprehensive and curated collection of books and resources.</p>
            </div>
            <div className="relative max-w-7xl mx-auto p-2 mb-4 bg-white shadow-md dark:bg-gray-700 rounded-lg">
              <div className="flex flex-col items-center p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                  <h3 className='text-3xl font-bold dark:text-white'>Search</h3>
                <div className="w-full">
                  <form className="flex items-center">
                    <label htmlFor="simple-search" className="sr-only">Search</label>
                    <div className="relative w-full">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg aria-hidden="true" className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <input type="text" id="simple-search" className="w-full p-2 pl-10 text-sm text-gray-800 border border-gray-300 rounded-lg bg-gray-50 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Search"
                      value={searchInput} onChange={handleSearchInputChange} required=""/>
                    </div>
                  </form>
                </div>
              </div>
            </div>
        <div className=" grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {books.map((book) => (
          <div className="bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700" key={book.id}>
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
        ))}
        </div>

        <div className="flex mt-4 max-w-7xl mx-auto p-4 justify-center space-x-3">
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

export default Books