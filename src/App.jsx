
import React from "react"
import { Route, Routes } from "react-router-dom"
import Mainlayout from "./layout/Mainlayout"
import Home from "./page/about/home/Home"
import About from "./page/about/About"
import Contact from "./page/contact/Contact"
import Services from "./page/services/Services"



function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Mainlayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/services" element={<Services/>} />
        </Route>
      </Routes></>
  )
}

export default App
