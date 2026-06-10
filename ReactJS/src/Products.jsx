import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({});

  const url = import.meta.env.VITE_API_URL + "/products";

  const handleCreateProduct = async () => {
    await axios.post(`${url}/createProduct`, product);
    fetchProducts();
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${url}/get`);
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteProduct = async (productId) => {
    await axios.delete(`${url}/delete/${productId}`);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h3>Products</h3>

      <p>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) =>
            setProduct({ ...product, name: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Description"
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          onChange={(e) =>
            setProduct({ ...product, price: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Rating"
          onChange={(e) =>
            setProduct({ ...product, rating: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          onChange={(e) =>
            setProduct({ ...product, imageUrl: e.target.value })
          }
        />

        <button onClick={handleCreateProduct}>Add</button>
      </p>

      <ol>
        {products &&
          products.map((product) => (
            <li key={product._id}>
              <Link to={`/admin/editProduct/${product._id}`}> {product.name} </Link>
              {" - "}
              {product.description}
              {" - Rs."}
              {product.price}
              {" - Rating:"}
              {product.rating}
              <button onClick={() => deleteProduct(product._id)}>
                Delete
              </button>
            </li>
          ))}
      </ol>
    </div>
  );
}