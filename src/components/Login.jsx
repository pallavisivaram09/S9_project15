function Login({ onLogin }) {

  const handleSubmit = (e) => {
    e.preventDefault()

    const username = e.target.username.value
    const password = e.target.password.value

    onLogin(username,password)
  }

  return (

    <div className="login-container">

      <div className="login-card">

        <h2 className="login-title">Login Page</h2>

        <form onSubmit={handleSubmit}>

          <input
          type="text"
          name="username"
          placeholder="Enter Name"
          className="login-input"
          required
          />

          <input
          type="password"
          name="password"
          placeholder="Enter Password"
          className="login-input"
          required
          />

          <button type="submit" className="login-btn">
          Login
          </button>

        </form>

      </div>

    </div>

  )

}

export default Login