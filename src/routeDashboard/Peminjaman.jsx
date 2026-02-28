/*
 * Peminjaman.jsx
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

const Peminjaman = () => {
  const [peminjaman, setPeminjaman] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [error, setError] = useState(null);
  const [itemsPerPage] = useState(5); // Set the number of items per page
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const apiKey = Cookies.get('apiKey');

  const fetchPeminjaman = async () => {
    try {
      const filter = searchInput ? `&search=${searchInput}` : '';
      const response = await fetch(`${import.meta.env.VITE_API_URL}/313420/?user_field_names=true&size=${itemsPerPage}&order_by=-Created_on&page=${page}${filter}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': apiKey,
        },
      });

      const data = await response.json();
      
      if (response.ok) {
        setPeminjaman(data.results);
        setTotalItems(data.count); 
        setTotalPages(Math.ceil(data.total / itemsPerPage));
      } else {
        setError(data.error || 'Failed to fetch data.');
      }
    } catch (error) {
      setError('Failed to fetch data.');
    }
  };

  useEffect(() => {
    fetchPeminjaman();
  }, [page, searchInput, itemsPerPage]);

  const handleSearchInputChange = (event) => {
    setSearchInput(event.target.value);
    setPage(1);
  };

  const handlePrevious = () => {
    setPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handleNext = () => {
    setPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const handleAction = async (id, currentStatus, idBuku) => {
    try {
      const newStatus = !currentStatus; // Toggle status
      if (newStatus) {
        await fetch(`${import.meta.env.VITE_API_URL}/313420/${id}/?user_field_names=true`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          },
          body: JSON.stringify({ 
            acc: newStatus,
            buku: [idBuku],
          }),
        });
      } else {
        await fetch(`${import.meta.env.VITE_API_URL}/313420/${id}/?user_field_names=true`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          },
          body: JSON.stringify({ 
            acc: newStatus,
            buku: [],
          }),
        });
      }

      fetchPeminjaman();
      if (response.ok) {
        // If the update was successful, fetch the updated data
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to update status.');
      }
    } catch (error) {
      setError('Failed to update status.');
    }
  };

  return (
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
                <th scope="col" className="px-6 py-3">Nama Peminjam</th>
                <th scope="col" className="px-6 py-3">Buku</th>
                <th scope="col" className="px-6 py-3">Tanggal Peminjaman</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {!error && peminjaman.length === 0 && (
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  <td colSpan="5" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">Loading...</td>
                </tr>
              )}
              {peminjaman.map((item) => (
                <tr key={item.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                  <td className="px-6 py-4">{item.user[0].value}</td>
                  <td className="px-6 py-4">{item.judulBuku[0].value}</td>
                  <td className="px-6 py-4">{item.Created_on}</td>
                  <td className="px-6 py-4">{item.status}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleAction(item.id, item.acc, item.judulBuku[0].id)}
                      className="text-blue-600 dark:text-blue-600 hover:text-blue-800 dark:hover:text-blue-800"
                    >
                      {item.acc ? 'Pengembalian' : 'Peminjaman'}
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
              disabled={page === 1}
            >
              Previous
            </button>
            <button 
              onClick={handleNext} 
              className="flex items-center justify-center px-4 h-10 ml-3 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Peminjaman;
