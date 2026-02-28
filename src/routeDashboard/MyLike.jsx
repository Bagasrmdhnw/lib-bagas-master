/*
 * MyLike.jsx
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

const MyLike = () => {
  const [likes, setLikes] = useState([]);
  const [selectedLikes, setSelectedLikes] = useState(null);
  const [openView, setOpenView] = useState(false);
  const apiKey = Cookies.get('apiKey');

  useEffect(() => {
    const fetchPeminjaman = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/${Cookies.get('id')}/?user_field_names=true`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          },
        });
        const data = await response.json();
        if (response.ok) {
          setLikes(data.like_buku);
        } else {
          console.error(data.error || 'Failed to fetch data');
        }
      } catch (error) {
        console.error('Failed to fetch data', error);
      }
    };

    fetchPeminjaman();
  }, [apiKey]);

  const viewDetail = async (id) => {
    setOpenView(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/${id}/?user_field_names=true`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': apiKey,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setSelectedLikes(data);
      } else {
        console.error(data.error || 'Failed to fetch data');
      }
    } catch (error) {
      console.error('Failed to fetch data', error);
    }
  };

  return (
    <section className={``}>
      <div id="deleteModal" tabIndex="-1" aria-hidden="true" className={`${openView ? '' : 'hidden'} overflow-y-auto overflow-x-hidden fixed flex top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-full max-h-full bg-black bg-opacity-50 backdrop-blur-sm`}>
        <div className="relative p-4 w-full max-w-md h-full md:h-auto ">
            <div className="relative p-4 text-center bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
                <button type="button" onClick={() => setOpenView(false)} className="text-gray-400 absolute top-2.5 right-2.5 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-toggle="deleteModal">
                    <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    <span className="sr-only">Close modal</span>
                </button>
                <p className="mb-4 text-gray-500 dark:text-gray-300">Detail buku yang kamu suka</p>
                <table className='w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400'>
                  {selectedLikes && (
                    <>
                    <tr class="border-b border-t border-gray-200 dark:border-gray-700">
                        <th colSpan={2} class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50 dark:text-white dark:bg-gray-800">
                            <img src={selectedLikes.gambar[0].url} alt={selectedLikes.gambar[0].visible_name} className='w-44 h-auto'/>
                        </th>
                    </tr>
                    <tr class="border-b border-t border-gray-200 dark:border-gray-700">
                        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50 dark:text-white dark:bg-gray-800">
                            Judul Buku
                        </th>
                        <td class="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                            <a href={`/books/${selectedLikes.id}`} className='hover:underline font-semibold'>
                            {selectedLikes.title}
                            </a>
                        </td>
                    </tr>
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50 dark:text-white dark:bg-gray-800">
                            Author
                        </th>
                        <td class="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                            {selectedLikes.author}
                        </td>
                    </tr>
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap bg-gray-50 dark:text-white dark:bg-gray-800">
                            Publisher
                        </th>
                        <td class="px-6 py-4 bg-gray-50 dark:bg-gray-800">
                            {selectedLikes.publisher}
                        </td>
                    </tr>
                    </>
                  )}
                </table>
            </div>
        </div>
      </div>
      <div className="mb-4 p-6 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
          <h1 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">My Likes</h1>
        </a>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Dengan adanya riwayat ini, anggota dapat dengan mudah melacak buku yang telah di sukai dan memastikan kepatuhan terhadap kebijakan dan peraturan yang berlaku.</p>
      </div>


      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr className="text-left text-gray-600 dark:text-gray-400">
              <th className="py-3 px-4 font-semibold">Judul Buku</th>
              <th className="py-3 px-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 dark:text-gray-400 divide-y divide-gray-200 dark:divide-gray-700">
            {likes.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                <td className="py-3 px-4">{item.value}</td>
                <td className="py-3 px-4">
                  <button
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                    onClick={() => viewDetail(item.id)}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default MyLike;

