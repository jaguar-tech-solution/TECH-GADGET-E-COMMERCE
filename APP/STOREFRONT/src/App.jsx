import { BrowserRouter, Route , Routes } from 'react-router-dom'
import { AuthContextProvider } from './Context/AuthProvider'
import Home from './pages/Home'
import AuthPage from './pages/AuthPage'
import './App.css'
import { useAuth } from './Context/AuthContext'
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react'
import DashBoard from './pages/DashBoard'

//function to protect the route
function ProtectRoute({children}){
  const {isAuthenticated, isLoading} = useAuth();

  if(isLoading) return  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
  if(!isAuthenticated) return <Navigate to="/auth" replace/>
 return children;
}





function App() {

  return (
    <AuthContextProvider>
     <BrowserRouter>
        <Routes>
          <Route path='/' element= {<Home/>}/>
          <Route path='/auth' element={<Navigate to="/auth/login" replace />} />
          <Route path='/auth/:type' element={<AuthPage/>}/>
          <Route path='/dashboard' element ={<DashBoard/>}/>
        </Routes>
     
     </BrowserRouter>
     </AuthContextProvider>
  )
}

export default App
