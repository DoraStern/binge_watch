import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavbarComponent from './components/NavbarComponent';
 // Import the other JavaScript file
 import User from './components/Register';
 import Home from './pages/Home'
 

function App(props) {
  return (
    <>
    <NavbarComponent/>
    <Home/>
    </>
  );
 
}

export default App;
