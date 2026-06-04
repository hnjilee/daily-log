import dayjs from '../lib/dayjs';

export default function LogList({ logs, selectedLogId, onClickLog, onAddLog }) {
  return (
    <>
      <header>
        <h1>로그 목록</h1>
        <button onClick={onAddLog}>추가</button>
      </header>
      {logs.length > 0 ? (
        <ul>
          {logs.map(log => (
            <li
              key={log.id}
              onClick={() => onClickLog(log)}
              className={`list-item ${log.id === selectedLogId ? 'selected' : ''}`}
            >
              <h2>{log.title}</h2>
              <span>{dayjs(log.date.toDate()).format('YYYY년 M월 D일')}</span>
              <p>{log.content}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className='list-empty'>
          작성된 로그가 없습니다.
          <br />새 로그를 추가해보세요.
        </p>
      )}
    </>
  );
}
