import { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [isLampOn, setIsLampOn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleToggleLamp = () => {
    setIsLampOn(!isLampOn);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  return (
    <div className={`login-wrapper ${isLampOn ? 'lamp-on' : 'lamp-off'}`}>
      <div className="lamp-container">
        <div className="cord"></div>
        <div className="lamp-shade"></div>
        <div className={`bulb ${isLampOn ? 'on' : 'off'}`} onClick={handleToggleLamp}>
          <div className="filament"></div>
        </div>
        <div className="pull-string" onClick={handleToggleLamp}>
          <div className="pull-ring"></div>
        </div>
      </div>

      <div className={`login-form-container ${isLampOn ? 'visible' : 'hidden'}`}>
        <h2>Bem-vindo(a)</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu email"
              required
            />
          </div>
          <div className="input-group">
            <label>Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite sua senha"
              required
            />
          </div>
          <button type="submit" className="login-btn">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
