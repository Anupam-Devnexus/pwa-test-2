import React, { useEffect, useState, useRef } from "react";
import { IoFastFoodOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import useMenu from "../Zustand/Menu";
import FoodCard from "../Components/FoodCard";
import Banner from "../Components/Banner";
import Hero from "../Components/Hero";
import useCartStore from "../Zustand/Store";

const Menu = () => {
  const { data, loading, error, fetchMenu } = useMenu();

  // ✅ Cart store actions & state
  const { cart, addToCart, removeFromCart, increaseQty, decreaseQty } =
    useCartStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const refs = useRef({});

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-amber-50">
        <p className="text-lg text-gray-600 animate-pulse">Loading menu...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-50">
        <p className="text-lg text-red-600 font-medium">
          ⚠️ Failed to load menu. Please try again.
        </p>
      </div>
    );
  }

 const response = Array.isArray(data?.restaurant?.menu) 
  ? data.restaurant.menu 
  : [];


  // ✅ Filter logic (search + veg/non-veg)
  const filterItems = (items = []) =>
    items.filter((item) => {
      const matchesSearch = item?.name
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesVeg =
        !vegOnly && !nonVegOnly
          ? true
          : vegOnly
          ? item?.isVeg === true
          : nonVegOnly
          ? item?.isVeg === false
          : true;

      return matchesSearch && matchesVeg;
    });

  // ✅ Get quantity of a specific item from cart
  const getQuantity = (id) => {
  const found = cart.find((c) => c.id === id);
  return found ? found.qty : 0;   // ✅ use qty
};

  // ✅ Recursive renderer for categories/subcategories
  const renderCategory = (category, idx) => {
    if (!category) return null;

    // Nested categories
    if (category.items && category.items[0]?.items) {
      return (
        <motion.div
          key={category.title || idx}
          className="mb-12"
          ref={(el) => (refs.current[category.title] = el)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
        >
          <h2 className="text-3xl font-bold text-amber-800 mb-8">
            {category.title}
          </h2>

          {category.items.map((sub, subIdx) => (
            <motion.div
              key={sub.subcategory || subIdx}
              ref={(el) => (refs.current[sub.subcategory] = el)}
              className="mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: subIdx * 0.1 }}
            >
              <h3 className="text-2xl font-semibold text-amber-700 mb-5">
                🍴 {sub.subcategory}
              </h3>

              {filterItems(sub.items).length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filterItems(sub.items).map((item) => (
                    <div ref={(el) => (refs.current[item.name] = el)} key={item.id}>
                      <FoodCard
                        item={item}
                        quantity={getQuantity(item.id)}
                        onAdd={addToCart}
                        onRemove={removeFromCart}
                        onIncrease={increaseQty}
                        onDecrease={decreaseQty}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 italic">
                  No items found in this subcategory.
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      );
    }

    // Simple category
    return (
      <motion.div
        key={category.title || idx}
        className="mb-12"
        ref={(el) => (refs.current[category.title] = el)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: idx * 0.1 }}
      >
        <h2 className="text-3xl font-bold text-amber-800 mb-8">
          {category.title}
        </h2>
        {filterItems(category.items).length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filterItems(category.items).map((item) => (
              <div ref={(el) => (refs.current[item.name] = el)} key={item.id}>
                <FoodCard
                  item={item}
                  quantity={getQuantity(item.id)}
                  onAdd={addToCart}
                  onRemove={removeFromCart}
                  onIncrease={increaseQty}
                  onDecrease={decreaseQty}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 italic">No items found in this category.</p>
        )}
      </motion.div>
    );
  };

  // ✅ Flatten all items for "All Products" section
 const allProducts = response.flatMap((cat) =>
  cat.items.flatMap((sub) =>
    sub.items ? sub.items : cat.items // handle nested + flat
  )
);

  // ✅ Scroll to ref handler
  const scrollTo = (key) => {
    setDrawerOpen(false);
    setTimeout(() => {
      refs.current[key]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  return (
    <div
    className="flex flex-col relative bg-gradient-to-b from-amber-50 via-white to-amber-50 min-h-screen">
      {/* Hero */}
      <Hero
        title="🍽️ Our Delicious Menu"
        subtitle="Handcrafted with love since 2005"
        backgroundImage="/bg.jpg"
      />

      {/* Banner */}
      <div className="p-6 md:px-12 lg:px-20">
        <Banner />
      </div>

      {/* Search + Filter */}
      <div className="px-6 md:px-12 lg:px-20 mb-6 flex flex-col gap-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 bg-white shadow-md rounded-2xl px-4 py-3">
          <IoFastFoodOutline className="text-amber-600 text-2xl" />
          <input
            type="text"
            placeholder="Search your favorite dish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      {/* All Products */}
      <div
      
        className="px-6 md:px-12 lg:px-20 pb-12"
        ref={(el) => (refs.current["All Products"] = el)}
      >
        <h2 className="text-3xl font-bold text-amber-800 mb-8">All Products</h2>
        {filterItems(allProducts).length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filterItems(allProducts).map((item) => (
              <div ref={(el) => (refs.current[item.name] = el)} key={item.id}>
                <FoodCard
                  item={item}
                  quantity={getQuantity(item.id)}
                  onAdd={addToCart}
                  onRemove={removeFromCart}
                  onIncrease={increaseQty}
                  onDecrease={decreaseQty}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No products available.
          </p>
        )}
      </div>

      {/* Menu Renderer */}
      <div className="px-6 md:px-12 lg:px-20 pb-12">
        {response.length > 0 ? (
          response.map((category, idx) => renderCategory(category, idx))
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No menu items available.
          </p>
        )}
      </div>
{/* Floating Drawer Button */}
<button
  className="fixed bottom-6 z-60 right-6 bg-amber-600 text-white p-4 rounded-full shadow-lg hover:bg-amber-700 transition"
  onClick={() => setDrawerOpen(true)}
>
  <FiMenu size={24} />
</button>

{/* Drawer */}
<AnimatePresence>
  {drawerOpen && (
    <motion.div
      initial={{ x: "80%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.3 }}
      className="fixed top-[20%] right-0 rounded-2xl w-80 h-[60%] bg-gradient-to-b from-white to-amber-50 shadow-xl z-50 p-6 overflow-y-auto flex flex-col"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-amber-700">Menu</h2>
        <button
          onClick={() => {
            setDrawerOpen(false);
            setActiveCategory(null);
          }}
        >
          <FiX size={24} />
        </button>
      </div>

      {/* Category / Product Navigator */}
      {!activeCategory ? (
        // --- Show categories ---
        <ul className="space-y-4">
          <li
            className="cursor-pointer hover:text-amber-600 font-medium"
            onClick={() => scrollTo("All Products")}
          >
            🍽️ All Products
          </li>
          {response.map((cat) => (
            <li
              key={cat.title}
              className="cursor-pointer p-3 rounded-lg bg-white shadow-sm hover:shadow-md transition"
              onClick={() => setActiveCategory(cat)}
            >
              📂 {cat.title}
            </li>
          ))}
        </ul>
      ) : (
        // --- Show products for selected category ---
        <div>
          <button
            className="flex items-center gap-2 text-sm text-gray-600 mb-4 hover:text-amber-600"
            onClick={() => setActiveCategory(null)}
          >
            ← Back to Categories
          </button>

          <h3 className="text-lg font-semibold text-amber-800 mb-4">
            {activeCategory.title}
          </h3>

          {/* If category has subcategories */}
          {activeCategory.items[0]?.items ? (
            activeCategory.items.map((sub) => (
              <div key={sub.subcategory} className="mb-6">
                <h4
                  className="text-md font-medium text-gray-700 mb-2 cursor-pointer hover:text-amber-600"
                  onClick={() => scrollTo(sub.subcategory)}
                >
                  🍴 {sub.subcategory}
                </h4>
                <ul className="ml-4 space-y-2">
                  {sub.items.map((item) => (
                    <li
                      key={item.name}
                      className="cursor-pointer text-sm text-gray-600 hover:text-amber-600"
                      onClick={() => scrollTo(item.name)}
                    >
                      🥗 {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            // If flat category
            <ul className="space-y-2">
              {activeCategory.items.map((item) => (
                <li
                  key={item.name}
                  className="cursor-pointer p-2 rounded-lg hover:bg-amber-100 transition"
                  onClick={() => scrollTo(item.name)}
                >
                  🥗 {item.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </motion.div>
  )}
</AnimatePresence>

    </div>
  );
};

export default Menu;
