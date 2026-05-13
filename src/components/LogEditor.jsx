export default function LogEditor({
  draftLog,
  onChangeDraft,
  onSaveLog,
  onDeleteLog,
}) {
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
      <button type='submit'>저장</button>
      <button type='button' onClick={onDeleteLog}>
        삭제
      </button>
    </form>
  );
}
