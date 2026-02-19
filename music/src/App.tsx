import { BrowserRouter, Routes, Route } from "react-router-dom"
import SearchPage from "./pages/SearchPage"
import TrackDetailPage from "./pages/TrackDetailPage"
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/track/:id" element={<TrackDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
