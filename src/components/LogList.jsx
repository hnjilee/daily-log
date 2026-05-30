export default function LogList({ logs, onClickLog, onAddLog }) {
  return (
    <>
      <header>
        <h1>로그 목록</h1>
        <button onClick={onAddLog}>추가</button>
      </header>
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
