/*
 * ListUsers.jsx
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

const ListUsers = () => {
  const [user, setUser] = useState([]);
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
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/?user_field_names=true&size=${itemsPerPage}&page=${skip}&order_by=role${filter}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setUser(data.results);
        } else {
          setError(data.error || 'Failed to fetch user.');
        }
      } catch (error) {
        setError('Failed to fetch user.');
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
                    Image
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Email
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Address
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Role
                  </th>
                </tr>
              </thead>
              <tbody>
                {error && (
                  <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td colSpan="7" className="px-6 py-4 font-medium text-red-600 dark:text-red-400">
                      {error}
                    </td>
                  </tr>
                )}
                {!error && user.length === 0 && (
                  <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td colSpan="7" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      Loading...
                    </td>
                  </tr>
                )}
                {user.map((book) => {
                  const { image, Name, Email, address, role } = book;
                  return (
                    <tr key={book.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                      <td className="px-6 py-4">
                        {image && image.length > 0 ? <img src={image[0]?.thumbnails?.small?.url} alt={Name} className="w-10 h-10 object-cover rounded-full" /> : null}
                      </td>
                      <td className="px-6 py-4">
                        {Name}
                      </td>
                      <td className="px-6 py-4">
                        {Email}
                      </td>
                      <td className="px-6 py-4">
                        {address}
                      </td>
                      <td className="px-6 py-4">
                        {role?.value ?? ''}
                      </td>
                    </tr>
                  );
                })}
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

export default ListUsers;

