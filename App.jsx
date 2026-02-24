import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createRoot } from 'react-dom/client';

function App() {

  return (
    <>
      <Header />
      <List />
      <List />
    </>
  );
}



 

function List() { 
 const items = ['Apples', 'Bananas', 'Cherries', 'Strawberries']; 
 return ( 

   <div>  
    <ul>
     {items.map((item) => <li>{item}</li>)}
      </ul>
   </div> 

 ); 

};  

createRoot(document.getElementById('root')).render(<List />);

function Header() {
  return (
    <h1>My Grocery List</h1>
  );
}

export default App; 