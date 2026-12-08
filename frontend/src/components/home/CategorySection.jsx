import "./CategorySection.css";

function CategorySection(props) {
  const categories = [
    { name: "Makeup", icon: "💄", description: "Enhance your beauty" },
    { name: "Skincare", icon: "🧴", description: "Glow from within" },
    { name: "Haircare", icon: "🧖‍♀️", description: "Love your hair" },
    { name: "Fragrance", icon: "🌸", description: "Find your signature scent" }
  ];

  return (
    <section className="category-section">

      <p className="category-tagline">EXPLORE YOUR BEAUTY</p>

      <h2>Shop By Category</h2>

      <p className="category-subtitle">
        Discover products that make you feel beautiful.
      </p>

      <div className="category-container">

        {categories.map((category) => (
          <button
            className="category-card"
            key={category.name}
            onClick={() => props.onSelectCategory(category.name)}
          >
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.description}</p>

            <span className="category-explore">
              Explore →
            </span>
          </button>
        ))}

      </div>

    </section>
  );
}

export default CategorySection;