import { useState } from 'react';
import logo from './logo.svg';


function App() {
  const [count, setCount] = useState(1);
  
  return (
    <div className="App">
    <button onClick={
      () => {
        setCount(count + 5);
      }
    }>Click to increase</button>  
    <h1>{count}</h1>
    </div>
  );
}

export default App;
