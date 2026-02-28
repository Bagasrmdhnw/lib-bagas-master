/*
 * DashHome.jsx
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
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import Cookies from 'js-cookie';

const DashHome = () => {

    const [openMenu, setOpenMenu] = useState(false)
    const [openBooks, setOpenBooks] = useState(false)
    const [openUsers, setOpenUsers] = useState(false)
    const [openAccount, setOpenAccount] = useState(false)
    const [settings, setSettings] = useState(false)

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

    const toggleMenu = () => {
        setOpenMenu(!openMenu)
        setOpenBooks(false)
        setOpenUsers(false)
        setOpenAccount(false)
        setSettings(false)
    }

    const toggleBooks = () => {
        setOpenBooks(!openBooks)
        setOpenUsers(false)
        setOpenAccount(false)
        setSettings(false)
    }

    const toggleUsers = () => {
        setOpenUsers(!openUsers)
        setOpenBooks(false)
        setOpenAccount(false)
        setSettings(false)
    }

    const toggleAccount = () => {
        setOpenAccount(!openAccount)
        setOpenBooks(false)
        setOpenUsers(false)
        setOpenMenu(false)
    }

    const toggleSettings = () => {
        setSettings(!settings)
        setOpenBooks(false)
        setOpenUsers(false)
        setOpenAccount(false)
    }

  return (
    <>
    <div className="antialiased bg-gray-50 dark:bg-gray-900">
        <nav className="bg-white border-b border-gray-200 px-4 py-2.5 dark:bg-gray-800 dark:border-gray-700 fixed left-0 right-0 top-0 z-50">
        <div className="flex flex-wrap justify-between items-center">
            <div className="flex justify-start items-center">
            <button
                data-drawer-target="drawer-navigation"
                data-drawer-toggle="drawer-navigation"
                aria-controls="drawer-navigation"
                className="p-2 mr-2 text-gray-600 rounded-lg cursor-pointer md:hidden hover:text-gray-900 hover:bg-gray-100 focus:bg-gray-100 dark:focus:bg-gray-700 focus:ring-2 focus:ring-gray-100 dark:focus:ring-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                onClick={toggleMenu}
            >
                <svg
                aria-hidden="true"
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                >
                <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                ></path>
                </svg>
                <svg
                aria-hidden="true"
                className="hidden w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                >
                <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                ></path>
                </svg>
                <span className="sr-only">Toggle sidebar</span>
            </button>
            <a href="/" className="flex items-center justify-between mr-4">
                <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">{import.meta.env.VITE_LIB_NAME}</span>
            </a>
            </div>
            <div className="flex items-center lg:order-2">
            <button
                type="button"
                className="flex mx-3 text-sm bg-gray-800 rounded-full md:mr-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                id="user-menu-button"
                aria-expanded="false"
                data-dropdown-toggle="dropdown"
                onClick={toggleAccount}
            >
                <span className="sr-only">Open user menu</span>
                <img
                className="w-8 h-8 rounded-full"
                src={Cookies.get('image') ? Cookies.get('image') : 'https://flowbite.com/docs/images/people/profile-picture-3.jpg'}
                alt="user photo"
                />
            </button>
            <div
                className={`${openAccount ? 'absolute' : 'hidden'} right-3 top-16 z-50 my-4 w-56 text-base list-none bg-white divide-y divide-gray-100 shadow dark:bg-gray-700 dark:divide-gray-600 rounded-xl`}
                id="dropdown"
            >
                <div className="py-3 px-4">
                <span
                    className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >{Cookies.get('name')}</span
                >
                <span
                    className="block text-sm text-gray-900 truncate dark:text-white"
                    >{Cookies.get('email')}</span
                >
                </div>
                <ul
                className="py-1 text-gray-700 dark:text-gray-300"
                aria-labelledby="dropdown"
                >
                <li>
                    <a
                    href="/dashboard/account"
                    className="block py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-400 dark:hover:text-white"
                    >Account settings</a
                    >
                </li>
                </ul>
                <ul
                className="py-1 text-gray-700 dark:text-gray-300"
                aria-labelledby="dropdown"
                >
                <li>
                    <a
                    href="/dashboard/likes"
                    className="flex items-center py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    ><svg
                        className="mr-2 w-5 h-5 text-gray-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                        fillRule="evenodd"
                        d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                        clipRule="evenodd"
                        ></path>
                    </svg>
                    My likes</a
                    >
                </li>
                <li>
                    <a
                    href="/dashboard/history"
                    className="flex items-center py-2 px-4 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                    ><svg
                        className="mr-2 w-5 h-5 text-gray-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                        d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"
                        ></path>
                    </svg>
                    Riwayat Peminjaman</a
                    >
                </li>
                </ul>
                <ul
                className="py-1 text-gray-700 dark:text-gray-300"
                aria-labelledby="dropdown"
                >
                <li>
                    <button onClick={signOut} className="block py-2 px-4 text-sm w-full rounded-b-md hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Sign out</button>
                </li>
                </ul>
            </div>
            </div>
        </div>
        </nav>

        <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen pt-14 transition-transform ${openMenu ? '-translate-x-0' : '-translate-x-full'} bg-white border-r border-gray-200 md:translate-x-0 dark:bg-gray-800 dark:border-gray-700`}
        aria-label="Sidenav"
        id="drawer-navigation"
        >
        <div className="overflow-y-auto py-5 px-3 h-full bg-white dark:bg-gray-800">
            <ul className="space-y-2">
            <li>
                <a
                href="/dashboard"
                className="flex items-center p-2 text-base font-medium text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                >
                <svg
                    aria-hidden="true"
                    className="w-6 h-6 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"></path>
                    <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"></path>
                </svg>
                <span className="ml-3">Overview</span>
                </a>
            </li>
            <li>
                <button
                type="button"
                className="flex items-center p-2 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                aria-controls="dropdown-pages"
                data-collapse-toggle="dropdown-pages"
                onClick={toggleBooks}
                >
                <svg className="flex-shrink-0 w-6 h-6 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M6 2a2 2 0 0 0-2 2v15a3 3 0 0 0 3 3h12a1 1 0 1 0 0-2h-2v-2h2a1 1 0 0 0 1-1V4a2 2 0 0 0-2-2h-8v16h5v2H7a1 1 0 1 1 0-2h1V2H6Z" clipRule="evenodd"/>
                </svg>
                <span className="flex-1 ml-3 text-left whitespace-nowrap"
                    >Books</span
                >
                <svg
                    aria-hidden="true"
                    className={`w-6 h-6 ${openBooks ? 'rotate-180' : ''} transition duration-150 ease-in-out`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                    ></path>
                </svg>
                </button>
                <ul id="dropdown-pages" className={`${openBooks ? '' : 'hidden'} py-2 space-y-2`}>
                <li>
                    <a
                    href="/dashboard/list-books"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >List Books</a
                    >
                </li>
                <li className={`${Cookies.get('role') === 'Admin' || Cookies.get('role') === 'Pustakawan' ? '' : 'hidden'}`}>
                    <a
                    href="/dashboard/add-books"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Add Book</a
                    >
                </li>
                <li className={`${Cookies.get('role') === 'Admin' || Cookies.get('role') === 'Pustakawan' ? '' : 'hidden'}`}>
                    <a
                    href="/dashboard/options-books"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Edit Delete Book</a
                    >
                </li>
                </ul>
            </li>
            <li className={`${Cookies.get('role') === 'Admin' || Cookies.get('role') === 'Pustakawan' ? '' : 'hidden'}`}>
                <button
                type="button"
                className="flex items-center p-2 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                aria-controls="dropdown-sales"
                data-collapse-toggle="dropdown-sales"
                onClick={toggleUsers}
                >
                <svg className="flex-shrink-0 w-6 h-6 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2 9a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1a4 4 0 0 0-4-4H6Zm7.25-2.095c.478-.86.75-1.85.75-2.905a5.973 5.973 0 0 0-.75-2.906 4 4 0 1 1 0 5.811ZM15.466 20c.34-.588.535-1.271.535-2v-1a5.978 5.978 0 0 0-1.528-4H18a4 4 0 0 1 4 4v1a2 2 0 0 1-2 2h-4.535Z" clipRule="evenodd"/>
                </svg>

                <span className="flex-1 ml-3 text-left whitespace-nowrap"
                    >Users</span
                >
                <svg
                    aria-hidden="true"
                    className={`w-6 h-6 ${openUsers ? 'rotate-180' : ''} transition duration-200`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                    ></path>
                </svg>
                </button>
                <ul id="dropdown-sales" className={`${openUsers ? '' : 'hidden'} py-2 space-y-2`}>
                <li>
                    <a
                    href="/dashboard/list-users"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Lists Users</a
                    >
                </li>
                <li className={`${Cookies.get('role') === 'Admin' || Cookies.get('role') === 'Pustakawan' ? '' : 'hidden'}`}>
                    <a
                    href="/dashboard/add-users"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Add Users</a
                    >
                </li>
                <li className={`${Cookies.get('role') === 'Admin' ? '' : 'hidden'}`}>
                    <a
                    href="/dashboard/options-users"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Edit Delete Users</a
                    >
                </li>
                </ul>
            </li>
            <li className={`${Cookies.get('role') === 'Admin' || Cookies.get('role') === 'Pustakawan' ? '' : 'hidden'}`}>
                <a
                href="/dashboard/peminjaman"
                className="flex items-center p-2 text-base font-medium text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                >
                <svg
                    aria-hidden="true"
                    className="flex-shrink-0 w-6 h-6 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                    d="M8.707 7.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l2-2a1 1 0 00-1.414-1.414L11 7.586V3a1 1 0 10-2 0v4.586l-.293-.293z"
                    ></path>
                    <path
                    d="M3 5a2 2 0 012-2h1a1 1 0 010 2H5v7h2l1 2h4l1-2h2V5h-1a1 1 0 110-2h1a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"
                    ></path>
                </svg>
                <span className="flex-1 ml-3 whitespace-nowrap">Peminjaman</span>
                </a>
            </li>
            <li>
                <button
                type="button"
                onClick={() => toggleSettings(!settings)}
                className="flex items-center p-2 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                aria-controls="dropdown-authentication"
                data-collapse-toggle="dropdown-authentication"
                >
                <svg className="flex-shrink-0 w-6 h-6 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M17 10v1.126c.367.095.714.24 1.032.428l.796-.797 1.415 1.415-.797.796c.188.318.333.665.428 1.032H21v2h-1.126c-.095.367-.24.714-.428 1.032l.797.796-1.415 1.415-.796-.797a3.979 3.979 0 0 1-1.032.428V20h-2v-1.126a3.977 3.977 0 0 1-1.032-.428l-.796.797-1.415-1.415.797-.796A3.975 3.975 0 0 1 12.126 16H11v-2h1.126c.095-.367.24-.714.428-1.032l-.797-.796 1.415-1.415.796.797A3.977 3.977 0 0 1 15 11.126V10h2Zm.406 3.578.016.016c.354.358.574.85.578 1.392v.028a2 2 0 0 1-3.409 1.406l-.01-.012a2 2 0 0 1 2.826-2.83ZM5 8a4 4 0 1 1 7.938.703 7.029 7.029 0 0 0-3.235 3.235A4 4 0 0 1 5 8Zm4.29 5H7a4 4 0 0 0-4 4v1a2 2 0 0 0 2 2h6.101A6.979 6.979 0 0 1 9 15c0-.695.101-1.366.29-2Z" clipRule="evenodd"/>
                </svg>
                <span className="flex-1 ml-3 text-left whitespace-nowrap"
                    >Settings</span>
                <svg
                    aria-hidden="true"
                    className={`${settings ? 'rotate-180' : ''} w-6 h-6 transition duration-200`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                    ></path>
                </svg>
                </button>
                <ul id="dropdown-authentication" className={`${settings ? '' : 'hidden'} py-2 space-y-2`}>
                <li>
                    <a
                    href="/dashboard/account"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Account</a
                    >
                </li>
                <li>
                    <a
                    href="/dashboard/history"
                    className="flex items-center p-2 pl-11 w-full text-base font-medium text-gray-900 rounded-lg transition duration-75 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >Riwayat Peminjaman</a>
                </li>
                </ul>
            </li>
            </ul>
            <ul
            className="pt-5 mt-5 space-y-2 border-t border-gray-200 dark:border-gray-700"
            >
            <li>
                <a
                href="/dashboard/likes"
                className="flex items-center p-2 text-base font-medium text-gray-900 rounded-lg transition duration-75 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white group"
                >
                <svg className="flex-shrink-0 w-6 h-6 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="m12.75 20.66 6.184-7.098c2.677-2.884 2.559-6.506.754-8.705-.898-1.095-2.206-1.816-3.72-1.855-1.293-.034-2.652.43-3.963 1.442-1.315-1.012-2.678-1.476-3.973-1.442-1.515.04-2.825.76-3.724 1.855-1.806 2.201-1.915 5.823.772 8.706l6.183 7.097c.19.216.46.34.743.34a.985.985 0 0 0 .743-.34Z"/>
                </svg>
                <span className="ml-3">My Like</span>
                </a>
            </li>
            </ul>
        </div>
        </aside>

        <main className="p-4 md:ml-64 min-h-screen pt-20">
            <Outlet/>
        </main>
    </div>
    </>
  )
}

export default DashHome