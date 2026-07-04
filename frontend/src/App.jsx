import {  Routes, Route} from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Authentication from './pages/Authentication';
import VideoMeetComponent from './pages/videoMeet';
import HomeComponent from './pages/home';

function App() {
 
  return (
    <>
  
    <Routes>
      <Route path='/' element={<LandingPage/>} />
      <Route path='/auth' element={<Authentication/>}/>
      <Route path='/home' element={<HomeComponent/>}/>
      <Route path='/:url' element={<VideoMeetComponent/>}/>
    </Routes>
  
    </>
  )
}

export default App
