import { Link } from 'react-router-dom';
import DishCard from '../components/DishCard';
import heroImage from '../assets/8b1ad52536af38c5f251be15077f2de3.jpg';
import interiorImage from '../assets/8b1ad52536af38c5f251be15077f2de3.jpg';
import food1 from '../assets/c0523c9509a61b8ea03bd47359ea561b.jpg';
import food2 from '../assets/17c958a05145a783930b56bfb2a585f5.jpg';
import food3 from '../assets/411ea0b4a9c23fae3a27e2767d5adf79.jpg';

const featuredDishes = [
  {
    image: food1,
    title: 'Fresh Mezze',
    text: 'Colorful small plates made for sharing with friends and family.'
  },
  {
    image: food2,
    title: 'Signature Wraps',
    text: 'Soft bread, marinated chicken, garlic sauce, and crisp vegetables.'
  },
  {
    image: food3,
    title: 'Grilled Favorites',
    text: 'Juicy grilled dishes prepared with simple seasoning and fresh sides.'
  }
];

function HomePage() {
  return (
    <>
      <header className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(23,63,53,0.88), rgba(23,63,53,0.42)), url(${heroImage})` }}>
        <div className="container">
          <div className="hero-card">
            <p className="eyebrow">Lebanese Restaurant</p>
            <h1>Fresh bites, warm moments.</h1>
            <p>
              AK Bites brings traditional Lebanese taste into a clean, modern restaurant
              experience. Visitors can explore the menu, learn about the restaurant, and find
              contact details from any device.
            </p>
            <div className="btn-row">
              <Link className="btn" to="/menu">View Menu</Link>
              <Link className="btn secondary" to="/contact">Reserve a Table</Link>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <p className="eyebrow">Welcome</p>
            <h2>A modern taste of Lebanon</h2>
            <p>
              The goal of this website is to give users a smooth and simple browsing experience
              with clear sections and a responsive layout.
            </p>
          </div>

          <div className="grid grid-3">
            {featuredDishes.map((dish) => (
              <DishCard key={dish.title} {...dish} />
            ))}
          </div>
        </div>
      </section>

      <section className="feature-strip">
        <div className="container strip-items">
          <div>
            <strong>Fresh</strong>
            <span>Prepared daily</span>
          </div>
          <div>
            <strong>Responsive</strong>
            <span>Works on phone, tablet, and desktop</span>
          </div>
          <div>
            <strong>Simple</strong>
            <span>Easy navigation for every user</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2 align-center">
          <div>
            <p className="eyebrow">Why visit us?</p>
            <h2>Food that feels like home</h2>
            <p>
              AK Bites focuses on a welcoming restaurant identity, readable content, and a layout
              that helps customers find important information quickly.
            </p>
            <div className="btn-row section-buttons">
              <Link className="btn" to="/about">Our Story</Link>
            </div>
          </div>

          <img className="about-image" src={interiorImage} alt="Restaurant interior" />
        </div>
      </section>
    </>
  );
}

export default HomePage;
