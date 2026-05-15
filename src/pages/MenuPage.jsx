import PageHeader from '../components/PageHeader';

const menuData = [
  {
    category: 'Starters',
    items: [
      { name: 'Hummus Plate', description: 'Creamy hummus served with olive oil and warm bread.', price: '$5' },
      { name: 'Tabbouleh', description: 'Fresh parsley salad with tomato, lemon, and bulgur.', price: '$6' },
      { name: 'Stuffed Grape Leaves', description: 'Rice-filled grape leaves with herbs and lemon.', price: '$7' }
    ]
  },
  {
    category: 'Main Dishes',
    items: [
      { name: 'Chicken Shawarma', description: 'Marinated chicken wrapped with garlic sauce and pickles.', price: '$9' },
      { name: 'Mixed Grill', description: 'Kafta, chicken, and meat skewers served with rice.', price: '$15' },
      { name: 'Kafta Plate', description: 'Grilled minced meat with onions, tomatoes, and fries.', price: '$12' }
    ]
  },
  {
    category: 'Desserts and Drinks',
    items: [
      { name: 'Baklava', description: 'Sweet layered pastry with nuts and syrup.', price: '$4' },
      { name: 'Fresh Lemon Mint', description: 'Cold drink made with lemon, mint, and ice.', price: '$3' },
      { name: 'Arabic Coffee', description: 'Traditional coffee served in a simple style.', price: '$2' }
    ]
  }
];

function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Menu"
        title="Simple food made with care"
        description="This page presents different categories of dishes in a clear and user-friendly layout."
      />

      <section className="section">
        <div className="container">
          {menuData.map((section) => (
            <div key={section.category} className="menu-category">
              <h2 className="category-heading">{section.category}</h2>

              <div className="grid menu-grid">
                {section.items.map((item) => (
                  <article key={item.name} className="menu-item">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <span className="price">{item.price}</span>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default MenuPage;
