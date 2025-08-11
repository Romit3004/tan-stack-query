import { BrowserRouter, Router, Route, Routes, Link } from 'react-router-dom'
import { QueryClientProvider , QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import './App.css'
import Home from './components/Home'
import SuperHeroes from './components/SuperHeroes'
import RQSuperHeroes from './components/RQSuperHeroes'

function App() {

  const queryClient = new QueryClient({defaultOptions:{queries:{refetchOnWindowFocus:false}}})

  return (
    <>

    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div>

          <nav>
            <ul>
              <li>
                <Link to='/'>Home</Link>
              </li>
              <li>
                <Link to='/super-heroes'>Traditional Super Heroes</Link>
              </li>
              <li>
                <Link to='/rq-super-heroes'>RQ Super Heroes</Link>
              </li>
            </ul>
          </nav>

          <Routes>
            <Route path = '/' element={<Home/>}></Route>
            <Route path = '/super-heroes' element={<SuperHeroes/>}></Route>
            <Route path = '/rq-super-heroes' element={<RQSuperHeroes/>}></Route>
          </Routes>

        </div>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} position="bottom-right"/>
    </QueryClientProvider>
    </>
  )
}

export default App
