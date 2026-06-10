import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditProduct() {
  const [product, setProduct] = useState({});
  const url = import.meta.env.VITE_API_URL + "/products";

  const { productId } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await axios.patch(`${url}/updateproduct/${productId}`, product);
    navigate("/admin/products");
  };

  const fetchProduct = async () => {
    const res = await axios.get(`${url}/getProduct/${productId}`);
    setProduct(res.data.product);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div>
      Edit Product

      <p>
        <input
          type="text"
          defaultValue={product.name}
          onChange={(e) =>
            setProduct({ ...product, name: e.target.value })
          }
          placeholder="Name"
        />
      </p>

      <p>
        <input
          type="text"
          defaultValue={product.description}
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
          placeholder="Description"
        />
      </p>

      <p>
        <input
          type="number"
          defaultValue={product.price}
          onChange={(e) =>
            setProduct({ ...product, price: e.target.value })
          }
          placeholder="Price"
        />
      </p>

      <p>
        <input
          type="number"
          defaultValue={product.rating}
          onChange={(e) =>
            setProduct({ ...product, rating: e.target.value })
          }
          placeholder="Rating"
        />
      </p>

      <p>
        <input
          type="text"
          defaultValue={product.imageUrl}
          onChange={(e) =>
            setProduct({ ...product, imageUrl: e.target.value })
          }
          placeholder="Image URL"
        />
      </p>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}