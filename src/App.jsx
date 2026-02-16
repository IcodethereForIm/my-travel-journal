//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import {Header} from "./components/header"
import Entry  from './components/entries'
import { Data } from './assets/Data/entryData'

function App(){
  const newData = Data.map((data)=>{
   return(
   <Entry
    
    object = {data}
    />
  )
  })

return(
  <>
    <Header/>
    {newData}
  </>
  )
}

export default App