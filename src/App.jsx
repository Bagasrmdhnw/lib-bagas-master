/*
 * App.jsx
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

import Navbar from './component/Navbar'
import Carousel from './routeFrontend/Hero'
import Features from './routeFrontend/Features'
import NewBooks from './routeFrontend/NewBooks'
import Contact from './routeFrontend/Contact'
import Footer from './routeFrontend/Footer'

export default function App() {
  return (
    <main>
      <div id='#'></div>
      <Navbar />
      <Carousel />
      <div id='features'></div>
      <Features />
      <div id='arrivals'></div>
      <NewBooks />
      <div id='contact'></div>
      <Contact/>
      <Footer />
    </main>
  )
}