export default function Calendar({ dates, selectedDate, onClickDate }) {
  return (
    <>
      <ul>
        {dates.map(date => (
          <li
            key={date}
            onClick={() => onClickDate(date)}
            className={`calendar-item ${date === selectedDate ? 'selected' : ''}`}
          >
            {date}
          </li>
        ))}
      </ul>
    </>
  );
}
