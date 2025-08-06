import logo from './logo.svg';
import './App.css';
import VehicleMap from './components/VehicleMap';
import VehicleList from './components/VehicleList';

function App() {
  return (
    <div className="App">
     <VehicleList />
     <h2 style={{ textAlign: 'center' }}>Live Vehicle Map</h2>
     <VehicleMap />
     <h2 style={{ textAlign: 'center' }}>Thank You</h2>
    </div>
  );
}

export default App;
