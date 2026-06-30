import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './component/About/About.css';
import './index.css'


import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Route from './component/Route.jsx';
import About from './component/About/About.jsx';
import Privacy from './component/Privacy/Privacy.jsx';
import Fullstack from './component/Fullstackdev/Fullstack.jsx';
import Videoeditor from './component/Videoeditor/Videoeditor.jsx';
import Uiux from './component/Uiux/Uiux.jsx'
import Digitalmarketing from './component/Digitalmarketing/Digitalmarketing.jsx'
import Onlinecourse from './component/Onlinecourse/Onlinecourse.jsx';
import Test from './component/Test/Test.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Route />,
    children:[
      {
        path: "About",
        element: <About />
      },
      {
        path: "Privacy",
        element: <Privacy />
      },
      {
        path: "Fullstack",
        element: <Fullstack />
      },
      {
        path: "Videoeditor",
        element: <Videoeditor />
      },
      {
        path: "Digitalmarketing",
        element: <Digitalmarketing />
      },
      {
        path: "Uiux",
        element: <Uiux />
      },
      {
        path: "Onlinecourse",
        element: <Onlinecourse />
      },
      {
        path: "Test",
        element: <Test />
      }

    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
