// Version 1 (in class): function Cart(props) { ... props.nameee ... }
// Version 2: destructuring the props object directly in the parameters
function Cart({ nameee, colorrr }) {
  return (
    <div className="card card-body mb-2" style={{ borderLeft: `6px solid ${colorrr}` }}>
      <h5 className="mb-1">My Name is: {nameee}</h5>
      <h6 className="mb-0">My Color is: <span style={{ color: colorrr }}>{colorrr}</span></h6>
    </div>
  )
}
export default Cart
