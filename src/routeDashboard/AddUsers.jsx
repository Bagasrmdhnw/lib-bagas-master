/*
 * AddUsers.jsx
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

import React, { useState } from 'react';
import Cookies from 'js-cookie';

const AddUser = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    image: null,
    name: '',
    email: '',
    address: '',
    role: { id: '', value: '' },
    password: '',
    confirmPassword: ''
  });
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prevFormData) => ({ ...prevFormData, image: file }));
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    let roleData = {};
    switch (selectedRole) {
      case 'Admin':
        roleData = 1706654;
        break;
      case 'Pustakawan':
        roleData = 1706655;
        break;
      case 'Anggota':
        roleData = 1706656;
        break;
      default:
        roleData = null;
        break;
    }
    setFormData((prevFormData) => ({ ...prevFormData, role: roleData }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      setError('');
      if (formData.image) {
        const formDataPayload = new FormData();
        formDataPayload.append('file', formData.image);

        const uploadUrl = 'https://api.baserow.io/api/user-files/upload-file/';
        const uploadResponse = await fetch(uploadUrl, {
          method: 'POST',
          headers: {
            Authorization: Cookies.get('apiKey'),
          },
          body: formDataPayload,
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload image');
        }

        const uploadResult = await uploadResponse.json();
        setImage(uploadResult);
      }

      const postData = {
        image: [image],
        Name: formData.name,
        Email: formData.email,
        address: formData.address,
        role: parseInt(formData.role),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      };

      const apiEndpoint = `${import.meta.env.VITE_API_URL}/311980/?user_field_names=true`;
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: Cookies.get('apiKey'),
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error('Failed to add user');
      }

      const data = await response.json();

      // Reset 
      setFormData({
        image: null,
        name: '',
        email: '',
        address: '',
        role: { id: '', value: '' },
        password: '',
        confirmPassword: ''
      });
      setSelectedImage(null);
      setShowSuccessBanner(true);
    } catch (error) {
      console.error('Error adding user:', error);
      setError('Failed to add user');
    }
  };

  return (
    <div className="overflow-y-auto overflow-x-hidden justify-center items-center w-full h-modal md:h-full">
      <div className="relative p-4 w-full h-full md:h-auto">
        <div className="relative p-4 bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
          {showSuccessBanner && (
            <div className="p-4 mb-4 text-sm text-green-700 bg-green-100 rounded-lg" role="alert">
              <span className="font-medium">Success!</span> User added successfully.
              <button onClick={() => setShowSuccessBanner(false)} className="float-right">
                &times;
              </button>
            </div>
          )}
          {error && (
            <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
              <span className="font-medium">Error:</span> {error}
            </div>
          )}
          <div className="flex justify-between items-center pb-4 mb-4 rounded-t border-b sm:mb-5 dark:border-gray-600">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Add User
            </h3>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4 mb-4 sm:grid-cols-2">
            <div className="w-full sm:col-span-2 flex gap-4 items-center">
              <div className='w-1/2'>
                <label htmlFor="image" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Profile Image</label>
                <input type="file" id="image" name="image" onChange={handleFileChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
              </div>
              {selectedImage && (
                <img src={selectedImage} alt="Preview" className="w-16 h-16" />
              )}
            </div>
            <div>
              <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            </div>
            <div>
              <label htmlFor="address" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Address</label>
              <input type="text" id="address" name="address" value={formData.address} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            </div>
            <div>
              <label htmlFor="role" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Role</label>
              <select id="role" name="role" value={formData.role.value} onChange={handleRoleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required>
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="Pustakawan">Pustakawan</option>
                <option value="Anggota">Anggota</option>
              </select>
            </div>
            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
              <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm Password</label>
              <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            </div>
            <div className="sm:col-span-2">
              <div className="flex items-center space-x-4">
                <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                  Submit
                </button>
                {/* Add a Cancel button if needed */}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddUser;
