import { useContext, useEffect, useState } from 'react';
import Header from '../components/Header';
import Calendar from '../components/Calendar';
import LogList from '../components/LogList';
import LogEditor from '../components/LogEditor';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { AuthContext } from '../contexts/AuthContext';

export default function LogsPage() {
  const { currentUser } = useContext(AuthContext);

  const [logs, setLogs] = useState([]);
  const [draftLog, setDraftLog] = useState(null);
  const [selectedDate, setSelectedDate] = useState('ALL');

  const filteredLogs = logs.filter(log => {
    if (selectedDate === 'ALL') return true;
    return log.date === selectedDate;
  });

  const validDates = ['ALL', ...new Set(logs.map(log => log.date))];

  useEffect(() => {
    async function fetchLogs() {
      const querySnapshot = await getDocs(
        collection(db, 'users', currentUser.uid, 'logs'),
      );
      setLogs(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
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
    if (!draftLog.id) {
      // create
      const draft = { ...draftLog, id: crypto.randomUUID() };
      setLogs(prev => [...prev, draft]);

      try {
        await addDoc(collection(db, 'users', currentUser.uid, 'logs'), draft);
      } catch (e) {
        console.error('Error adding document: ', e);
      }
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
