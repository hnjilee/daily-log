import Header from '../components/Header.jsx';
import Calendar from '../components/Calendar.jsx';
import LogList from '../components/LogList.jsx';
import LogEditor from '../components/LogEditor.jsx';
import Loading from '../components/Loading.jsx';
import useLogs from '../hooks/useLogs.js';
import ErrorModal from '../components/ErrorModal.jsx';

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
      {error.global && (
        <ErrorModal
          error={error.global}
          onRetry={fetchLogs}
          onClose={handleCloseErrorMsg}
        />
      )}
      <Header />
      <main>
        <div className='calendar'>
          <Calendar
            validDates={validDates}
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
