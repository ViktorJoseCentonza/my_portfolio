
import DefaultLayout from '@/layouts/DefaultLayout/DefaultLayout'
import EditableHome from '@/pages/EditableHome/EditableHome'
import Home from '@/pages/Home/Home'
import SearchResultPage from "@/pages/SearchResultsPage/SearchResultsPage"
import ServerErrorPage from "@/pages/ServerErrorPage/ServerErrorPage"
import Show from "@/pages/Show/Show"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import { EventsProvider } from "./contexts/GlobalContext"

function App() {

  return (
    <>
      <EventsProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />}>
              <Route path="/" element={<Home />}></Route>
              <Route path="/index" element={<EditableHome />}></Route>
              <Route path="/event/:id" element={<Show />}></Route>
              <Route path="/search" element={<SearchResultPage />}></Route>
              <Route path="*" element={<ServerErrorPage error={"The page you are looking for doesn't exist! 404"} />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </EventsProvider>
    </>
  )
}

export default App
