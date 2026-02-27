import React from "react";
import './App.css';
// index.js or App.js
import '@fortawesome/fontawesome-free/css/all.min.css';
import GithubSearchApp from "./components/GithubSearchApp";

class App extends React.Component{
  render(){
    return(
      <div className="App">
        <nav className="navbar navbar-dark navbar-expand-sm bg-dark">
            <a href="/" className="navbar-brand">GitHub Profile Search App</a>
        </nav>
        <GithubSearchApp/>
        
      </div>
    )
  }
}

export default App;

