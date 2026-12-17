import { Suspense, lazy, useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

const ArticlePage = lazy(() => import("./pages/ArticlePage"));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
const Profile = lazy(() => import('./components/Profile'))
const Settings = lazy(() => import('./components/Settings'))
const SignIn = lazy(() => import('./components/SignIn'))
const SignUp = lazy(() => import('./components/SignUp'))
const Layout = lazy(() => import('./components/Layout'))
const NewArticle = lazy(() => import('./pages/NewArticle'))
const EditArticle = lazy(() => import('./pages/EditArticle'))

import { UserContext } from "./components/UserContext";
import ProtectRoute from "./components/ProtectRoute";
import GuestRoute from "./components/GuestRoute";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
    {
    path: "/",
    element: <ArticlesPage />,
  },
  {
    path: "/articles",
    element: <ArticlesPage />,
  },
  {
    path: "/articles/:slug",
    element: <ArticlePage />,
  },
  {
    element: <GuestRoute />,
    children: [
      {
    path: '/sign-in',
    element: <SignIn />
  },
  {
    path: '/sign-up',
    element: <SignUp />
  },
    ]
  },
  {
    element: <ProtectRoute />,
    children: [
      {
    path: '/profile',
    element: <Profile />
  },
  {
    path: '/settings',
    element: <Settings />
  },
  {
    path: '/new-article',
    element: <NewArticle />
  },
  {
    path: '/articles/:slug/edit',
    element: <EditArticle />
  }
    ]
  }
    ]
  }
], {
  basename: "/react_4block13_project/"
  });

function App() {
  const [isAuth, setIsAuth] = useState(Boolean(localStorage.getItem('token')))
  const [username, setUsername] = useState('')
  const [image, setImage] = useState<null | string>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (token) {
      fetch('https://realworld.habsida.net/api/user', {
        method: 'GET',
        headers: {
          'Authorization': `Token ${token}`
        }
      })
      .then((response) => {
        if(response.status === 401) {
          localStorage.removeItem('token')
          setIsAuth(false)
          setUsername('')
          throw new Error('401 ошибка')
        } else if (!response.ok) {
          throw new Error('Ошибка')
        }
        return response.json()
      })
      .then((data) => {
        setUsername(data.user.username)
        setImage(data.user.image)
      })
      .catch((error) => console.log(error))
    }
  }, [])

  return (
    <UserContext.Provider value={{
      username,
      setUsername,
      isAuth,
      setIsAuth,
      image,
      setImage
    }}>
      <Suspense fallback={<p>Loading...</p>}>
      <RouterProvider router={router} />
      </Suspense>
    </UserContext.Provider>
  );
}

export default App;
