import logoPng from '../assets/img/logo.png'

function Header() {
  return (
    <header className="header">
      <div className="header--container">
        <img
          src={logoPng}
          alt="Логотип SOC"
          className="header__logo"
        />
        <div className="header__info">
          <h1 className="header__title">
            SOC: Центр мониторинга и реагирования
          </h1>
          <p className="header__subtitle">
            Оперативное выявление и анализ инцидентов информационной
            безопасности <br/> в администрации городского округа Котельники Московской области
          </p>
        </div>

        <button className="header__cta">Создать инцидент</button>
      </div>
    </header>
  )
}

export default Header
