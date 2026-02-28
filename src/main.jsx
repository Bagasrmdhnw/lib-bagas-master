/*
 * main.jsx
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
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Books from './routeFrontend/Books.jsx';
import SingleBook from './routeFrontend/SingleBook.jsx';
import SearchBooks from './routeFrontend/SearchBooks.jsx';
import Login from './routeDashboard/Login.jsx';
import DashHome from './component/dashboard/DashOutlet.jsx'
import HomeDash from './routeDashboard/HomeDash.jsx';
import ListBooks from './routeDashboard/ListBooks.jsx';
import AddBooks from './routeDashboard/AddBooks.jsx';
import EditDeleteBooks from './routeDashboard/EditDeleteBooks.jsx';
import EditBooks from './routeDashboard/Editbooks.jsx';
import ListUsers from './routeDashboard/ListUsers.jsx';
import AddUsers from './routeDashboard/AddUsers.jsx';
import EditDeleteUsers from './routeDashboard/EditDeleteUsers.jsx';
import EditUsers from './routeDashboard/EditUsers.jsx';
import Peminjaman from './routeDashboard/Peminjaman.jsx';
import Account from './routeDashboard/Account.jsx';
import History from './routeDashboard/History.jsx';
import MyLike from './routeDashboard/MyLike.jsx';
import Cookies from 'js-cookie';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'

const isAuthenticated = () => {
  const apiKey = Cookies.get('apiKey');
  return apiKey !== undefined && apiKey !== 'undefined';
};

const isAdmin = () => {
  const role = Cookies.get('role');
  return role === 'Admin';
};

const isPengurus = () => {
  const role = Cookies.get('role');
  return role === 'Admin' || role === 'Pustakawan';
};

const PrivateRoute = ({ element, path }) => {
  if (path === '/dashboard') {
    if (!isAuthenticated()) {
      window.location.href = '/login';
      return null;
    }
  }

  return element;
};

const PrivateRouteAdmin = ({ element }) => {
  if (!isAdmin()) {
    window.location.href = '/dashboard';
    return null;
  }

  return element;
};

const PrivateRoutePengurus = ({ element }) => {
  if (!isPengurus()) {
    window.location.href = '/dashboard';
    return null;
  }

  return element;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/books",
    element: <Books/>,
  },
  {
    path: "/books/:bookId",
    element: <SingleBook/>,
  },
  {
    path: "/search/:value",
    element: <SearchBooks/>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
  {
    path: "/dashboard",
    element: <PrivateRoute path="/dashboard" element={<DashHome />} />,
    children: [
      {
        path: "/dashboard",
        element: <HomeDash/>,
      },
      {
        path: "/dashboard/list-books",
        element: <ListBooks/>,
      },
      {
        path: "/dashboard/add-books",
        element: <PrivateRoutePengurus element={<AddBooks/>}/>,
      },
      {
        path: "/dashboard/options-books",
        element: <PrivateRoutePengurus element={<EditDeleteBooks/>}/>,
      },
      {
        path: "/dashboard/edit-books/:id",
        element: <PrivateRoutePengurus element={<EditBooks/>}/>,
      },
      {
        path: "/dashboard/list-users",
        element: <PrivateRoutePengurus element={<ListUsers/>}/>,
      },
      {
        path: "/dashboard/add-users",
        element: <PrivateRoutePengurus element={<AddUsers/>}/>,
      },
      {
        path: "/dashboard/options-users",
        element: <PrivateRouteAdmin element={<EditDeleteUsers/>}/>,
      },
      {
        path: "/dashboard/edit-user/:id",
        element: <PrivateRouteAdmin element={<EditUsers/>}/>,
      },
      {
        path: "/dashboard/peminjaman",
        element: <PrivateRoutePengurus element={<Peminjaman/>}/>,
      },
      {
        path: "/dashboard/account",
        element: <Account/>,
      },
      {
        path: "/dashboard/history",
        element: <History/>,
      },
      {
        path: "/dashboard/likes",
        element: <MyLike/>,
      },
    ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)

