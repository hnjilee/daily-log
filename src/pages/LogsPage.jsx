import Header from '../components/Header.jsx';
import Calendar from '../components/Calendar.jsx';
import LogList from '../components/LogList.jsx';
import LogEditor from '../components/LogEditor.jsx';
import Loading from '../components/Loading.jsx';
import useLogs from '../hooks/useLogs.js';

export default function LogsPage() {
  const {
    draftLog,
    selectedDate,
    loading,
    error,
    filteredLogs,
    validDates,

    fetchLogs,
    setSelectedDate,
    handleClickLog,
    handleAddLog,
    handleChangeDraft,
    handleSaveLog,
    handleDeleteLog,
    handleCloseErrorMsg,
    handleRetry,
  } = useLogs();

  if (loading.fetch) return <Loading message='불러오는 중...' />;

  return (
    <div className='logs'>
      <Header />
      {error.global && (
        <div>
          <p style={{ color: 'red' }}>{error.global}</p>
          <button onClick={fetchLogs}>재시도</button>
          <button onClick={handleCloseErrorMsg}>닫기</button>
        </div>
      )}
      <main>
        <div className='calendar'>
          <Calendar
            dates={validDates}
            selectedDate={selectedDate}
            onClickDate={setSelectedDate}
          />
        </div>
        <div className='list'>
          <LogList
            logs={filteredLogs}
            selectedLogId={draftLog?.id}
            onClickLog={handleClickLog}
            onAddLog={handleAddLog}
          />
        </div>
        <div className='editor'>
          {draftLog && (
            <LogEditor
              draftLog={draftLog}
              loading={loading}
              error={error.form}
              onChangeDraft={handleChangeDraft}
              onSaveLog={handleSaveLog}
              onDeleteLog={handleDeleteLog}
              onRetry={handleRetry}
            />
          )}
        </div>
      </main>
    </div>
  );
}
