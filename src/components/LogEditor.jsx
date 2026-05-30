export default function LogEditor({
  draftLog,
  loading,
  error,
  onChangeDraft,
  onSaveLog,
  onDeleteLog,
  onRetry,
}) {
  const pending = loading.save || loading.delete;

  const handleChange = e => {
    const { name, value } = e.target;
    onChangeDraft({ [name]: value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSaveLog();
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div className='error'>
          <p style={{ color: 'red' }}>{error}</p>
          <button type='button' onClick={onRetry}>
            재시도
          </button>
        </div>
      )}
      <input
        type='text'
        name='title'
        value={draftLog.title}
        onChange={handleChange}
        placeholder='title'
      />
      <textarea
        name='content'
        value={draftLog.content}
        onChange={handleChange}
        placeholder='content'
      ></textarea>
      <footer>
        <button type='submit' disabled={pending}>
          {loading.save ? '저장 중...' : '저장'}
        </button>
        <button type='button' onClick={onDeleteLog} disabled={pending}>
          {loading.delete ? '삭제 중...' : '삭제'}
        </button>
      </footer>
    </form>
  );
}
