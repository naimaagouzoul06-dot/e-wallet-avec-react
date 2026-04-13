import Header from './compenent/header';
import Footer from './compenent/footer';
import LandingPage from './compenent/index'; 
import Dashboard from "./compenent/dashboard.jsx";
import Login from './compenent/login';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      
      <Dashboard /> 

      <Footer />
    </div>
  );
}

export default App;