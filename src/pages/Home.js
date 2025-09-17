import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, fetchCategories } from "../store/slices/productsSlice";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const dispatch = useDispatch();
  const { items, categories, loading } = useSelector((s) => s.products);
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const perPage = 12;

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const filtered =
    category === "all"
      ? items
      : items.filter((i) => i.category === category);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Category buttons */}
      <div className="mb-4 flex gap-2 overflow-x-auto">
        <button
          onClick={() => {
            setCategory("all");
            setPage(1);
          }}
          className={`px-3 py-1 rounded ${
            category === "all" ? "bg-blue-500 text-white" : "bg-white"
          }`}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => {
              setCategory(cat.slug); // ✅ store slug instead of whole object
              setPage(1);
            }}
            className={`px-3 py-1 rounded ${
              category === cat.slug ? "bg-blue-500 text-white" : "bg-white"
            }`}
          >
            {cat.name} {/* ✅ render the name, not the whole object */}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paged.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-center items-center gap-3">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-white rounded"
        >
          Prev
        </button>
        <div>
          Page {page} / {totalPages}
        </div>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 bg-white rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
