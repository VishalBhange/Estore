import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './User/Page/Home';
// import Home from './User/Home';

function App() {
  return (
     <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
                <Route path="/" element={<Home />} /> 

      </Routes>
    </BrowserRouter>
  );
}

export default App;
