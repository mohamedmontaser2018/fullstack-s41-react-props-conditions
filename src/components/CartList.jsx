import { useState } from 'react'

function CartList({ allData }) {
  const [mode, setMode] = useState('map')

  return (
    <div>
      <div className="btn-group mb-3">
        {['map', 'if', 'ternary'].map((m) => (
          <button key={m} className={'btn ' + (mode === m ? 'btn-dark' : 'btn-outline-dark')} onClick={() => setMode(m)}>{m}</button>
        ))}
      </div>

      <div className="row g-3">
        {allData.map(function (result) {
          // 4) plain map: every item → JSX, each with a unique key
          if (mode === 'map') {
            return (
              <div className="col-md-4" key={result.id}>
                <Person result={result} />
              </div>
            )
          }
          // 5) if / else if / else inside map
          if (mode === 'if') {
            if (result.id > 2) {
              return <div className="col-md-4" key={result.id}><Person result={result} /></div>
            } else if (result.id === 2) {
              return <div className="col-md-4" key={result.id}><div className="alert alert-info h-100">Hii (id 2)</div></div>
            } else {
              return <div className="col-md-4" key={result.id}><div className="alert alert-secondary h-100">Not In Range</div></div>
            }
          }
          // 6) ternary: condition ? (if true) : (if false)
          return result.id > 2 ? (
            <div className="col-md-4" key={result.id}><Person result={result} /></div>
          ) : (
            <div className="col-md-4" key={result.id}><div className="alert alert-warning h-100">Not In Range</div></div>
          )
        })}
      </div>
    </div>
  )
}

function Person({ result }) {
  return (
    <div className="card card-body h-100">
      <h5>My Name is {result.firstName} {result.lastName}</h5>
      <h6>My color is <span style={{ color: result.color }}>{result.color}</span></h6>
      <small className="text-muted">My id is {result.id}</small>
    </div>
  )
}

export default CartList
