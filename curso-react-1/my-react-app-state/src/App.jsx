import './App.css'
import Counter from './components/Counter';
import ToggleButton from './components/ToggleButton';
import NameForm from './components/NameForm';
import CounterWithEffect from './components/CounterWithEffect';

function App() {

  return (
    <>
      <Counter />
      <ToggleButton />
      <br></br>
      <p1>Formulario de Nombre</p1>
      <NameForm />
      <br></br>
      <CounterWithEffect />
    </>
  )
}

export default App
