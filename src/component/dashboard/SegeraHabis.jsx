/*
 * SegeraHabis.jsx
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
import Cookies from 'js-cookie'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SegeraHabis = () => {

    const [buku, setBuku] = useState([])
    const navigate = useNavigate()
    const apiKey = Cookies.get('apiKey')

    useEffect(() => {
        const fetchBuku = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/?user_field_names=true&size=10&filters={"filter_type":"AND","filters":[{"type":"lower_than","field":"sisaBuku","value":"5"},{"type":"not_equal","field":"sisaBuku","value":"0"}],"groups":[]}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': apiKey,
                    },
                });
                const data = await response.json();
                if (response.ok) {
                    setBuku(data.results);
                } else {
                    console.error(data.error || 'Failed to fetch data');
                }
            } catch (error) {
                console.error('Failed to fetch data', error);
            }
        };
        fetchBuku();
    }, []);

  return (
<div className="w-full lg:mt-0 p-4 bg-white border border-gray-200 rounded-lg shadow sm:p-8 dark:bg-gray-800 dark:border-gray-700 h-auto lg:h-[400px] overflow-y-auto">
    <div className="flex items-center justify-between mb-4">
        <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Segera Habis</h5>
   </div>
   <div className="flow-root">
        <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
            {buku.map(buku => (
                <li className="py-3 sm:py-4 cursor-pointer hover:divide-gray-400 hover:dark:divide-gray-500" key={buku.id} onClick={() => navigate(`/books/${buku.id}`)}>
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <img className="w-8 h-8" src={buku.gambar[0].thumbnails.card_cover.url} alt={buku.visible_name}/>
                        </div>
                        <div className="flex-1 min-w-0 ms-4">
                            <p className="text-sm font-medium text-gray-900 truncate dark:text-white">
                                {buku.title}
                            </p>
                            <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                                {buku.author}
                            </p>
                        </div>
                        <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                            {buku.stock}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
   </div>
</div>

  )
}

export default SegeraHabis