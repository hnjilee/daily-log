import {
  getDocs,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { LOG_DATE_FORMAT } from '../constants/date';
import dayjs from 'dayjs';

export async function getLogs(userId) {
  const querySnapshot = await getDocs(collection(db, 'users', userId, 'logs'));
  return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
}

export function createLog(userId, draft) {
  return addDoc(collection(db, 'users', userId, 'logs'), {
    ...draft,
    date: Timestamp.fromDate(dayjs(draft.date, LOG_DATE_FORMAT).toDate()),
  });
}

export function updateLog(userId, draft) {
  const logRef = doc(db, 'users', userId, 'logs', draft.id);
  return updateDoc(logRef, {
    ...draft,
    date: Timestamp.fromDate(dayjs(draft.date, LOG_DATE_FORMAT).toDate()),
  });
}

export function deleteLog(userId, logId) {
  const logRef = doc(db, 'users', userId, 'logs', logId);
  return deleteDoc(logRef);
}
