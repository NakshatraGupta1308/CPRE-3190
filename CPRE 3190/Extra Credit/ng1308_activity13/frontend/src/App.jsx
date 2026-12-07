/*
  Author: Nakshatra Gupta
  ISU Netid: ng1308@iastate.edu
  Date: Dec 03, 2026
  Activity 13 - FakeStore catalog frontend.
  Calls the Express + MySQL backend (http://127.0.0.1:8081) with fetch:
    GET    /catalog       show all products
    GET    /catalog/:id   show one product
    POST   /catalog       add a new product
    PUT    /catalog/:id   update a product's price
    DELETE /catalog/:id   remove a product
*/
import { useState, useEffect } from "react";

const API = "http://127.0.0.1:8081/catalog";

const emptyProduct = {
  id: 0,
  title: "",
  price: 0.0,
  description: "",
  category: "",
  image: "",
  rating: 0.0,
};

function App() {
  // Hooks for products
  const [product, setProduct] = useState([]);
  const [oneProduct, setOneProduct] = useState([]);
  // new Product
  const [addNewProduct, setAddNewProduct] = useState(emptyProduct);
  // update price
  const [updateId, setUpdateId] = useState("");
  const [newPrice, setNewPrice] = useState("");
  // delete
  const [deleteId, setDeleteId] = useState("");

  // Hooks for different views
  const [viewer1, setViewer1] = useState(false);
  const [viewer2, setViewer2] = useState(false);

  // Message returned by the backend for POST / PUT / DELETE
  const [message, setMessage] = useState(null);

  // Show all products when the page loads
  useEffect(() => {
    getAllProducts();
  }, []);

  // GET /catalog
  function getAllProducts() {
    fetch(API)
      .then((response) => response.json())
      .then((data) => {
        console.log("Show Catalog of Products :");
        console.log(data);
        setProduct(Array.isArray(data) ? data : []);
      })
      .catch((err) => setMessage({ type: "danger", text: "GET failed: " + err.message }));
    setViewer1(true);
  }

  // GET /catalog/:id
  function getOneProduct(id) {
    console.log(id);
    if (id !== "" && Number(id) >= 1) {
      fetch(API + "/" + id)
        .then((response) => response.json())
        .then((data) => {
          console.log("Show one product :", id);
          console.log(data);
          setOneProduct(Array.isArray(data) ? data : []);
        })
        .catch((err) => setMessage({ type: "danger", text: "GET failed: " + err.message }));
      if (false === viewer2) setViewer2(true);
    } else {
      console.log("Wrong number of Product id.");
      setOneProduct([]);
    }
  }

  // Shows the backend's reply for POST / PUT / DELETE, then reloads the list
  async function handleReply(response) {
    const data = await response.json();
    if (response.ok) {
      setMessage({ type: "success", text: data.success });
      getAllProducts();
    } else {
      setMessage({ type: "danger", text: data.error });
    }
  }

  // POST /catalog
  function handleAddChange(e) {
    const { name, value } = e.target;
    setAddNewProduct((prev) => ({ ...prev, [name]: value }));
  }

  function addProduct(e) {
    e.preventDefault();
    const body = {
      ...addNewProduct,
      id: Number(addNewProduct.id),
      price: Number(addNewProduct.price),
      rating: Number(addNewProduct.rating),
    };
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then(handleReply)
      .then(() => setAddNewProduct(emptyProduct))
      .catch((err) => setMessage({ type: "danger", text: "POST failed: " + err.message }));
  }

  // PUT /catalog/:id  (updates the price)
  function updateProduct(e) {
    e.preventDefault();
    fetch(API + "/" + updateId, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: Number(newPrice) }),
    })
      .then(handleReply)
      .catch((err) => setMessage({ type: "danger", text: "PUT failed: " + err.message }));
  }

  // DELETE /catalog/:id
  function deleteProduct(id) {
    if (!window.confirm("Delete product " + id + "?")) return;
    fetch(API + "/" + id, { method: "DELETE" })
      .then(handleReply)
      .then(() => setDeleteId(""))
      .catch((err) => setMessage({ type: "danger", text: "DELETE failed: " + err.message }));
  }

  const showAllItems = product.map((el) => (
    <div key={el.id} className="col">
      <div className="card h-100">
        <img src={el.image} className="card-img-top p-3" style={{ height: 160, objectFit: "contain" }} alt={el.title} />
        <div className="card-body">
          <h6 className="card-title">
            #{el.id} {el.title}
          </h6>
          <div className="small text-muted">Category: {el.category}</div>
          <div>Price: ${el.price}</div>
          <div>Rating: {el.rating}</div>
        </div>
        <div className="card-footer bg-white border-0">
          <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(el.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  ));

  const showOneItem = oneProduct.map((el) => (
    <div key={el.id} className="card mt-2" style={{ maxWidth: 420 }}>
      <div className="row g-0">
        <div className="col-4">
          <img src={el.image} className="img-fluid p-2" alt={el.title} />
        </div>
        <div className="col-8 card-body">
          <h6>{el.title}</h6>
          <div className="small text-muted">Category: {el.category}</div>
          <div>Price: ${el.price}</div>
          <div>Rating: {el.rating}</div>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="container my-4">
      <h1>Catalog of Products</h1>
      <p className="text-muted">Express + MySQL (secoms319.fakestore_catalog)</p>

      {message && (
        <div className={"alert alert-" + message.type + " alert-dismissible"}>
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage(null)} />
        </div>
      )}

      <div className="row g-4">
        {/* GET one */}
        <div className="col-md-6">
          <h3>Show one Product by Id:</h3>
          <input
            type="number"
            className="form-control"
            placeholder="id"
            onChange={(e) => getOneProduct(e.target.value)}
          />
          {viewer2 && oneProduct.length === 0 && <div className="text-muted mt-2">No product with that id.</div>}
          {viewer2 && showOneItem}
        </div>

        {/* PUT */}
        <div className="col-md-3">
          <h3>Update price</h3>
          <form onSubmit={updateProduct}>
            <input
              type="number"
              className="form-control mb-2"
              placeholder="id"
              value={updateId}
              onChange={(e) => setUpdateId(e.target.value)}
              required
            />
            <input
              type="number"
              step="0.01"
              className="form-control mb-2"
              placeholder="new price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-warning">
              Update
            </button>
          </form>
        </div>

        {/* DELETE */}
        <div className="col-md-3">
          <h3>Delete</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              deleteProduct(deleteId);
            }}
          >
            <input
              type="number"
              className="form-control mb-2"
              placeholder="id"
              value={deleteId}
              onChange={(e) => setDeleteId(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-danger">
              Delete
            </button>
          </form>
        </div>
      </div>

      {/* POST */}
      <h3 className="mt-4">Add a new Product</h3>
      <form onSubmit={addProduct} className="row g-2">
        <div className="col-md-2">
          <input type="number" name="id" className="form-control" placeholder="id" value={addNewProduct.id || ""} onChange={handleAddChange} required />
        </div>
        <div className="col-md-6">
          <input type="text" name="title" className="form-control" placeholder="title" maxLength={100} value={addNewProduct.title} onChange={handleAddChange} required />
        </div>
        <div className="col-md-2">
          <input type="number" step="0.01" name="price" className="form-control" placeholder="price" value={addNewProduct.price || ""} onChange={handleAddChange} required />
        </div>
        <div className="col-md-2">
          <input type="number" step="0.1" name="rating" className="form-control" placeholder="rating" value={addNewProduct.rating || ""} onChange={handleAddChange} required />
        </div>
        <div className="col-md-4">
          <input type="text" name="category" className="form-control" placeholder="category" maxLength={45} value={addNewProduct.category} onChange={handleAddChange} required />
        </div>
        <div className="col-md-8">
          <input type="url" name="image" className="form-control" placeholder="image URL" maxLength={100} value={addNewProduct.image} onChange={handleAddChange} required />
        </div>
        <div className="col-12">
          <textarea name="description" className="form-control" placeholder="description" maxLength={775} rows={2} value={addNewProduct.description} onChange={handleAddChange} required />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-success">
            Add Product
          </button>
        </div>
      </form>

      {/* GET all */}
      <div className="mt-4">
        <h3>Show all available Products.</h3>
        <button className="btn btn-primary mb-3" onClick={() => getAllProducts()}>
          Show All ...
        </button>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">{viewer1 && showAllItems}</div>
      </div>
    </div>
  ); // return end
} // App end

export default App;
