import { useEffect, useState } from "react";
import axios from "axios";
export default function Menu() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/products`)
      .then((r) => setItems(r.data))
      .catch((e) => console.error(e));
  }, []);
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">Menu</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((i) => (
          <div key={i._id} className="bg-white p-4 rounded shadow">
            {i.imageFileId && (
              <img
                src={`${import.meta.env.VITE_API_URL}/images/${i.imageFileId}`}
                alt={i.name}
                className="h-40 w-full object-cover rounded"
              />
            )}
            <div className="mt-3">
              <h3 className="font-medium">{i.name}</h3>
              <p className="text-sm text-gray-600">{i.description}</p>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-lg font-semibold">₹{i.price}</div>
                <a
                  href={import.meta.env.VITE_WHATSAPP_URL}
                  className="text-sm bg-green-500 text-white px-3 py-1 rounded"
                >
                  Order
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
