import PageHeader from '../components/PageHeader';
import interiorImage from '../assets/7ca6135e2cd7f9cb09a6875a5b4487d0.jpg';

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="The story behind AK Bites"
        description="This page explains the restaurant idea, design direction, and project purpose."
      />

      <section className="section">
        <div className="container grid grid-2 align-center">
          <div>
            <h2>Built around flavor and comfort</h2>
            <p>
              At the heart of Lebanon’s rich culinary heritage, 
                   our restaurant was born from a passion for sharing authentic flavors and warm hospitality.
                    Inspired by family traditions and the vibrant spirit of Lebanese culture, 
                    we bring together fresh ingredients, time‑honored recipes, 
                    and a welcoming atmosphere where every guest feels at home. 
                    Our story is one of love for food, community, and the joy of gathering around the table.
            </p>
            <p>
              The site helps visitors understand the restaurant, browse menu items,
                    and contact the restaurant without confusion.
            </p>

            <h3 className="subheading">Project highlights</h3>
            <ul className="timeline">
              <li>Built using React components and React Router.</li>
              <li>Responsive layout for desktop and mobile screens.</li>
              <li>Reusable sections for cards, page headers, and navigation.</li>
              <li>Clean code structure that is easy to maintain and expand later.</li>
            </ul>
          </div>

          <img className="about-image" src={interiorImage} alt="AK Bites interior" />
        </div>
      </section>
        <section class="section section-tight">
        <div class="container">
            <div class="section-title">
                <p class="eyebrow">Values</p>
                <h2>What makes us different</h2>
            </div>

            <div class="grid grid-3">
                <article class="card contact-card">
                    <h3>Quality</h3>
                    <p>Food is presented as fresh, clean, and carefully prepared.</p>
                </article>

                <article class="card contact-card">
                    <h3>Comfort</h3>
                    <p>The design uses warm colors and rounded cards to create a welcoming feeling.</p>
                </article>

                <article class="card contact-card">
                    <h3>Accessibility</h3>
                    <p>Responsive layout and readable sections make the site easier to use on different screens.</p>
                </article>
            </div>
        </div>
    </section>
    </>
  );
}

export default AboutPage;
