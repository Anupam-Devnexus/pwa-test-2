import React, { useEffect, useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiSearch } from "react-icons/fi";
import useMenu from "../Zustand/Menu";
import useCartStore from "../Zustand/Store";

// 🟢 Menu Item Card
const MenuItemCard = ({ item, cartItem, addToCart, increaseQty, decreaseQty, removeFromCart }) => (
  <motion.div
    key={item.id}
    whileHover={{ scale: 1.02 }}
    className="border rounded-xl shadow-sm hover:shadow-lg transition bg-white overflow-hidden flex flex-col"
  >
    {item.images?.[0] && (
      <img src={item.images[0]} alt={item.name} className="w-full h-40 object-cover" />
    )}

    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>

      <div className="mt-auto space-y-1">
        <p className="text-green-600 font-semibold text-lg">₹ {item.price}</p>
        <p className="text-sm text-gray-500">
          {item.veg ? "🌱 Veg" : "🍗 Non-Veg"} | Spice: {item.spice_level || "N/A"}
        </p>
        <p className="text-yellow-500 text-sm">⭐ {item.rating}</p>
      </div>

      {/* Cart Controls */}
      <div className="mt-4">
        {!cartItem ? (
          <button
            onClick={() => addToCart(item)}
            className="w-full bg-amber-500 text-white py-2 rounded-lg font-semibold hover:bg-amber-600 transition"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-between border rounded-lg px-3 py-2">
            <button
              onClick={() =>
                cartItem.quantity > 1 ? decreaseQty(item.id) : removeFromCart(item.id)
              }
              className="bg-red-500 text-white w-8 h-8 rounded-full"
            >
              -
            </button>
            <span className="font-bold text-black">{cartItem.quantity}</span>
            <button
              onClick={() => increaseQty(item.id)}
              className="bg-green-500 text-white w-8 h-8 rounded-full"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

// 🟢 Category Block
const CategoryBlock = ({
  idx,
  category,
  openCategory,
  setOpenCategory,
  filteredItemsBySub,
  getCartItem,
  cartActions,
}) => (
  <div className="mb-8 border rounded-3xl overflow-hidden shadow-lg bg-white/70 backdrop-blur-lg">
    {/* Header */}
    <button
      onClick={() => setOpenCategory(openCategory === idx ? null : idx)}
      className="w-full flex justify-between items-center px-6 py-5 
                 bg-gradient-to-r from-amber-200 to-yellow-100 
                 hover:from-amber-300 hover:to-yellow-200 
                 transition rounded-t-3xl"
    >
      <span className="text-xl md:text-2xl font-bold text-amber-800 tracking-wide">
        {category.title}
      </span>
      {openCategory === idx ? (
        <FiChevronUp className="text-amber-800 text-2xl md:text-3xl" />
      ) : (
        <FiChevronDown className="text-amber-800 text-2xl md:text-3xl" />
      )}
    </button>

    {/* Items */}
    <AnimatePresence>
      {openCategory === idx && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="px-6 py-6"
        >
          {category.items.map((sub, sidx) => {
            const items = filteredItemsBySub(sub.items);
            if (items.length === 0) return null;

            return (
              <div key={sidx} className="mb-10">
                {/* Subcategory Title */}
                <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4 
                               border-b pb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  {sub.subcategory}
                </h2>

                {/* Items Grid */}
                <div className="grid gap-6 
                                grid-cols-1 
                                sm:grid-cols-2 
                                lg:grid-cols-3 
                                xl:grid-cols-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      className="hover:shadow-xl rounded-2xl"
                    >
                      <MenuItemCard
                        item={item}
                        cartItem={getCartItem(item.id)}
                        {...cartActions}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);
export default function MenuComponent() {
  const { data, error, loading, fetchMenu } = useMenu();
  const { cart, addToCart, removeFromCart, increaseQty, decreaseQty } = useCartStore();

  const [openCategory, setOpenCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  const getCartItem = useCallback((id) => cart.find((c) => c.id === id), [cart]);

  const filteredItemsBySub = useCallback(
    (items) =>
      items
        .filter((item) => {
          const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
          const matchesVeg = !vegOnly || item.veg === true;
          return matchesSearch && matchesVeg;
        })
        .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price)),
    [search, vegOnly, sortOrder]
  );

  if (loading) {
    return <div className="p-6 text-center text-lg animate-pulse">⏳ Loading menu...</div>;
  }
  if (error) {
    return <div className="p-6 text-red-600 text-center">❌ Error: {error}</div>;
  }
  if (!data?.restaurant?.menu?.length) {
    return <div className="p-6 text-gray-600 text-center">No menu available 🍽</div>;
  }

  const cartActions = { addToCart, removeFromCart, increaseQty, decreaseQty };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-500 text-transparent bg-clip-text">
          Our Delicious Menu
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          Choose from a wide variety of dishes, freshly prepared for you.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-10">
        {/* Search */}
        <div className="flex items-center border rounded-lg px-3 py-2 w-full md:w-1/3 shadow-sm bg-white">
          <FiSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none w-full"
          />
        </div>

        {/* Veg Toggle */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
            className="w-5 h-5 accent-green-600"
          />
          <span className="font-medium text-gray-700">Veg only 🌱</span>
        </label>

        {/* Sort */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm bg-white cursor-pointer"
        >
          <option value="asc">Sort by Price ↑</option>
          <option value="desc">Sort by Price ↓</option>
        </select>
      </div>

      {/* Categories */}
      {data.restaurant.menu.map((category, idx) => (
        <CategoryBlock
          key={idx}
          idx={idx}
          category={category}
          openCategory={openCategory}
          setOpenCategory={setOpenCategory}
          filteredItemsBySub={filteredItemsBySub}
          getCartItem={getCartItem}
          cartActions={cartActions}
        />
      ))}
    </div>
  );
}
