import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // fetch("http://127.0.0.1:8000/hello")  
      fetch("/hello")                        // Added http://127.0.0.1:8000/ in package.json as a proxy.
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);                  // empty array = run only once (like componentDidMount)
  return (
    <div className="App">
      <h1>React + FastAPI App</h1>
      <p>Backend says: {message}</p>
    </div>
  );
}

export default App;
