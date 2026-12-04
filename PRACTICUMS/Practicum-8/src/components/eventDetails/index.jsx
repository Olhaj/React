function EventDetails({ event }) {
  return (
    <section>
      <h2>{event.title}</h2>
      <p>Date: {event.date}</p>
      <p>Place: {event.venue}</p>
    </section>
  );
}

export default EventDetails;
