
import { Route, Routes, NavLink } from 'react-router-dom';
import CreateBook from './components/CreateBook';
import ReadBooks from './components/ReadBooks';
import UpdateBook from './components/UpdateBook';
import DeleteBook from './components/DeleteBook';
import FindBooks from './components/FindBooks';
function App() {
  return (
    <div className="">
      <nav>
        <NavLink to="/api/read">View Books</NavLink><br />
        <NavLink to="/api/readone">Find Book</NavLink><br />
        <NavLink to="/api/create">Create Books</NavLink><br />
        <NavLink to="/api/update">Update Books</NavLink><br />
        <NavLink to="/api/delete">Delete Books</NavLink><br />
      </nav>
      <Routes>
        <Route path="/api/read" element={<ReadBooks />} />
        <Route path="/api/readone" element={<FindBooks />} />
        <Route path="/api/create" element={<CreateBook />} />
        <Route path="/api/update" element={<UpdateBook />} />
        <Route path="/api/delete" element={<DeleteBook />} />
      </Routes>
    </div>
  );
}

export default App;
