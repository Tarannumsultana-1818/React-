import './App.css'
import LandingPage from './Store/Pages/LandingPage'
import { Routes, Route } from 'react-router-dom'
import MobilePage from './Store/Pages/MobilePage'
import Computerpage from './Store/Pages/ComputerPage'
import WatchesPage from './Store/Pages/WatchesPage'
import MenWearPage from './Store/Pages/MenWearpage'
import WomanPage from './Store/Pages/WomanPage'
import FurniturePage from './Store/Pages/FurniturePage'
import AcPage from './Store/Pages/AcPage'
import KitchenPage from './Store/Pages/KitchenPage'
import SpeakersPage from './Store/Pages/SpeakersPage'
import TvPage from './Store/Pages/TvPage'
import BooksPage from './Store/Pages/BooksPage'
import FridgePage from './Store/Pages/FridgePage'     

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='mobile' element={<MobilePage/>}/>
        <Route path='computer' element={<Computerpage/>}/>  
        <Route path='watches' element={<WatchesPage/>}/>  
        <Route path='menwear' element={<MenWearPage/>}/>  
        <Route path='Woman' element={<WomanPage/>}/>
        <Route path='Furniture' element={<FurniturePage/>}/>
        <Route path='Ac' element={<AcPage/>}/>
        <Route path='Kitchen' element={<KitchenPage/>}/>
        <Route path='Speakers' element={<SpeakersPage/>}/>
        <Route path='Tv' element={<TvPage/>}/>
        <Route path='Books' element={<BooksPage/>}/>
        <Route path='Fridge' element={<FridgePage/>}/>
      </Routes>
    </div>
  )
}

export default App
