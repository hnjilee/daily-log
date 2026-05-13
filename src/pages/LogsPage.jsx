import { useState } from 'react';
import Header from '../components/Header';
import Calendar from '../components/Calendar';
import LogList from '../components/LogList';
import LogEditor from '../components/LogEditor';

export default function LogsPage() {
  const [logs, setLogs] = useState([
    { id: 1, date: new Date(2026, 5, 1), title: 'log1', content: 'log1' },
    { id: 2, date: new Date(2026, 5, 2), title: 'log2', content: 'log2' },
    { id: 3, date: new Date(2026, 5, 3), title: 'log3', content: 'log3' },
  ]);
  const [draftLog, setDraftLog] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const filteredLogs = logs.filter(log => {
    if (selectedDate === null) return true;
    return log.date.toDateString() === selectedDate.toDateString();
  });

  const validDates = logs.map(log => log.date);

  const handleClickLog = id =>
    setDraftLog({ ...logs.find(log => log.id === id) });

  const handleAddLog = () => {
    const draft = {
      date: Date.now(),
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

  const handleDeleteLog = id => {
    setLogs(prev => prev.filter(log => log.id !== id));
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
        onClickNewBtn={handleAddLog}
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
