import {
  getDocs,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from '../firebase/firebase';

export async function getLogs(userId) {
  const querySnapshot = await getDocs(collection(db, 'users', userId, 'logs'));
  return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
}

export function createLog(userId, draft) {
  return addDoc(collection(db, 'users', userId, 'logs'), draft);
}

export function updateLog(userId, draft) {
  const logRef = doc(db, 'users', userId, 'logs', draft.id);
  return updateDoc(logRef, { ...draft });
}

export function deleteLog(userId, logId) {
  const logRef = doc(db, 'users', userId, 'logs', logId);
  return deleteDoc(logRef);
}
