function Footer({ email }) {
  return (
    <footer className="footer">
      <p>
        Contact me: <a href={`mailto:${email}`}>{email}</a>
      </p>
      <p>© 2026 Student Portfolio</p>
    </footer>
  )
}

export default Footer
