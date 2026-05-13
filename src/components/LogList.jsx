export default function LogList({ logs, onClickLog, onAddLog }) {
  return (
    <>
      <button onClick={onAddLog}>추가</button>
      <ul>
        {logs.map(({ id, date, title, content }) => (
          <li key={id} onClick={() => onClickLog(id)}>
            <h2>{title}</h2>
            <span>{date}</span>
            <p>{content}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
