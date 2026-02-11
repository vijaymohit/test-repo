import React from 'react'
import Curd from './model/curd'
import { ToastContainer } from 'react-toastify'

export default function App() {
  return (
    <div>
      <ToastContainer
      position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
      <Curd/>
    </div>
  )
}
