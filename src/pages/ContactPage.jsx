import PageHeader from '../components/PageHeader';

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch with AK Bites"
        description="This page gives users the restaurant information and a simple contact form layout."
      />

      <section className="section">
        <div className="container grid grid-2 align-start">
          <div className="card contact-card">
            <h2>Restaurant information</h2>
            <ul className="info-list">
              <li>
                <strong>Location</strong>
                Beirut, Lebanon
              </li>
              <li>
                <strong>Phone</strong>
                +961 70 123 456
              </li>
              <li>
                <strong>Email</strong>
                info@akbites.com
              </li>
              <li>
                <strong>Opening Hours</strong>
                Monday - Sunday, 10:00 AM - 11:00 PM
              </li>
            </ul>

            <div className="map-box">
              <p>Map placeholder for the restaurant location.</p>
            </div>
          </div>

          <div className="card contact-card">
            <h2>Send a message</h2>
            <form className="form">
              <div>
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" placeholder="Enter your name" />
              </div>

              <div>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="Enter your email" />
              </div>

              <div>
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Write your message"></textarea>
              </div>

              <button type="button" className="btn">Send</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
