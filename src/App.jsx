import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import ReactDOM from "react-dom/client";
import './App.css'
import Home from './Pages/Home'
import Body from './Body';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Body />
  </React.StrictMode>
);

export default App
