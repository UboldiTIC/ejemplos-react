import Card from "./components/Card/Card";
import CardStylesInLine from "./components/Card/CardStylesInLine";
import Button from "./components/Button/Button";
import Text from "./components/Text/Text";

function App() {

  return (
    <>
     <Card />
     <br></br>
     <CardStylesInLine />
      <br></br>
      <Button blue><p>Styled Button</p></Button>
      <br></br>
      <Button>Sin props</Button>
      <br></br>
      <Text />
    </>
  )
}

export default App
