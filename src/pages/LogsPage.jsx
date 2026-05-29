import { useContext, useEffect, useState } from 'react';
import Header from '../components/Header.jsx';
import Calendar from '../components/Calendar.jsx';
import LogList from '../components/LogList.jsx';
import LogEditor from '../components/LogEditor.jsx';
import { AuthContext } from '../contexts/AuthContext.js';
import { createLog, deleteLog, getLogs, updateLog } from '../apis/logs.js';
import Loading from '../components/Loading.jsx';

export default function LogsPage() {
  const { currentUser } = useContext(AuthContext);

  const [logs, setLogs] = useState([]);
  const [draftLog, setDraftLog] = useState(null);
  const [selectedDate, setSelectedDate] = useState('ALL');
  const [loading, setLoading] = useState({
    fetch: false,
    save: false,
    delete: false,
  });
  const [error, setError] = useState({
    global: null,
    form: null,
  });
  const [retryAction, setRetryAction] = useState(null);

  const filteredLogs = logs.filter(log => {
    if (selectedDate === 'ALL') return true;
    return log.date === selectedDate;
  });

  const validDates = ['ALL', ...new Set(logs.map(log => log.date))];

  async function fetchLogs() {
    try {
      setError(prev => ({ ...prev, global: null }));
      setLoading(prev => ({ ...prev, fetch: true }));

      const logs = await getLogs(currentUser.uid);
      setLogs(logs);
    } catch (err) {
      setError(prev => ({
        ...prev,
        global: '로그를 불러오는 데 실패했습니다',
      }));
    } finally {
      setLoading(prev => ({ ...prev, fetch: false }));
    }
  }

  useEffect(() => {
    fetchLogs();
  }, [currentUser.uid]);

  const handleClickLog = id => {
    setError(prev => ({ ...prev, form: null }));
    setDraftLog({ ...logs.find(log => log.id === id) });
  };

  const handleAddLog = () => {
    setError(prev => ({ ...prev, form: null }));

    const draft = {
      date: new Date().toDateString(),
      title: '',
      content: '',
    };
    setDraftLog(draft);
  };

  const handleChangeDraft = patch =>
    setDraftLog(prev => ({ ...prev, ...patch }));

  const handleSaveLog = async () => {
    console.log('saving...');
    try {
      setError(prev => ({ ...prev, form: null }));
      setLoading(prev => ({ ...prev, save: true }));

      if (!draftLog.id) {
        // create
        const logRef = await createLog(currentUser.uid, draftLog);
        setLogs(prev => [...prev, { ...draftLog, id: logRef.id }]);
      } else {
        // update
        await updateLog(currentUser.uid, draftLog);
        setLogs(prev =>
          prev.map(log => (log.id === draftLog.id ? draftLog : log)),
        );
      }

      setDraftLog(null);
    } catch (err) {
      setError(prev => ({
        ...prev,
        form: '저장에 실패했습니다',
      }));
      setRetryAction(() => handleSaveLog);
    } finally {
      setLoading(prev => ({ ...prev, save: false }));
    }
  };

  const handleDeleteLog = async () => {
    if (!draftLog.id) {
      alert('추가 중에는 삭제할 수 없습니다');
      return;
    }
    console.log('deleting...');
    try {
      setError(prev => ({ ...prev, form: null }));
      setLoading(prev => ({ ...prev, delete: true }));

      await deleteLog(currentUser.uid, draftLog.id);
      setLogs(prev => prev.filter(log => log.id !== draftLog.id));

      setDraftLog(null);
    } catch (err) {
      setError(prev => ({
        ...prev,
        form: '삭제에 실패했습니다',
      }));
      setRetryAction(() => handleDeleteLog);
    } finally {
      setLoading(prev => ({ ...prev, delete: false }));
    }
  };

  const handleRetry = () => {
    if (!retryAction) return;
    retryAction();
    setRetryAction(null);
  };

  if (loading.fetch) return <Loading message='불러오는 중...' />;

  return (
    <>
      <Header />
      {error.global && (
        <div>
          <p style={{ color: 'red' }}>{error.global}</p>
          <button onClick={fetchLogs}>재시도</button>
          <button onClick={() => setError(prev => ({ ...prev, global: null }))}>
            닫기
          </button>
        </div>
      )}
      <Calendar
        dates={validDates}
        selectedDate={selectedDate}
        onClickDate={setSelectedDate}
      />
      <LogList
        logs={filteredLogs}
        onClickLog={handleClickLog}
        onAddLog={handleAddLog}
      />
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
    </>
  );
}
