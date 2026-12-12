// children = the JSX written between <Card> and </Card>
function Card({ title, children }) {
  return (
    <div className="card mb-3">
      <div className="card-header fw-bold">{title}</div>
      <div className="card-body">
        {children}
        <hr />
        <small className="text-muted">children[0] is: </small>{children[0]}
      </div>
    </div>
  )
}
export default Card
