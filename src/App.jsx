import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom"
import VideoPage from "./components/VideoPage"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import HiddenContent from "./components/HiddenContent"
import Content from "./components/Content"
const App = () => {
  return (
    <div className='Container'>
      <Header />
      <Sidebar />
      <HiddenContent />
      <Content />
    </div>
  )
}

export default App