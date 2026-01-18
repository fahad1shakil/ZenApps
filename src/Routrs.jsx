import { createBrowserRouter } from "react-router";
import Home from './Home'
import Apps from './App'
import Installation from './Installation'
import MainLayout from "./MainLayout";
import ErrorPage from "./ErrorPage";
import HomeCard from "./HomeCard";
import Ratings from "./Ratings";


const router = createBrowserRouter([
  

  {
    
    path: '/',
    element: <MainLayout/>,
    
    children: [
{
    index: true,
    element: <Home />,
    loader: () => fetch("/HomeCardData.json"),

  },
  {
    path: '/Apps',
    element: <Apps/>,
  },
  {
    path: '/Installation',
    element: <Installation/>,
  },
  {
    path: '/',
    element: <HomeCard/>,
  },
  {
    path: '/Ratings/:id',
    element: <Ratings/>
  },

    ]
  },
  {
    path: '*',
    element: <ErrorPage/>
  }
  
])


export default router