import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Product from "./pages/Product";
import Collections from "./pages/Collections";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetail from "./pages/ProductDetail";
import Nav from './component/Nav';
import { useContext } from 'react';
import { userDataContext } from './context/UserContext';
import Cart from './pages/Cart';
import PlaceOrder from "./pages/Placeorder";
import Order from "./pages/Order";
import NotFound from "./pages/NotFound"; // 404 Page

function App() {
  const { user } = useContext(userDataContext);
  let location = useLocation();

  return (
    <>
      {user && <Nav />}

      <Routes>
        <Route
          path='/login'
          element={user ? (<Navigate to={location.state?.from || "/"} />) : (<Login />)}
        />

        <Route
          path='/register'
          element={user ? (<Navigate to={location.state?.from || "/"} />) : (<Register />)}
        />

        <Route
          path='/'
          element={user ? <Home /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/about'
          element={user ? <About /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/collection'
          element={user ? <Collections /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/product'
          element={user ? <Product /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/contact'
          element={user ? <Contact /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/productdetail/:productId'
          element={user ? <ProductDetail /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/cart'
          element={user ? <Cart /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/placeorder'
          element={user ? <PlaceOrder /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        <Route
          path='/order'
          element={user ? <Order /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />

        
        <Route
          path='*'
          element={user ? <NotFound /> : <Navigate to="/login" state={{ from: location.pathname }} />}
        />
      </Routes>
    </>
  );
}

export default App;
