import { useState } from "react";

export default function App() {

  const [products, setProducts] = useState([
    { id: 1, product: "Wireless Noise-Canceling Headphones", price: 299.99 },
    { id: 2, product: "Smart Home Security Camera", price: 89.50 },
    { id: 3, product: "Organic Green Tea (50 count)", price: 14.99 },
    // { id: 4, product: "Ergonomic Office Chair", price: 349.00 },
    // { id: 5, product: "Gaming Mechanical Keyboard", price: 129.99 },
    // { id: 6, product: "Stainless Steel Water Bottle", price: 24.95 },
    // { id: 7, product: "4K Ultra HD Monitor 27-inch", price: 450.00 },
    // { id: 8, product: "Portable Bluetooth Speaker", price: 59.99 },
    // { id: 9, product: "Men's Running Shoes", price: 110.00 },
    // { id: 10, product: "USB-C Fast Charger", price: 19.99 }
  ]);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {

    event.preventDefault();

    if (!productName || !productPrice) return;

    const newProduct = {
      id: 2222,
      product: productName,
      price: parseFloat(productPrice)
    }

    setProducts([...products, newProduct]);

    setProductName("");
    setProductPrice("");

  }


  return (
    <div>
      <h1>React Activity 5.2 - Product List</h1>

      <form onSubmit={handleSubmit} >
        <label>Product Name</label>
        <input type="text" value={productName} onChange={(e) => setProductName(e.currentTarget.value)} /><br />
        <label>Product Price</label>
        <input type="number" value={productPrice} onChange={(e) => setProductPrice(e.currentTarget.value)} /><br />
        <button type="submit">Add product</button>
      </form>

      <br />

      {products.map((product) =>
      (<div key={product.id} className="product-item">
        <p> {product.product} <span>{product.price}</span></p>
      </div>)
      )}




    </div>
  )
}