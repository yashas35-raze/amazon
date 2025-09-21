
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Usercnnction from './Component/USER/userRoutes/Usercnnction';
import Admincnnction from './Component/ADMIN/adminRoutes/Admincnnction';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/User" />} />
          <Route path="/User/*" element={<Usercnnction />} />
          <Route path="/Admin/*" element={<Admincnnction />} />
           
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;