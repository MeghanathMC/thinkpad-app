import React from 'react';
import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import NoteDetail from './pages/NoteDetail';


const App = () => {
  return (
    <div>
      <Routes>
        <Route  path ="/" element = {<HomePage/>}/>
        {/* this below route is dynamic id */}
        <Route  path ="/note/:id" element = {<NoteDetail/>}/>
        <Route  path ="/create" element = {<CreatePage/>}/>
      </Routes>
    </div>
  )
}

export default App