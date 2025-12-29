import { Link } from 'react-router';
import './Header.css'

export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-box">
          <Link to={'/'} className="header-logo">
            <img
              src="/image/logo.svg"
              alt="logo: abito"
              className="logo-image"
            />
            <span>Abito</span>
          </Link>
          <div className="header-control">
            <button className="btn btn-outline">Вход и регистрация</button>
            <button className="btn btn-primary">Подать объявление</button>
          </div>

          <div className="header-burger">
            <img src="/image/menu.svg" alt="burger" />
          </div>
        </div>
      </div>
    </header>
  );
};
