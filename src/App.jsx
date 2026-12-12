import Cart from './components/Cart'
import CartList from './components/CartList'
import Card from './components/Card'

// array of objects: the parent owns the data and passes it down as props
const person = [
  { id: 1, firstName: 'ahmed', lastName: 'hatem', color: 'black' },
  { id: 2, firstName: 'sayed', lastName: 'ali', color: 'red' },
  { id: 3, firstName: 'omar', lastName: 'khaled', color: 'green' },
  { id: 4, firstName: 'kareem', lastName: 'mahmoud', color: 'gold' },
  { id: 5, firstName: 'fouad', lastName: 'hassan', color: 'blue' },
]

function App() {
  return (
    <div className="container py-4">
      <h1 className="mb-4">Props, map, if &amp; ternary</h1>

      <h4 className="section">1. Props – attributes you pass to a component</h4>
      <Cart nameee="ahmed" colorrr="black" />
      <Cart nameee="sayed" colorrr="red" />

      <h4 className="section">2. Passing values from an array</h4>
      <Cart nameee={person[1].firstName + ' ' + person[1].lastName} colorrr={person[1].color} />

      <h4 className="section">3. children – whatever you put between the tags</h4>
      <Card title="Card with children">
        <h5>Hiii2</h5>
        <h5>Hiii3</h5>
        <h5>Hiii4</h5>
      </Card>

      <h4 className="section">4–6. Whole array as one prop + map + if + ternary</h4>
      <CartList allData={person} />
    </div>
  )
}
export default App
