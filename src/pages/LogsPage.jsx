import { useContext, useEffect, useState } from 'react';
import Header from '../components/Header';
import Calendar from '../components/Calendar';
import LogList from '../components/LogList';
import LogEditor from '../components/LogEditor';
import { AuthContext } from '../contexts/AuthContext';
import { createLog, deleteLog, getLogs, updateLog } from '../apis/logs';
import Loading from '../components/Loading';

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

  const filteredLogs = logs.filter(log => {
    if (selectedDate === 'ALL') return true;
    return log.date === selectedDate;
  });

  const validDates = ['ALL', ...new Set(logs.map(log => log.date))];

  useEffect(() => {
    async function fetchLogs() {
      try {
        setLoading(prev => ({ ...prev, fetch: true }));

        const logs = await getLogs(currentUser.uid);
        setLogs(logs);
      } finally {
        setLoading(prev => ({ ...prev, fetch: false }));
      }
    }

    fetchLogs();
  }, [currentUser.uid]);

  const handleClickLog = id =>
    setDraftLog({ ...logs.find(log => log.id === id) });

  const handleAddLog = () => {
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
    try {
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
    } catch (e) {
      console.error('Error saving document: ', e);
    } finally {
      setDraftLog(null);
      setLoading(prev => ({ ...prev, save: false }));
    }
  };

  const handleDeleteLog = async () => {
    if (!draftLog.id) {
      alert('추가 중에는 삭제할 수 없습니다');
      return;
    }

    try {
      setLoading(prev => ({ ...prev, delete: true }));

      await deleteLog(currentUser.uid, draftLog.id);
      setLogs(prev => prev.filter(log => log.id !== draftLog.id));
    } catch (e) {
      console.error('Error deleting document: ', e);
    } finally {
      setDraftLog(null);
      setLoading(prev => ({ ...prev, delete: false }));
    }
  };

  if (loading.fetch) return <Loading message='불러오는 중...' />;

  return (
    <>
      <Header />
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
          onChangeDraft={handleChangeDraft}
          onSaveLog={handleSaveLog}
          onDeleteLog={handleDeleteLog}
        />
      )}
    </>
  );
}
