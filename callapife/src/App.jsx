import React, { useEffect, useState } from 'react'

const App = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

 const handleAdd = () => {
  fetch("http://localhost:3000/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price, stock })
  })
    .then((res) => res.json())
    .then(() => {
      loadProducts();
      setName("");
      setPrice("");
      setStock("");
    });
};

  return (
    <div className='container mt-4'>
      <h1 className='mb-4'>Products list</h1>
      <div className='card p-3 mb-4'>
  <h5>Add Product</h5>
  <div className='row g-2'>
    <div className='col'>
      <input type="text" className='form-control' placeholder='Product Name'
      value={name} onChange={(e) => setName(e.target.value)} />
    </div>
    <div className='col'>
      <input type="number" className='form-control' placeholder='Product Price' value={price} onChange={(e) => setPrice(e.target.value)} />
    </div>
    <div className='col'>
      <input type="number" className='form-control' placeholder='Product Stock' value={stock} onChange={(e) => setSt(e.target.value)} />
    </div>
    <div className='col-auto'>
      <button className='btn btn-primary' onClick={handleAdd}>
        Add
      </button>
    </div>
  </div>
</div>

      <table className='table table-bordered table-striped'>
        <thead className='table-dark'>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prd) => (
            <tr key={prd.id}>
              <td>{prd.id}</td>
              <td>{prd.name}</td>
              <td>{prd.price}</td>
              <td>{prd.stock}</td>
              <td>
  <button className='btn btn-danger btn-sm' onClick={()
  => handleDelete(prd.id)}>Delete</button>
</td>
            </tr>
          ))}
        </tbody>
        <tfoot className='table-secondary'>
          <tr>
            <td colSpan="2" className='fw-bold text-end'>Total Price:</td>
            <td colSpan="2" className='fw-bold'>{totalPrice.toLocaleString()} ฿</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default App