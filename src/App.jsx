import React from 'react'
import "./App.css"
import { Route, Router, Routes } from 'react-router-dom'
import Ecommerce from './pages/Ecommerce'
import Details from './pages/Details'
import Navbar from './components/Navbar'

const App = () => {
  return (
  <div>
            <Navbar/>

      <Routes>
        <Route path = "/" element = {<Ecommerce/>}/>
        <Route path = "/:id" element = {<Details/>}/>
      </Routes>
    </div>
  )
}

export default App
