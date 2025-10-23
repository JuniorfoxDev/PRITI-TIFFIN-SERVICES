import { useState, useEffect } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import axios from "axios";

export default function Admin() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    isVeg: true,
    image: null,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
      setProducts(res.data);
    } catch (e) {
      console.error(e);
    }
  }

  async function login(e) {
    e.preventDefault();
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();
      setUser({ email: cred.user.email, token: idToken });
      alert("Logged in as admin");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  }

  async function uploadProduct(e) {
    e.preventDefault();
    if (!user) return alert("Login first");
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("price", form.price);
      fd.append("category", form.category);
      fd.append("description", form.description);
      fd.append("isVeg", form.isVeg);
      if (form.image) fd.append("image", form.image);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/admin/products`,
        fd,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Product saved");
      setForm({
        name: "",
        price: "",
        category: "",
        description: "",
        isVeg: true,
        image: null,
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  }

  async function removeProduct(id) {
    if (!confirm("Delete product?")) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/admin/products/${id}`,
        { headers: { Authorization: `Bearer ${user?.token}` } }
      );
      fetchProducts();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold">Admin</h2>

      {!user && (
        <form onSubmit={login} className="mt-4 max-w-sm">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-2 border mb-2"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full p-2 border mb-2"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Login
          </button>
        </form>
      )}

      {user && (
        <div className="mt-6">
          <h3 className="font-medium">Add Product</h3>
          <form onSubmit={uploadProduct} className="grid gap-2 max-w-md mt-3">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="p-2 border"
            />
            <input
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Price"
              className="p-2 border"
            />
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Category (e.g., Lunch)"
              className="p-2 border"
            />
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Description"
              className="p-2 border"
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isVeg}
                onChange={(e) => setForm({ ...form, isVeg: e.target.checked })}
              />{" "}
              Veg
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
            />
            <button className="bg-green-600 text-white px-4 py-2 rounded">
              Save
            </button>
          </form>

          <div className="mt-8">
            <h4 className="font-medium">Products</h4>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              {products.map((p) => (
                <div key={p._id} className="p-3 border rounded">
                  {p.imageFileId && (
                    <img
                      src={`${import.meta.env.VITE_API_URL}/images/${
                        p.imageFileId
                      }`}
                      className="h-32 w-full object-cover rounded"
                    />
                  )}
                  <div className="mt-2 flex justify-between items-center">
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-sm">₹{p.price}</div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => removeProduct(p._id)}
                        className="text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
