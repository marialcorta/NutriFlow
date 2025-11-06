import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';

import AppleLogo from '../icons/applelogo.png';
import FacebookLogo from '../icons/facebooklogo.png';
import GoogleLogo from '../icons/googlelogo.png';
import Diet from '../icons/diet.png';

const LoginScreen = ({ setPage, setIsLoggedIn }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    // Simulación de llamada a API
    if (username === 'test' && password === 'pass') {
      setIsLoggedIn(true);
      setPage('home');
    } else {
      setError('Credenciales inválidas. Usa "test" / "pass"');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-4">
      <Card cursor="cursor-default" className="max-w-4xl w-full flex flex-col md:flex-row p-8">
        <div className="w-full md:w-1/2 p-4">
          <h2 className="text-4xl font-bold mb-6 text-center md:text-left">Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input label="Username" value={username} id="username" onChange={(e) => setUsername(e.target.value)} />
            <Input label="Password" type="password" value={password} id="password" onChange={(e) => setPassword(e.target.value)} />

            {error && <p className="text-red-500 text-sm">{error}</p>}
            
            <a href="#" className={`block text-right text-sm ${COLOR_ACCENT} hover:underline`}>Olvidaste tu contraseña?</a>
            
            <button
              type="submit"
              className={`w-full py-3 mt-4 rounded-lg font-bold ${COLOR_BUTTON} shadow-md transition duration-150`}
            >
              INICIAR SESION
            </button>
          </form>

          <div className="text-center mt-6">
            <p className={`mb-3 ${COLOR_TEXT}`}>- Inicia sesión con -</p>
            <div className="flex justify-center space-x-4">
              <button className="p-3 bg-white rounded-full shadow-md hover:bg-gray-100">
                <img src={GoogleLogo} alt="Google" className="w-6 h-6" />
              </button>
              <button className="p-3 bg-white rounded-full shadow-md hover:bg-gray-100">
                <img src={AppleLogo} alt="Apple" className="w-6 h-6" />
              </button>
              <button className="p-3 bg-white rounded-full shadow-md hover:bg-gray-100">
                <img src={FacebookLogo} alt="Facebook" className="w-6 h-6" />
              </button>
            </div>
            <p className={`mt-4 ${COLOR_TEXT}`}>
              No tenes una cuenta? <a href="#" onClick={() => setPage('register')} className={`${COLOR_ACCENT} font-bold hover:underline`}>Crear cuenta</a>
            </p>
          </div>
        </div>

        <div className="hidden md:flex w-full md:w-1/2 p-4 items-center justify-center bg-lime-100 rounded-xl">
            <img 
                src={Diet} 
                alt="Ilustración de comida saludable" 
                className="max-w-full h-auto rounded-lg"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x400/e6f9e2/000?text=Comida" }}
            />
        </div>
      </Card>
    </div>
  );
};

export default LoginScreen;
