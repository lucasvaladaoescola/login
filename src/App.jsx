import { useState } from 'react'
import logo from "./assets/Nubank.png"
import "./App.css";

function App() {
  return (
    <div className="container">

      <div className="left"></div>

      <div className="right">
        <div className="login-box">
          <div className="logo"><img src={logo} alt="" /></div>
          <h2>Fazer login</h2>

          <div className="input-group">
            <input type="text" placeholder="Digite seu login..." />
          </div>

          <div className="input-group">
            <input type="password" placeholder="Digite sua senha..." />
          </div>

          <button>Entrar</button>

          <a href="#" className="forgot">
            Esqueci meu login ou senha
          </a>
        </div>
      </div>

    </div>
  );
}

export default App;