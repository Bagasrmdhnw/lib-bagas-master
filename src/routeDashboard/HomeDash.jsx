/*
 * HomeDash.jsx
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
import UserProfileBanner from '../component/dashboard/UserProfileBanner'
import CardMyLike from '../component/dashboard/CardMyLike'
import EmptyStocks from '../component/dashboard/EmptyStocks'
import SegeraHabis from '../component/dashboard/SegeraHabis'

const HomeDash = () => {
  return (
    <section className='block lg:flex md:gap-4'>
        <div className='w-full'>
            <UserProfileBanner />
            <div className='mt-20 grid lg:grid-cols-2 gap-3'>
                <SegeraHabis />
                <EmptyStocks />
            </div>
        </div>
          <CardMyLike />
    </section>
  )
}

export default HomeDash