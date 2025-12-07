import './App.css'
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import LogIn from './components/Pages/LogIn/LogIn';
import PostPage from './components/Pages/Posts/PostPage';
import ContactsPage from './components/Pages/Home/Contacts/ContactsPage';
import Posts from './components/Pages/Home/Posts/HomePosts';
import Registration from './components/Pages/Registration/Registration';
import { LayoutWithoutHeader, LayoutWithHeader } from "./AppFunction/AppFunction";
import Admin from './components/Pages/Admin/Admin';
import Footer from './components/Footer/Footer';

const App = () => {
  const theme = createTheme();
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Routes>
          <Route element={<LayoutWithHeader />}>
            <Route path="/" element={<Registration />} />
            <Route path="/LogIn" element={<LogIn />} />
            <Route path="/PostPage" element={<PostPage />} />
          </Route>
          <Route element={<LayoutWithoutHeader />}>
            <Route path='/ContactsPage' element={<ContactsPage />} />
            <Route path="/HomePosts" element={<Posts />} />
            <Route path="/contacts/:phone" element={<Admin />} />
          </Route>
        </Routes>
        <Footer />
      </ThemeProvider>
    </div>
  )
}
export default App
