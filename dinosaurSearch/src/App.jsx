/*
Dinosaur Search
Last edited by: J. McCarrick 11/23/2025
*/

import './App.css'
import { useState } from 'react';
import ListData from './components/ListData';

// Main App component
function App(){
  // State variable to store the search input value
  const [search, setSearch] = useState('');

  return (
    <>
    {/* Main container for the search input and results */}
    <div>
      <h2>Search for a Dinosaur by Diet</h2>
      {/* Input field for dinosaur diet search */}
      <input type="text" placeholder='carnivore, herbivore, omnivore ...'
      value={search} // Binds the input value to the 'search' state
      onChange={(e)=>setSearch(e.target.value)} // Updates the 'search' state on input change
      className="form-control"/>
    </div>
    {/* Container for the dinosaur list table */}
    <div>
      <table className='table table-striped'>
        <thead>
          <tr>
            <th className='text-start image-column'>Image</th>
            <th className='text-start'>Name</th>
            <th className='text-start'>Speciality</th>
          </tr>
        </thead>
        <tbody>
          <ListData value={search}/> {/* Pass the search value as a prop to ListData */}
        </tbody>
      </table>
    </div>
    </>
  )
}

export default App;