import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          WELCOME <code>TO</code> MY APP
        </p>
          <img src="/F1.jpeg" alt="F1" style={{ width: '600px', marginTop: '20px' }} />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          I AM DHEEKSHITH
        </a>
      </header>
    </div>
    
  );
}

export default App;
