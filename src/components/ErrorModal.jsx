export default function ErrorModal({ error, onRetry, onClose }) {
  return (
    <div className='error-modal'>
      <div className='error-modal-content'>
        <p>{error}</p>
        <div>
          <button onClick={onRetry}>재시도</button>
          <button onClick={onClose}>닫기</button>
        </div>
      </div>
    </div>
  );
}
