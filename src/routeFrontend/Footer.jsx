/*
 * Footer.jsx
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

import React from 'react';

const Footer = () => {
  return (
    <footer className="p-4 bg-white md:p-8 lg:p-10 dark:bg-gray-800">
      <div className="mx-auto max-w-screen-xl text-center">
        <a href="/#" className="flex justify-center items-center text-2xl font-semibold text-gray-900 dark:text-white">
          {import.meta.env.VITE_LIB_NAME}
        </a>
        <p className="my-6 text-gray-500 dark:text-gray-400">
        Explore the vast expanse of human knowledge with IndoLibray, providing access to the world's most comprehensive and curated collection of books and resources.
        </p>
        <ul className="flex flex-wrap justify-center items-center mb-6 text-gray-900 dark:text-white">
          <li>
            <a href="/#features" className="mr-4 hover:underline md:mr-6">Features</a>
          </li>
          <li>
            <a href="/#arrivals" className="mr-4 hover:underline md:mr-6">Arrivals</a>
          </li>
          <li>
            <a href="/#contact" className="mr-4 hover:underline md:mr-6">Contact</a>
          </li>
        </ul>
        <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
          © 2021-2022 <a href="#" className="hover:underline">{import.meta.env.VITE_LIB_NAME}™</a>. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
