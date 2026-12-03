import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from '../page/Footer'

export default function Mainlayout() {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}
