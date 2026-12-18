import './App.css'
import Navbar from './Components/Navbar'
import ChromeRedirectBanner from './Components/ChromeRedirectBanner'
import ShowBalance from './Components/ShowBalance'
import SetTransactions from './Components/SetTransactions'
import ShowTransactions from './Components/ShowTransactions'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'

import { setTracker } from "./Features/ExpenseTracker/expSlice"
import { useDispatch, useSelector } from "react-redux"


function App() {

  const dispatch = useDispatch()

  const tracking = useSelector((state) => state.expense.tracker)


  useEffect(() => {
    const getTracks = JSON.parse(localStorage.getItem("Track"))

    if (getTracks && getTracks.length > 0) {
      dispatch(setTracker(getTracks))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("Track", JSON.stringify(tracking))
  }, [tracking])



  return (
    <>
      <div className="min-h-screen bg-[#FFF9F2]">
        <Toaster />
        <ChromeRedirectBanner />
        <Navbar />
        <ShowBalance />
        <SetTransactions />
        <ShowTransactions />
      </div>
    </>
  )
}

export default App
