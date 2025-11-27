import React from 'react'
import{BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import Home from './components/Home'
import Products from './components/Products'
import AddProduct from './components/AddProduct'

const App = () => {
  return (
    <>
    <Router> 
      <nav className='bg-amber-800 shadow-lg'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <ul className='flex space-x-6 gap-4 py-4'> 
            <li> 
              <Link to="/" className=' bg-amber-800 text-white hover:text-gray-300'>Home</Link>

            </li>
            <li> 
              <Link to="/products" className=' bg-amber-800 text-white hover:text-gray-300'>Products</Link>

            </li>

            <li> 
              <Link to="/addproduct" className=' bg-amber-800 text-white hover:text-gray-300'>Add Product</Link>

            </li>
          </ul>

        </div>

      </nav>

      {/* Routes */}
      <Routes> 

        <Route  path='/' element={<Home />}/>
        <Route  path='/products' element={<Products />}/>
        <Route  path='/addproduct' element={<AddProduct />}/>
           </Routes>

    </Router>
    </>
  
  )
}

export default App
