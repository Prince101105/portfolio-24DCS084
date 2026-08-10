import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Footer from './components/Footer'
import './App.css'

function App() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React']

  return (
    <main className="portfolio">
      <Header name="Prince Patel" themeColor="#2563eb" />
      <About />
      <Skills skillList={skills} />
      <Footer email="prince@example.com" />
    </main>
  )
}

export default App
