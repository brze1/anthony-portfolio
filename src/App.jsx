import './App.css'
import Header from './components/layout/Header.jsx'
import ContactBar from './components/layout/ContactBar.jsx'
import Divider from './components/layout/Divider.jsx'
import CardContainer from './components/layout/CardContainer.jsx'

function App() {
  return (
    <>
    <Header></Header>
    <Divider></Divider>
    <ContactBar/>
    <CardContainer/>
    </>
  )
}

export default App
