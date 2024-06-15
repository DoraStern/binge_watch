import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavbarComponent from './components/NavbarComponent';
 // Import the other JavaScript file
 import Home from './pages/Home'
import { AuthProvider } from './components/AuthContext';

 

 function App(props) {
    return (
      <AuthProvider> {/* Wrap the entire App with AuthProvider */}
        <NavbarComponent />
        <Home />
      </AuthProvider>
    );
  }

export default App;
