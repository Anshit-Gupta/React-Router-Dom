import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Param from './components/Param';
import YT from './components/YT';
import Insta from './components/Insta';
import Notfound from './components/Notfound';

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>
      <Home />
      <Navbar/>      
      </div> ,
  },
  {
    path: "/about",
    element: <div>
      <About />
      <Navbar/>
      </div>,
      children:[
        { path:"insta",
          element:<Insta/>
        },
        { path:"yt",
          element:<YT/>
        },
      ]
  },
  {
    path: "/contact",
    element: <div>
      <Contact />
      <Navbar/>
      </div>,
  },
  {
    path:"/student/:id",
    element:<div>
      <Param />
      <Navbar/>
      </div>,
  },
  {
    path:'*',
    element:<Notfound/>
  }
]);

// as we want the navbar on every page we added it here isteqad of manually addeing on each place
const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
      
    </div>
  )
}

export default App
