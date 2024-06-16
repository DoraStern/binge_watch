import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
 // Import the other JavaScript file
import { AuthProvider } from './components/AuthContext';
import Discover from './pages/Discover';



 function App(props) {
    return (
      <AuthProvider> {/* Wrap the entire App with AuthProvider */}
        
        <Discover />
      </AuthProvider>
    );
  }

export default App;
