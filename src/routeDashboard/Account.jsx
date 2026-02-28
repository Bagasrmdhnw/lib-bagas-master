/*
 * Account.jsx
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

import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

const Account = () => {
  const [dataUser, setDataUser] = useState({
    Name: '',
    Email: '',
    Phone: '',
    Alamat: '',
    image: '',
    banner: ''
  });
  const [profileImage, setProfileImage] = useState(null);
  const [bannerImage, setBannerImage] = useState(null);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDataUser((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { id, files } = e.target;
    if (id === 'file_input_profile') {
      setProfileImage(files[0]);
    } else if (id === 'file_input_banner') {
      setBannerImage(files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let profileImageUrl = dataUser.image;
      let bannerImageUrl = dataUser.banner;

      if (profileImage) {
        const profileImageData = new FormData();
        profileImageData.append('file', profileImage);
        const profileImageResponse = await fetch('https://api.baserow.io/api/user-files/upload-file/', {
          method: 'POST',
          headers: {
            'Authorization': Cookies.get('apiKey'),
          },
          body: profileImageData,
        });
        const profileImageDataResponse = await profileImageResponse.json();
        profileImageUrl = profileImageDataResponse;
      }

      if (bannerImage) {
        const bannerImageData = new FormData();
        bannerImageData.append('file', bannerImage);
        const bannerImageResponse = await fetch('https://api.baserow.io/api/user-files/upload-file/', {
          method: 'POST',
          headers: {
            'Authorization': Cookies.get('apiKey'),
          },
          body: bannerImageData,
        });
        const bannerImageDataResponse = await bannerImageResponse.json();
        bannerImageUrl = bannerImageDataResponse;
      }

      const updateData = {
        Name: dataUser.Name,
        Email: dataUser.Email,
        phone: dataUser.Phone,
        address: dataUser.Alamat,
      };

      if (profileImage) {
        updateData.image = [profileImageUrl];
      }

      if (bannerImage) {
        updateData.banner = [bannerImageUrl];
      }

      const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/${Cookies.get('id')}/?user_field_names=true`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': Cookies.get('apiKey'),
        },
        body: JSON.stringify(updateData),
      });

      if (response.ok) {
        const updatedData = await response.json();
        setDataUser({
          Name: updatedData.Name,
          Email: updatedData.Email,
          Phone: updatedData.Phone,
          Alamat: updatedData.Alamat,
          image: updatedData.image[0]?.url || '',
          banner: updatedData.banner[0]?.url || ''
        });
        Cookies.set('name', updatedData.Name);
        Cookies.set('email', updatedData.Email);
        Cookies.set('address', updatedData.Alamat);
        Cookies.set('image', updatedData.image[0]?.url || '');
        Cookies.set('address', updatedData.address);
        setShowSuccessBanner(true);
      } else {
        const errorData = await response.json();
        console.log(errorData.error || 'Failed to update user data.');
      }
    } catch (error) {
      console.log('Failed to update user data.', error);
    }
  };

  return (
    <section>
      {showSuccessBanner && (
            <div id="sticky-banner" tabIndex="-1" className="fixed top-0 start-0 z-50 flex justify-between w-full p-4 border-b border-gray-200 bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
            <div className="flex items-center mx-auto">
              <p className="flex items-center text-sm font-normal text-blue-500 dark:text-gray-400">
                <span className="inline-flex p-1 me-3 bg-gray-200 rounded-full dark:bg-gray-600 w-6 h-6 items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 19">
                    <path d="M15 1.943v12.114a1 1 0 0 1-1.581.814L8 11V5l5.419-3.871A1 1 0 0 1 15 1.943ZM7 4H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2v5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V4ZM4 17v-5h1v5H4ZM16 5.183v5.634a2.984 2.984 0 0 0 0-5.634Z"/>
                  </svg>
                  <span className="sr-only">Light bulb</span>
                </span>
                <span className=' dark:text-white'>Akun berhasil diubah</span>
              </p>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setShowSuccessBanner(false)}
                type="button"
                className="flex-shrink-0 inline-flex justify-center w-7 h-7 items-center text-gray-400 hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span className="sr-only">Close banner</span>
              </button>
            </div>
          </div>
          )}
      <div className="mb-4 p-6 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
          <h1 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Account Settings</h1>
        </a>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">If you have any issues or questions, please don't hesitate to contact our customer support team for assistance.</p>
      </div>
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
      <div className='mt-20 md:mt-24 block md:flex gap-5'>
        <div className='mb-4'>
          <h2 className='text-lg text-gray-500 dark:text-gray-100 text-nowrap'>Personal Info</h2>
          <p className='text-gray-700 dark:text-gray-400 text-nowrap'>update your personal informations</p>
        </div>
        <div className='w-full'>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="sm:col-span-2">
                <label htmlFor="Name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Nama</label>
                <input
                  type="text"
                  name="Name"
                  id="Name"
                  value={dataUser.Name}
                  onChange={handleInputChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Nama User"
                  required
                />
              </div>
              <div className="w-full">
                <label htmlFor="Email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
                <input
                  type="email"
                  name="Email"
                  id="Email"
                  value={dataUser.Email}
                  onChange={handleInputChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Email User"
                  required
                />
              </div>
              <div className="w-full">
                <label htmlFor="Phone" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Phone</label>
                <input
                  type="text"
                  name="Phone"
                  id="Phone"
                  value={dataUser.Phone}
                  onChange={handleInputChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="097000000"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="Alamat" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Alamat</label>
                <input
                  type="text"
                  name="Alamat"
                  id="Alamat"
                  value={dataUser.Alamat}
                  onChange={handleInputChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="Alamat"
                  required
                />
              </div>
              <div className='sm:col-span-2'>
                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="file_input_profile">Upload Image Profile</label>
                <input
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  id="file_input_profile"
                  type="file"
                  onChange={handleFileChange}
                />
              </div>
              <div className='sm:col-span-2'>
                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="file_input_banner">Upload Banner Profile</label>
                <input
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  id="file_input_banner"
                  type="file"
                  onChange={handleFileChange}
                />
              </div>
            </div>
            <button type="submit" className="inline-flex items-center px-5 py-2.5 mt-4 sm:mt-6 text-sm font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900 hover:bg-blue-800">
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Account;
