import { useState } from "react";
import EventDetails from "../eventDetails/index";
import SeatSelector from "../seatSelector/index";

// Данные события
const event = {
  title: "Concert of the Year",
  date: "2027-12-01, 19:00",
  venue: "City Arena",
};

// Список мест, которые можно выбрать
const seats = [
  "1A",
  "2A",
  "3A",
  "4A",
  "5A",
  "1B",
  "2B",
  "3B",
  "4B",
  "5B",
  "1C",
  "2C",
  "3C",
  "4C",
  "5C",
];

function EventBooking() {
  // Состояние хранит массив выбранных мест
  const [selectedSeats, setSelectedSeats] = useState([]);

  function toggleSeat(seat) {
    setSelectedSeats((currentSeats) => {
      // Если место уже выбрано — убираем его
      if (currentSeats.includes(seat)) {
        return currentSeats.filter((item) => item !== seat);
      }

      // Иначе добавляем его к выбранным
      return [...currentSeats, seat];
    });
  }

  return (
    <main>
      <EventDetails event={event} />

      <SeatSelector
        seats={seats}
        selectedSeats={selectedSeats}
        onToggleSeat={toggleSeat}
      />

      <section>
        <h2>Selected seats:</h2>

        {selectedSeats.length === 0 ? (
          <p>Places not yet selected</p>
        ) : (
          <ul>
            {selectedSeats.map((seat) => (
              <li key={seat}>
                {seat}
                <button type="button" onClick={() => toggleSeat(seat)}></button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default EventBooking;
