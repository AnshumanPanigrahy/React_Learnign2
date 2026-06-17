
import './App.css';
import {Link,Routes,Route} from 'react-router-dom'
import {Cart} from "./pages/Cart";
import {Home} from "./pages/Home";
import {About} from "./pages/About";

function App() {
  return (
    <div className="App">
      <Link to="/">Home</Link> ||
      <Link to="/cart">Cart</Link> ||
      <Link to="/about">About</Link>

      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/about" element={<About/>}/>
      </Routes>

    </div>
  );
}

export default App;
