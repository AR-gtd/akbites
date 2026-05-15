import PageHeader from '../components/PageHeader';
import interiorImage from '../assets/restaurant-interior.svg';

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
            <h2>Our idea</h2>
            <p>
              AK Bites is a Lebanese restaurant website designed as a university project. The main
              goal is to present food, restaurant information, and contact details in a modern and
              responsive interface.
            </p>
            <p>
              The design uses warm colors and soft spacing to create a comfortable feeling for the
              user. The structure is simple so visitors can move between pages easily.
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
    </>
  );
}

export default AboutPage;
