import React from 'react'

function Card({item}) {
  return (
    <div>

<div className="card bg-base-100 w-60 shadow-sm hover:scale-90 duration-100">
  <figure>
    <img
      src={item.img}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {item.name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>{item.title}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">price= {item.price}</div>
      <div className="badge badge-outline"> category={item.category}</div>
    </div>
  </div>
</div>
    </div>
  )
}

export default Card