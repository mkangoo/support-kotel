import logoPng from '../assets/img/logo.png'

function Header() {
  return (
    <div>
      <header>
        <div className="header--container">
          <img
            width="38"
            src={logoPng}
            alt="Логотип г.о. Котельники"
          />
          <div className="header__logo"></div>
        </div>
      </header>
    </div>
  )
}

export default Header
