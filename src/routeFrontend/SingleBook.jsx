/*
 * SingleBook.jsx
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

import React from 'react';
import Navbar from '../component/Navbar';
import Footer from './Footer';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Cookies from 'js-cookie';

const SingleBook = () => {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [likeBooks, setLikeBooks] = useState([]);
  const [habis, setHabis] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/${bookId}/?user_field_names=true`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': import.meta.env.VITE_API_KEY_ANGGOTA,
          },
        });
        const data = await response.json();
        setBook(data);
        if (parseInt(data.sisaBuku) === 0) {
          setHabis(true);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchBook();
  }, [bookId]);

  const handleAddToFavorites = async () => {
    const rowId = Cookies.get('id');

    if (!rowId) {
      window.location.href = '/login';
      return;
    }

    try {
      const getResponse = await fetch(`${import.meta.env.VITE_API_URL}/311980/${rowId}/?user_field_names=true`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': import.meta.env.VITE_API_KEY_ANGGOTA,
        },
      });

      const userData = await getResponse.json();
      const likeBookIds = userData.like_buku.map((book) => parseInt(book.id)) || [];

      if (likeBookIds.includes(parseInt(bookId))) {
        alert('Book is already in favorites!');
        return;
      }

      const updatedLikeBooks = [
        ...likeBookIds,
        parseInt(bookId)
      ];

      const postResponse = await fetch(`${import.meta.env.VITE_API_URL}/311980/${rowId}/?user_field_names=true`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': import.meta.env.VITE_API_KEY_ANGGOTA,
        },
        body: JSON.stringify({ like_buku: updatedLikeBooks }),
      });

      if (postResponse.ok) {
        setLikeBooks(updatedLikeBooks);
        alert('Book added to favorites!');
      } else {
        console.error('Failed to update favorite books');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleBorrowBook = async () => {
    const rowId = Cookies.get('id');
    if (!rowId) {
      window.location.href = '/login';
      return;
    }
    try {
      const postResponse = await fetch(`${import.meta.env.VITE_API_URL}/313420/?user_field_names=true`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': import.meta.env.VITE_API_KEY_ANGGOTA,
        },
        body: JSON.stringify({ 
          user: [parseInt(rowId)],
          buku: [parseInt(bookId)],
          judulBuku: [parseInt(bookId)],
          acc: true
        }),
      });
      if (postResponse.ok) {
        alert('Book borrowed successfully!');
      } else {
        console.error('Failed to borrow book');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />
      <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
        <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
            <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
              <img className="w-full" src={book?.gambar[0].url} alt="" />
            </div>

            <div className="mt-6 sm:mt-8 lg:mt-0">
              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl dark:text-white">
                {book?.title}
              </h1>

              <div className="mt-6 sm:gap-4 sm:items-center sm:flex sm:mt-8">
                <button
                  onClick={handleAddToFavorites}
                  className="flex items-center justify-center py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                >
                  <svg
                    className="w-5 h-5 -ms-2 me-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12.01 6.001C6.5 1 1 8 5.782 13.001L12.011 20l6.23-7C23 8 17.5 1 12.01 6.002Z"
                    />
                  </svg>
                  Add to favorites
                </button>
                {!habis ? (
                  <button
                  onClick={handleBorrowBook}
                  title=""
                  className="text-white mt-4 sm:mt-0 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 flex items-center justify-center"
                  role="button"
                  >
                  <svg className="w-5 h-5 -ms-2 me-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M6 2a2 2 0 0 0-2 2v15a3 3 0 0 0 3 3h12a1 1 0 1 0 0-2h-2v-2h2a1 1 0 0 0 1-1V4a2 2 0 0 0-2-2h-8v16h5v2H7a1 1 0 1 1 0-2h1V2H6Z" clipRule="evenodd"/>
                  </svg>
                    Borrow this book
                  </button>
                ):(
                  <button
                  title=""
                  className="text-white mt-4 sm:mt-0 bg-red-700 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-red-600 flex items-center justify-center"
                  role="button"
                  disabled
                  >
                    There is'nt enough stock
                  </button>
                )}
                
              </div>

              <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />
              <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                      <th scope="col" className="px-6 py-3">
                        Details
                      </th>
                      <th scope="col" className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        Author
                      </th>
                      <td className="px-6 py-4">{book?.author}</td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        Publisher
                      </th>
                      <td className="px-6 py-4">{book?.publisher}</td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        Tahun Terbit
                      </th>
                      <td className="px-6 py-4">{book?.tahun}</td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        Jumlah Halaman
                      </th>
                      <td className="px-6 py-4">{book?.pages} hal</td>
                    </tr>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        Tags
                      </th>
                      <td className="px-6 py-4">
                        {book?.tags.map((tag, index) => (
                            <a href={`/search/${tag.value}`} key={index}>
                          <span
                            className="bg-gray-200 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-gray-700 dark:text-gray-300"
                          >
                            {tag.value}
                          </span>
                          </a>
                        ))}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />

              <div className="mb-6 text-gray-500 dark:text-gray-400" dangerouslySetInnerHTML={{ __html: book?.deskripsi }}></div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default SingleBook;
