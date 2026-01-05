import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import ClientList from './components/ClientList'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Gallery />
      <ClientList />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App
