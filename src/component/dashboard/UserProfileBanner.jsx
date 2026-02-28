/*
 * UserProfileBanner.jsx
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

const UserProfileBanner = () => {
    const [dataUser, setDataUser] = useState({
        Name: '',
        Email: '',
        Phone: '',
        Alamat: '',
        image: '',
        banner: ''
      });

    const apiKey = Cookies.get('apiKey')

    useEffect(() => {
        if (!dataUser.Name) {
          accessdata();
        }
      }, [dataUser]);

      const accessdata = async () => {
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/${Cookies.get('id')}/?user_field_names=true`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': Cookies.get('apiKey'),
            },
          });
          const data = await response.json();
          if (response.ok) {
            setDataUser({
              Name: data.Name,
              Email: data.Email,
              Phone: data.phone,
              Alamat: data.address,
              image: data.image[0]?.url || '',
              banner: data.banner[0]?.url || ''
            });
          } else {
            console.log(data.error);
          }
        } catch (error) {
          console.log(error);
        }
      };

  return (
    <div className='mb-4 p-6 h-36 md:h-52 bg-cover bg-center lg:bg-top bg-no-repeat bg-white rounded-lg shadow dark:bg-gray-800 relative' style={{ backgroundImage: `url(${dataUser.banner})` }}>
        <div className='absolute top-2 right-2'>
          <p className='text-white bg-blue-500 w-fit px-2 py-1 text-sm font-semibold rounded-lg'>{Cookies.get('role')}</p>
        </div>
        <div className='absolute -bottom-14 md:-bottom-16 flex'>
          <div className='w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-white overflow-hidden dark:border-gray-400'>
            <img src={dataUser.image} alt={`profile_${dataUser.Name}`} />
          </div>
          <div className='ml-4 flex flex-col justify-end'>
            <h2 className='text-2xl md:text-4xl font-bold text-gray-900 dark:text-white'>{dataUser.Name}</h2>
            <p className='text-gray-700 dark:text-gray-400 text-sm'>{dataUser.Email}</p>
          </div>
        </div>
      </div>
  )
}

export default UserProfileBanner