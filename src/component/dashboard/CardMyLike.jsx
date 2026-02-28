/*
 * CardMyLike.jsx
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

const CardMyLike = () => {
  const [likes, setLikes] = useState([]);
  const apiKey = Cookies.get('apiKey');

  useEffect(() => {
    const fetchPeminjaman = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/${Cookies.get('id')}/?user_field_names=true`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          }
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


  return (
<div className="lg:w-2/5 mt-3 lg:mt-0 p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <a href="/dashboard/likes">
        <h5 className="hover:underline mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">My Favorite Books</h5>
    </a>
    <ul className="mb-3 text-xs dark:text-gray-400 flex flex-wrap gap-3">
      {likes.map((item, index) => (
      <li href={`/books/${item.id}`} key={index} className="py-1 rounded-lg  dark:text-white hover:underline">
        {item.value}
      </li>
      ))}
    </ul>
</div>
  );
};

export default CardMyLike;

