// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext.jsx';

import Header   from './components/Header.jsx';
import Footer   from './components/Footer.jsx';
import Home     from './pages/Home.jsx';
import Login    from './pages/Login.jsx';
import Signup   from './pages/Signup.jsx';
import Contact  from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Header />
            <Routes>
              <Route path="/"        element={<Home />}     />
              <Route path="/login"   element={<Login />}    />
              <Route path="/signup"  element={<Signup />}   />
              <Route path="/contact" element={<Contact />}  />
              <Route path="*"        element={<NotFound />} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  );
}
