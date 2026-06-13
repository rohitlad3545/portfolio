function Contact() {
  return (
    <section id="contact">
      <h1>Contact</h1>

      <form>
        <input type="text" placeholder="Name" />
        <br /><br />

        <input type="email" placeholder="Email" />
        <br /><br />

        <textarea placeholder="Message"></textarea>
        <br /><br />

        <button type="submit">
          Send
        </button>
      </form>
    </section>
  );
}

export default Contact;