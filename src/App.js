
import React from 'react'
import Home from './screens/Home';
import Login from './screens/Login';
import Signup from './screens/Signup';
import{
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import 'bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function App() {
  return (
    <Router>
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/createUser' element={<Signup/>}/>
      </Routes>
    </div>
    </Router>
  )
}
