/*
 * Hero.jsx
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

const HeroSection = () => {
  const [searchValue, setSearchValue] = useState('');

  const handleInputChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleSearchClick = () => {
    if (searchValue.trim()) {
      window.location.href = (`/search/${searchValue}`);
    }
  };

  return (
    <section className="relative h-full lg:h-[88.7vh] bg-cover bg-center flex items-center" style={{ backgroundImage: "url('/Perpustakaan.jpeg')" }}>
      <div className="bg-black bg-opacity-50 h-full w-full absolute top-0 left-0"></div>
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
        <div className="max-w-lg lg:max-w-3xl">
          <h1 className="text-4xl font-bold lg:text-5xl">Karsiper3 is your destination for your knowledge</h1>
          <p className="mt-4 text-lg lg:text-xl">Explore the vast expanse of human knowledge with Karsiper3, providing access to the world's most comprehensive and curated collection of books and resources.</p>
        </div>
        <div className="mt-10 p-6 lg:p-4 bg-gray-100 dark:bg-gray-800 rounded-lg lg:flex lg:items-center">
          <div className="flex-grow lg:flex gap-2 space-y-2 lg:space-y-0">
            <div className="w-full">
              <label htmlFor="destination" className="block px-1 lg:hidden text-sm font-medium text-gray-800 dark:text-white">Search Book</label>
              <input
                type="text"
                id="destination"
                className="mt-1 lg:mt-0 h-full block w-full px-4 py-2 dark:bg-gray-700 text-white rounded-lg border border-gray-500 dark:border-gray-600 focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                placeholder="Search title, tags, or authors books"
                value={searchValue}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <button
            className="mt-2 lg:mt-0 lg:ml-2 bg-blue-600 w-full lg:w-1/6 hover:bg-blue-700 text-white py-1.5 px-4 rounded-lg"
            onClick={handleSearchClick}
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
