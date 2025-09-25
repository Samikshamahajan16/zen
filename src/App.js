import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './my_component/Header';
import Home from './my_component/Home';
import About from './my_component/About';
import Footer from './my_component/Footer';
import Login from './my_component/Login';
import SignUp from './my_component/Sign_up';
import FeelGood from './my_component/FeelGood';
import Sleep from './my_component/Sleep';
import Stress from './my_component/Stress';
import Meditation from './my_component/Meditation';
import Moodtracker from './my_component/Moodtracker';


function App() {

  return (
    <Router>
      <Routes>
        
        <Route
          path="/"
          element={
            <>
              <Header title="ZEN" />
              <Home />
              <About/>
              <Footer />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Header title="ZEN" />
              <About />
              <Footer />
            </>
          }
        />

        
        <Route path="/login" element={<Login />} />
         <Route path ="/sign_up" element={<SignUp/>} />
         <Route path="/" element={<Home />} />
         <Route path="/feelgood" element={<FeelGood />} />
         <Route path="/sleep" element={<Sleep />} />
         <Route path="/stress" element={<Stress />} />
         <Route path="/meditation" element={<Meditation />} />
         <Route path="/Moodtracker" element={<Moodtracker />} />
         
      </Routes>
       
      
       </Router>
    
  );
}

export default App;
