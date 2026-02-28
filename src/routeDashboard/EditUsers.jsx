/*
 * EditUsers.jsx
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
import { useParams, useNavigate } from 'react-router-dom';

const EditUser = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    address: '',
    role: 0, // role set to 0 as default integer value
    roleValue: ''
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const apiKey = Cookies.get('apiKey');

    if (!apiKey) {
      navigate('/login');
    }

    const fetchUser = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/${id}/?user_field_names=true`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': apiKey,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setFormData({
            Name: data.Name,
            Email: data.Email,
            address: data.address,
            role: parseInt(data.role.id),
            roleValue: data.role.value
          });
        } else {
          setError(data.error || 'Failed to fetch user details.');
        }
      } catch (error) {
        setError('Failed to fetch user details.');
      }
    };

    fetchUser();
  }, [id, navigate]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: name === 'role' ? parseInt(value) : value, // convert role value to integer
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const apiKey = Cookies.get('apiKey');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/311980/${id}/?user_field_names=true`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': apiKey,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage('User updated successfully.');
        setTimeout(() => {
          navigate('/dashboard/options-users');
        }, 2000);
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to update user.');
      }
    } catch (error) {
      setError('Failed to update user.');
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <div className="w-full bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Edit User</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {successMessage && <p className="text-green-500 mb-4">{successMessage}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="Name" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Name</label>
            <input type="text" id="Name" name="Name" value={formData.Name} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="Email" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Email</label>
            <input type="email" id="Email" name="Email" value={formData.Email} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Address</label>
            <input type="text" id="address" name="address" value={formData.address} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="role" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Role</label>
            <select id="role" name="role" value={formData.role} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required>
              <option value={formData.role}>{formData.roleValue}</option>
              <option value="1706654">Admin</option>
              <option value="1706655">Pustakawan</option>
              <option value="1706656">Anggota</option>
            </select>
          </div>
          <div className="flex items-center">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">Save Changes</button>
            <button onClick={() => navigate(-1)} className="ml-4 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;
