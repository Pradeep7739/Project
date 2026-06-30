import React from 'react'

import Footer from '../component/Footer/Footer.jsx'
import Header from '../component/Header/Header.jsx'
import {Outlet} from 'react-router-dom'


export default function Route() {
  return (
   <>
   <Header />

   <Outlet />

   <Footer />
   </>
  )
}