import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import UserPage from './pages/user/UserPage'
import UserAddPage from './pages/user/UserAddPage'
import UserEditPage from './pages/user/UserEditPage'
import DashboardPage from './pages/DashboardPage'
import SamplePage from './pages/SamplePage'
import TodoList from './sample/TodoList'
import Table from './sample/Table'

function App() {

  return (
   <BrowserRouter>
    <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/sample'>
            <Route index element={<SamplePage/>}/>
            <Route path='todo' element={<TodoList/>}/>
            <Route path='table' element={<Table/>}/>
        </Route>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/dashboard' element={<DashboardPage/>}/>
        <Route path='/users'>
            <Route index element={<UserPage/>}/>
            <Route path='add'element={<UserAddPage/>}/>
            <Route path='edit'element={<UserEditPage/>}/>
        </Route>
    </Routes>
   </BrowserRouter>
  )
}

export default App
