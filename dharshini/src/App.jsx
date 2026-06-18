import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import Contact from "./Contact";
import Facilities from "./Facilities";
import Rooms from "./Rooms";
import BookNow from "./BookNow";
import Booked from "./Booked";
import Home from "./Home";
import "./Home.css";
import "./Login.css";
import "./Rooms.css";
import "./Facilities.css";
import "./Contact.css";
import "./Signup.css";
import "./BookNow.css";
import "./Booked.css";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Facilities" element={<Facilities />} />
        <Route path="/Rooms" element={<Rooms />} />
        <Route path="/BookNow" element={<BookNow />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Booked" element={<Booked />} />
         <Route path="/Home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;