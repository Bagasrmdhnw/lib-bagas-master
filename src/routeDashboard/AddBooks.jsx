/*
 * AddBooks.jsx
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
import { Editor } from '@tinymce/tinymce-react';

const AddBooks = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    pages: '',
    tahun: '',
    category: { id: 0, value: '' },
    deskripsi: '',
    stock: '',
    gambar: []
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/311917/?user_field_names=true`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': Cookies.get('apiKey'),
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        setCategories(data.results);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleDescriptionChange = (content) => {
    setFormData((prevFormData) => ({ ...prevFormData, deskripsi: content }));
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    setFormData((prevFormData) => ({ ...prevFormData, files }));
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    setFormData((prevFormData) => ({ ...prevFormData, category: { id: selectedCategory, value: categories.find(category => category.id === selectedCategory)?.tags || '' } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const uploadUrl = 'https://api.baserow.io/api/user-files/upload-file/';
      const formDataPayload = new FormData();

      for (let i = 0; i < formData.files.length; i++) {
        formDataPayload.append('file', formData.files[i]);
      }

      const uploadResponse = await fetch(uploadUrl, {
        method: 'POST',
        headers: {
          'Authorization': Cookies.get('apiKey'),
        },
        body: formDataPayload,
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload file');
      }

      const uploadResult = await uploadResponse.json();

      const postData = {
        title: formData.title,
        author: formData.author,
        publisher: formData.publisher,
        pages: parseInt(formData.pages),
        tahun: parseInt(formData.tahun),
        tags: [parseInt(formData.category.id)],
        deskripsi: formData.deskripsi,
        stock: parseInt(formData.stock),
        gambar: [uploadResult],
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/311914/?user_field_names=true`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': Cookies.get('apiKey'),
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error('Failed to add book');
      }

      const data = await response.json();
      setShowSuccessBanner(true);

      setFormData({
        title: '',
        author: '',
        publisher: '',
        pages: '',
        tahun: '',
        category: { id: 0, value: '' },
        deskripsi: '',
        stock: '',
        gambar: []
      });
      setSelectedImage(null);
    } catch (error) {
      console.error('Error adding book:', error);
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
              <span className=' dark:text-white'>Buku berhasil ditambahkan</span>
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
      <div id="updateProductModal" aria-hidden="true" className="overflow-y-auto overflow-x-hidden justify-center items-center w-full h-modal md:h-full">
        <div className="relative p-4 w-full h-full md:h-auto">
          <div className="relative p-4 bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
            <div className="flex justify-between items-center pb-4 mb-4 rounded-t border-b sm:mb-5 dark:border-gray-600">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add Book
              </h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 mb-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Title</label>
                  <input type="text" name="title" id="title" value={formData.title} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Judul Buku" />
                </div>
                <div>
                  <label htmlFor="author" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Author</label>
                  <input type="text" name="author" id="author" value={formData.author} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Penulis Buku" />
                </div>
                <div>
                  <label htmlFor="publisher" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Publisher</label>
                  <input type="text" name="publisher" id="publisher" value={formData.publisher} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Penerbit Buku" />
                </div>
                <div>
                  <label htmlFor="pages" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Pages</label>
                  <input type="text" name="pages" id="pages" value={formData.pages} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Jumlah Halaman" />
                </div>
                <div>
                  <label htmlFor="tahun" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Tahun</label>
                  <input type="text" name="tahun" id="tahun" value={formData.tahun} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Tahun Terbit" />
                </div>
                <div>
                  <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Category</label>
                  <select id="category" value={formData.category.id} onChange={handleCategoryChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                    <option disabled value="0">Pilih Kategori</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>{category.tags}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="stock" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Stock</label>
                  <input type="text" name="stock" id="stock" value={formData.stock} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Jumlah Buku" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Description</label>
                  <Editor
                    apiKey={import.meta.env.VITE_TINY_API_KEY}
                    value={formData.deskripsi}
                    init={{
                      height: 500,
                      menubar: false,
                      plugins: [
                        'advlist autolink lists link image charmap print preview anchor',
                        'searchreplace visualblocks code fullscreen',
                        'insertdatetime media table paste code help wordcount'
                      ],
                      toolbar: 'undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help'
                    }}
                    onEditorChange={handleDescriptionChange}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="file_input">Upload file</label>
                  <input onChange={handleFileChange} accept="image/png, image/jpeg" className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400" id="file_input" type="file" />
                  {selectedImage && (
                    <div className="flex justify-center mt-4">
                      <img className="max-w-lg h-auto rounded-lg" src={selectedImage} alt="image description" />
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button type="submit" className="inline-flex items-center px-4 py-2 text-white bg-blue-500 border border-blue-500 rounded-lg hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                  <svg className="w-3 h-3 mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 18">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 12v4m0 0H6m4 0h4M10 8v1M8 9h4m-2-1v1m-2 0H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
                  </svg>
                  Save book
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddBooks;
