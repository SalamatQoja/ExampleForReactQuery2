import { Route, Routes } from 'react-router'
import './App.css'
import LoginPage from './page/LoginPage'
import { AdminPanel } from './page/AdminPanel'
import StoresList from './page/StoresList'
import { Toaster } from 'sonner'
import { EmployessPage } from './page/Employess'
import { ClientsPage } from './page/ClientsPage'

function App() {
  return (
    <>
      <Routes>
        <Route path="/superadmin" element={<AdminPanel />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/store" element={<StoresList />} />
        <Route path="/employees" element={<EmployessPage />} />
        <Route path="/clients" element={<ClientsPage />} />
       
      </Routes>
      <Toaster />

    </>
  )
}

export default App
