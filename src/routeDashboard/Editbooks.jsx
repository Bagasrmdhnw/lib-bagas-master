/*
 * Editbooks.jsx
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
import { Editor } from '@tinymce/tinymce-react';

const EditBook = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    pages: '',
    deskripsi: '',
    tahun: '',
    stock: ''
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const apiKey = Cookies.get('apiKey');

    if (!apiKey) {
      navigate('/login');
    }

    const fetchBook = async () => {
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
          setFormData({
            title: data.title,
            author: data.author,
            publisher: data.publisher,
            pages: data.pages,
            deskripsi: data.deskripsi,
            tahun: data.tahun,
            stock: data.stock
          });
        } else {
          setError(data.error || 'Failed to fetch book details.');
        }
      } catch (error) {
        setError('Failed to fetch book details.');
      }
    };

    fetchBook();
  }, [id, navigate]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleEditorChange = (content) => {
    setFormData({
      ...formData,
      deskripsi: content,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const apiKey = Cookies.get('apiKey');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/${id}/?user_field_names=true`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': apiKey,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage('Book updated successfully.');
        setTimeout(() => {
          navigate('/dashboard/options-books');
        }, 2000);
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to update book.');
      }
    } catch (error) {
      setError('Failed to update book.');
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <div className="w-full bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Edit Book</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {successMessage && <p className="text-green-500 mb-4">{successMessage}</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="mb-4">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Title</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="author" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Author</label>
            <input type="text" id="author" name="author" value={formData.author} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="publisher" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Publisher</label>
            <input type="text" id="publisher" name="publisher" value={formData.publisher} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="pages" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Pages</label>
            <input type="number" id="pages" name="pages" value={formData.pages} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="sm:col-span-2 mb-4">
            <label htmlFor="deskripsi" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Description</label>
            <Editor
              apiKey={import.meta.env.VITE_TINY_API_KEY}
              value={formData.deskripsi}
              init={{
                height: 300,
                menubar: false,
                plugins: [
                  'advlist autolink lists link image charmap print preview anchor',
                  'searchreplace visualblocks code fullscreen',
                  'insertdatetime media table paste code help wordcount'
                ],
                toolbar: 'undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help'
              }}
              onEditorChange={handleEditorChange}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="tahun" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Tahun</label>
            <input type="number" id="tahun" name="tahun" value={formData.tahun} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="mb-4">
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Stock</label>
            <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleInputChange} className="mt-1 block w-full p-2.5 bg-gray-50 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div className="flex items-center">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">Save Changes</button>
            <button type="button" onClick={() => navigate(-1)} className="ml-4 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook;
