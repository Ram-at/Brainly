import Dashboard from "./pages/DashBoard";
import { Signin } from "./pages/Signin";
import {BrowserRouter as Router , Routes, Route} from 'react-router-dom'
import { Signup } from "./pages/Signup";
import { RequireAuth } from "./components/RequireAuth";

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/signin" element={<Signin/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/dashboard" element={
          <RequireAuth>
            <Dashboard/>
          </RequireAuth>

        }/>
        
      </Routes>
    </Router>
  )
}

export default App;
