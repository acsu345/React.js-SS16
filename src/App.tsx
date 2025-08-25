
import './App.css'
import Button from './components/Button'
import ClickCounnter from './components/ClickCounnter'
import LoginStatus from './components/LoginStatus'
import ShoppingCart from './components/ShoppingCart'
import SubjectList from './components/SubjectList'
import ThemeSwitcher from './components/ThemeSwitcher'
import UserForm from './components/UserForm'

function App() {


  return (
    <>
        <SubjectList/>
      
      <div>
        <LoginStatus/>
      </div>
      <div>
        <Button/>
      </div>
      <div>
        <ClickCounnter/>
      </div>
      <div>
        <UserForm/>
      </div>
      <div>
        <ThemeSwitcher/>
      </div>
      <div>
        <ShoppingCart/>
      </div>
    </>
  )
}

export default App
