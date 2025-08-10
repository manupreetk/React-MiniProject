import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import AddUser from './components/AddUser';
import UserList from "./components/UserList";

//JSX
//combination of js and html 
//js function with html tags inside

//Component
//PROPS: properties
//we can pass info to our components
//name is the prop you arepassing to your card component


//state and HOOKS
//state is the brain of React app
//
function Card({name}){
  return(
    <div>
      {name}
    </div>
  )
}
function App() {
  //called the card component in the main app component
  
  const [userDetails, setUserDetails]=useState([
    {id: 1, username: "Aakriti", age:"21", gender:"Female"},
    {id: 2, username: "Arjun", age:"22", gender:"Male"}
  ]);
  return (
  <div className='App'>
    <section id='UserCard'>
    <h1 style={{textAlign:"center"} }>User Cards</h1></section>
      <AddUser setUserDetails={setUserDetails}/>
      <UserList userData={userDetails}/>
    </div>
  );
}
export default App;

