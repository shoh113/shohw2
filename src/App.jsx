import { createBrowserRouter, RouterProvider, NavLink } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import RootLayout from "./layout/RootLayout"
import ContactMe from "./pages/ContactMe"
import ContactUs from "./pages/ContactUs"


import NotFound from "./pages/NotFound"

import Login from "./pages/Login"
import Ctr from "./pages/Ctr"
import { useEffect } from "react"


function App() {

  useEffect(()=>{
 fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(console.log);
  },[])

const router = createBrowserRouter([

  {
     path:"/",
     element: <RootLayout />,
     children: [

        {
    index: true,
    element: <Home />,

  },
  {
     path: "/contact",
    element: < Contact />,
    children: [
      {
        path: "me",
        element: <ContactMe />
      },
      {
           path: "Us",
        element: <ContactUs />
      }
    ]
  },
  
    {
     path: "/about",
    element: <About />,

  },
  
  {
     path: "*",
  element: <NotFound />,
  },
   
  {
      path: "/login",
    element: <Login />,
  },
      
   {
      path: "/ctr",
    element: <Ctr />,
  },
     
   ],
  },
,
 
]);


  return (
    <>
    <div>
  
      <RouterProvider router={router} />
     
    </div>




    </>
  )
}

export default App
