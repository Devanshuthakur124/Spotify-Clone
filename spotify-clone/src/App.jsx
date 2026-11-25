import React, { useEffect, useState } from 'react'
import AppRouter from './router/AppRouter'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebase";

const App = () => {
 
  return (
    <>
<AppRouter />
    </>
  )
}

export default App