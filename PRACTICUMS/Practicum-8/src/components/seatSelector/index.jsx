function SeatSelector({ seats, selectedSeats, onToggleSeat }) {
  return (
    <section>
      <h2>Choose a place</h2>

      <div>
        {seats.map((seat) => {
          const isSelected = selectedSeats.includes(seat);

          return (
            <button
              key={seat}
              type="button"
              aria-pressed={isSelected}
              className={isSelected ? "seat selected" : "seat"}
              onClick={() => onToggleSeat(seat)}
            >
              {seat}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default SeatSelector;
