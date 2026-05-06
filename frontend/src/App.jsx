import { BrowserRouter, Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Home from './components/pages/Home.jsx'  
import AllCourses from './components/pages/AllCourses.jsx'
import Detail from './components/pages/Detail.jsx'
import Login from './components/pages/Login.jsx'
import Register from './components/pages/Register.jsx'
import WatchCourse from './components/pages/account/WatchCourse.jsx'
import MyCourses from './components/pages/account/MyCourses.jsx'
import Checkout from './components/pages/Checkout.jsx'
import MyLearning from './components/pages/account/MyLearning.jsx'
import ChangePassword from './components/pages/account/ChangePassword.jsx'  
import Dashboard from './components/pages/account/Dashboard.jsx'
import { Toaster } from 'react-hot-toast'
import RequireAuth from './components/common/RequireAuth.jsx'
import { AuthProvider } from './components/context/Auth.jsx'  
import CreateCourse from './components/pages/account/courses/CreateCourse.jsx'
import EditCourse from './components/pages/account/courses/EditCourse.jsx'
import EditLesson from './components/pages/account/courses/EditLesson.jsx'  
 
function App() {

  return (
   <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Allcourses" element={<AllCourses />} />
      <Route path="/detail/:id" element={<Detail />} />
      <Route path="/account/login" element={<Login />} />
      <Route path="/account/register" element={<Register />} />
      <Route path="/account/my-courses" element={<MyCourses />} />
      <Route path="/account/checkout" element={<Checkout />} />
      <Route path="/account/change-password" element={<ChangePassword />} />

      <Route path="/account/my-learning" element={
        <RequireAuth>
          <MyLearning /> 
          </RequireAuth>
          } />
      <Route path="/account/watch-course/:id" element={
        <RequireAuth>
          <WatchCourse/>
        </RequireAuth>
      } 
      />
      <Route path="/account/dashboard" element={
        <RequireAuth>
          <Dashboard />
        </RequireAuth>
      } />
      <Route path="/account/courses/create" element={
        <RequireAuth>
          <CreateCourse />
        </RequireAuth>
      } />
      <Route path="/account/courses/edit/:id" element={
        <RequireAuth>
          <EditCourse />
        </RequireAuth>
      } />
      <Route path="/account/courses/edit-lesson/:id/:courseId" element={
        <RequireAuth>
          <EditLesson />
        </RequireAuth>
      } />

    </Routes>
    </BrowserRouter>
    <Toaster
  position="top-center"
  reverseOrder={false}
/>


   </>
  )
}

export default App
