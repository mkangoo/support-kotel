function MessageForm() {
  return (
    <div>
      <section className="main">
        <div className="form">
          <div className="form-header">
            <h1 className="header">Заполните форму</h1>
          </div>

          <form className="form-input" action="#">
            <div className="input-name">
              <input
                type="text"
                id="name-input"
                name="name"
                placeholder="Имя"
                className="txt"
              />
            </div>
            <div className="input-message">
              <textarea
                placeholder="Сообщение"
                className="mes"
              ></textarea>
            </div>
          </form>

          <div className="button">
            <button className="btn">Отправить</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MessageForm
