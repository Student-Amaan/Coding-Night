import {Navbar} from "./Components/Navbar"
import Cart from "./Pages/Cart"
import Home from "./Pages/Home"
import Product from "./Pages/Product"
import {BrowserRouter as Router,Route,Routes}from 'react-router-dom'


function App() {

  return (
    <>
    <Router>
      <div className="bg-gray-100 min-h-screen text-gray-800">
        <Navbar/>
        <Routes>
          <Route path = '/' element={<Home />}/>
          <Route path = '/products' element={<Product/>}/>
          <Route path='/cart' element={<Cart/>}/>
        </Routes>
      </div>
    </Router>
    </>
  )
}

export default App
