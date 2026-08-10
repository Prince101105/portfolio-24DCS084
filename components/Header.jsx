function Header({ name, themeColor }) {
  return (
    <header className="header" style={{ backgroundColor: themeColor }}>
      <h1>{name}'s Portfolio</h1>
      <p>Student and beginner React developer</p>
    </header>
  )
}

export default Header
