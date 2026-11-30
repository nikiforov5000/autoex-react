import About from "../About/About";
import ContactForm from "../ContactForm/ContactForm";
import "./Contact.scss";

const Contact = () => {
  return (
    <section className="section section-contact">
      <div className="wrapper">
        <div className="col col-6">
          <About />
        </div>
        <div className="col col-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
