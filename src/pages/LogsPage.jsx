import { useState } from 'react';
import Header from '../components/Header';
import Calendar from '../components/Calendar';
import LogList from '../components/LogList';
import LogEditor from '../components/LogEditor';

export default function LogsPage() {
  const [logs, setLogs] = useState([
    {
      id: 1,
      date: new Date(2026, 5, 1).toDateString(),
      title: 'log1',
      content: 'log1',
    },
    {
      id: 2,
      date: new Date(2026, 5, 2).toDateString(),
      title: 'log2',
      content: 'log2',
    },
    {
      id: 3,
      date: new Date(2026, 5, 3).toDateString(),
      title: 'log3',
      content: 'log3',
    },
  ]);
  const [draftLog, setDraftLog] = useState(null);
  const [selectedDate, setSelectedDate] = useState('ALL');

  const filteredLogs = logs.filter(log => {
    if (selectedDate === 'ALL') return true;
    return log.date === selectedDate;
  });

  const validDates = ['ALL', ...new Set(logs.map(log => log.date))];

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

  const handleSaveLog = () => {
    if (!draftLog.id) {
      // create
      const draft = { ...draftLog, id: crypto.randomUUID() };
      setLogs(prev => [...prev, draft]);
    } else {
      // update
      setLogs(prev =>
        prev.map(log => (log.id === draftLog.id ? draftLog : log)),
      );
    }

    setDraftLog(null);
  };

  const handleDeleteLog = () => {
    if (!draftLog.id) {
      alert('추가 중에는 삭제할 수 없습니다');
      return;
    }

    setLogs(prev => prev.filter(log => log.id !== draftLog.id));
    setDraftLog(null);
  };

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
          onChangeDraft={handleChangeDraft}
          onSaveLog={handleSaveLog}
          onDeleteLog={handleDeleteLog}
        />
      )}
    </>
  );
}
