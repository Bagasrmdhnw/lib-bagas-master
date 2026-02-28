/*
 * Navbar.jsx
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
import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'

const Navbar = () => {
    const [thereApi, setThereApi] = useState(false)
    const [openMenu, setOpenMenu] = useState(false)
    const [openUser, setOpenUser] = useState(false)
    const [home, setHome] = useState(true)
    const [features, setFeatures] = useState(false)
    const [arrivals, setArrivals] = useState(false)
    const [contact, setContact] = useState(false)
    const [buku, setBuku] = useState(false)

    const signOut = () => {
        Cookies.remove('apiKey')
        Cookies.remove('role')
        Cookies.remove('email')
        Cookies.remove('name')
        Cookies.remove('address')
        Cookies.remove('image')
        Cookies.remove('id')
        window.location.reload()
    }

    useEffect(() => {
        const apiKey = Cookies.get('apiKey')
        if (apiKey !== undefined) {
            setThereApi(true)
        } else {
            setThereApi(false)
        }
        if (window.location.pathname !== '/') {
            setHome(false)
        }
    }, [])

    const toggleMenu = () => {
        setOpenMenu(!openMenu)
    }

    const toggleUser = () => {
        setOpenUser(!openUser)
    }

    const homelink = () => {
        setHome(true)
        setFeatures(false)
        setArrivals(false)
        setContact(false)
        setBuku(false)
    }

    const featureslink = () => {
        setHome(false)
        setFeatures(true)
        setArrivals(false)
        setContact(false)
        setBuku(false)
    }

    const arrivalslink = () => {
        setHome(false)
        setFeatures(false)
        setArrivals(true)
        setContact(false)
        setBuku(false)
    }

    const contactlink = () => {
        setHome(false)
        setFeatures(false)
        setArrivals(false)
        setContact(true)
        setBuku(false)
    }

    const bukulink = () => {
        setHome(false)
        setFeatures(false)
        setArrivals(false)
        setContact(false)
        setBuku(true)
    }

    const toggleTheme = () => {
        if (localStorage.getItem('color-theme') === 'light') {
            localStorage.setItem('color-theme', 'dark');
        } else {
            localStorage.setItem('color-theme', 'light');
        }
        window.location.reload();
    }

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900 sticky top-0 z-50">
        <div className="max-w-7xl flex items-center mx-auto p-4">
        <a href="/" className="flex w-full justify-start items-center space-x-3 rtl:space-x-reverse">
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">{import.meta.env.VITE_LIB_NAME}</span>
        </a>
        <div className="relative flex w-full justify-end items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <button className='p-3 rounded-lg text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 mr-2' onClick={toggleTheme}>
                <span className="sr-only">Theme</span>{localStorage.getItem('color-theme') === 'dark' ? <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M13 3a1 1 0 1 0-2 0v2a1 1 0 1 0 2 0V3ZM6.343 4.929A1 1 0 0 0 4.93 6.343l1.414 1.414a1 1 0 0 0 1.414-1.414L6.343 4.929Zm12.728 1.414a1 1 0 0 0-1.414-1.414l-1.414 1.414a1 1 0 0 0 1.414 1.414l1.414-1.414ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-9 4a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H3Zm16 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2ZM7.757 17.657a1 1 0 1 0-1.414-1.414l-1.414 1.414a1 1 0 1 0 1.414 1.414l1.414-1.414Zm9.9-1.414a1 1 0 0 0-1.414 1.414l1.414 1.414a1 1 0 0 0 1.414-1.414l-1.414-1.414ZM13 19a1 1 0 1 0-2 0v2a1 1 0 1 0 2 0v-2Z" clipRule="evenodd"/>
                </svg> 
                : 
                <svg className="w-4 h-4 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M11.675 2.015a.998.998 0 0 0-.403.011C6.09 2.4 2 6.722 2 12c0 5.523 4.477 10 10 10 4.356 0 8.058-2.784 9.43-6.667a1 1 0 0 0-1.02-1.33c-.08.006-.105.005-.127.005h-.001l-.028-.002A5.227 5.227 0 0 0 20 14a8 8 0 0 1-8-8c0-.952.121-1.752.404-2.558a.996.996 0 0 0 .096-.428V3a1 1 0 0 0-.825-.985Z" clipRule="evenodd"/>
                </svg>
                }
            </button>
            <a href="/login" type="button" className={`${thereApi ? 'hidden' : ''} flex justify-end items-center text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center`}>Login</a>
            <button type="button" className={`${thereApi ? '' : 'hidden'} flex text-sm bg-gray-800 rounded-full md:me-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600`} id="user-menu-button" aria-expanded="false" data-dropdown-toggle="user-dropdown" data-dropdown-placement="bottom"
            onClick={toggleUser}
            >
                <span className="sr-only">Open user menu</span>
                <img className="w-8 h-8 rounded-full" src={Cookies.get('image')} alt={Cookies.get('name')} />
            </button>
            <div className={`z-50 absolute ${openUser ? '' : 'hidden'} my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600" id="user-dropdown top-14 right-0`}>
                <div className="px-4 py-3">
                <span className="block text-sm text-gray-900 dark:text-white">{Cookies.get('name')}</span>
                <span className="block text-sm  text-gray-500 truncate dark:text-gray-400">{Cookies.get('email')}</span>
                </div>
                <ul className="py-2" aria-labelledby="user-menu-button">
                <li>
                    <a href="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Dashboard</a>
                </li>
                <li>
                    <a href="/dashboard/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Settings</a>
                </li>
                <li>
                    <a href="#" onClick={signOut} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Sign out</a>
                </li>
                </ul>
            </div>
            <button data-collapse-toggle="navbar-user" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-user" aria-expanded="false"
            onClick={toggleMenu}
            >
                <span className="sr-only">Open main menu</span>
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
                </svg>
            </button>
        </div>
        <div className={`items-center justify-between ${openMenu ? '' : 'hidden'} w-full md:flex md:w-auto md:order-1`} id="navbar-user">
            <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
                <a href="/#" onClick={homelink} className={`${!home ?'block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700' : 'block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500'}`} aria-current="page">Home</a>
            </li>
            <li>
                <a href="/#features" onClick={featureslink} className={`${!features ? 'block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700' : 'block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500'}`}>Features</a>
            </li>
            <li>
                <a href="/#arrivals" onClick={arrivalslink} className={`${!arrivals ? 'block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700' : 'block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500'}`}>Arrivals</a>
            </li>
            <li>
                <a href="/books" onClick={bukulink} className={`${window.location.pathname !== '/books' ?'block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700' : 'block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500'}`}>Books</a>
            </li>
            <li>
                <a href="/#contact" onClick={contactlink} className={`${!contact ?'block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700' : 'block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0 md:dark:text-blue-500'}`}>Contact</a>
            </li>
            </ul>
        </div>
        </div>
    </nav>
  )
}

export default Navbar