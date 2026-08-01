import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PostDetailsPage from './pages/PostDetailsPage';
import NewPostPage from './pages/NewPostPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:id" element={<PostDetailsPage />} />
          <Route path="/add-post" element={<NewPostPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
