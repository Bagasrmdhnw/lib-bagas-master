/*
 * NewBooks.jsx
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

const NewBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/?user_field_names=true&size=4&order_by=-_created`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': import.meta.env.VITE_API_KEY_ANGGOTA
          },
        });
        const data = await response.json();
        setBooks(data.results);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBooks();
  }, []);

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center mb-8 lg:mb-16">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">Discover Our Latest Arrivals!</h2>
          <p className="font-light text-gray-500 lg:mb-16 sm:text-xl dark:text-gray-400">
            Dive into our new collection of books, featuring the latest and greatest in fiction, non-fiction, and everything in between. Come explore the fresh additions to our library and find your next great read!
          </p>
        </div>
        <div className="grid gap-8 mb-6 lg:mb-16 md:grid-cols-2">
          {books.map((book) => (
            <div key={book.id} className="items-center bg-gray-50 rounded-lg shadow sm:flex dark:bg-gray-800 dark:border-gray-700">
              <a href={`/books/${book.id}`}>
                <img className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-56 md:rounded-none md:rounded-s-lg" src={book.gambar[0].url} alt={book.title} width={200} height={400}/>
              </a>
              <div className="p-5">
                <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white hover:underline">
                  <a href={`/books/${book.id}`}>{book.title}</a>
                </h3>
                <span className="text-gray-500 dark:text-gray-400">{book.author}</span>
                <p className="mb-4 text-sm font-light text-gray-500 dark:text-gray-400">{book.publisher}</p>
                <div className="flex flex-wrap">
                  {book.tags.map((tag, index) => (
                    <a href={`/search/${tag.value}`} key={index}>
                    <span  className="bg-gray-200 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300 mb-2">
                      {tag.value}
                    </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewBooks;
