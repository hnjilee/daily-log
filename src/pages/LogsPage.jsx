import { useContext, useEffect, useState } from 'react';
import Header from '../components/Header';
import Calendar from '../components/Calendar';
import LogList from '../components/LogList';
import LogEditor from '../components/LogEditor';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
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
      setLogs(querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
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
      if (!draftLog.id) {
        // create
        const logRef = await addDoc(
          collection(db, 'users', currentUser.uid, 'logs'),
          draftLog,
        );
        setLogs(prev => [...prev, { ...draftLog, id: logRef.id }]);
      } else {
        // update
        const logRef = doc(db, 'users', currentUser.uid, 'logs', draftLog.id);
        await updateDoc(logRef, { ...draftLog });
        setLogs(prev =>
          prev.map(log => (log.id === draftLog.id ? draftLog : log)),
        );
      }
    } catch (e) {
      console.error('Error saving document: ', e);
    } finally {
      setDraftLog(null);
    }
  };

  const handleDeleteLog = async () => {
    if (!draftLog.id) {
      alert('추가 중에는 삭제할 수 없습니다');
      return;
    }

    try {
      const logRef = doc(db, 'users', currentUser.uid, 'logs', draftLog.id);
      await deleteDoc(logRef);
      setLogs(prev => prev.filter(log => log.id !== draftLog.id));
    } catch (e) {
      console.error('Error deleting document: ', e);
    } finally {
      setDraftLog(null);
    }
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
