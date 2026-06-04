import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { createLog, deleteLog, getLogs, updateLog } from '../apis/logs';
import dayjs from '../lib/dayjs';
import { LOG_DATE_FORMAT } from '../constants/date';

export default function useLogs() {
  /* 컨텍스트 & 상태 */

  const { currentUser } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);
  const [draftLog, setDraftLog] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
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

  /* 파생 데이터 */

  const filteredLogs = logs.filter(log => {
    if (!selectedDate) return true;
    return log.date === selectedDate;
  });

  const validDates = useMemo(() => new Set(logs.map(log => log.date)), [logs]);

  /* logs 데이터 요청 */

  const fetchLogs = useCallback(async () => {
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
  }, [currentUser.uid]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  /* 이벤트 처리 함수 */

  const handleClickLog = id => {
    setError(prev => ({ ...prev, form: null }));
    setDraftLog({ ...logs.find(log => log.id === id) });
  };

  const handleAddLog = () => {
    setError(prev => ({ ...prev, form: null }));

    const draft = {
      date: dayjs().format(LOG_DATE_FORMAT),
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

  const handleCloseErrorMsg = () =>
    setError(prev => ({ ...prev, global: null }));

  const handleRetry = () => {
    if (!retryAction) return;
    retryAction();
    setRetryAction(null);
  };

  return {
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
  };
}
