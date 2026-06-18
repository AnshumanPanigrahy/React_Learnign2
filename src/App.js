
import './App.css';
import {Link,Routes,Route,NavLink} from 'react-router-dom'
import {Cart} from "./pages/Cart";
import {Home} from "./pages/Home";
import {About} from "./pages/About";

function App() {
    const getStyles=({isActive})=>{
        return {
            color: isActive ? 'red' : 'green'
        }
    }
  return (
    <div className="App">
      <NavLink to="/" style={getStyles}>Home</NavLink> ||
      <NavLink to="/cart" style={getStyles}>Cart</NavLink> ||
      <NavLink to="/about" style={getStyles}>About</NavLink>

      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/about" element={<About/>}/>
      </Routes>

    </div>
  );
}

export default App;
