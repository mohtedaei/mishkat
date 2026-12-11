'use client';

import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type UserCredential,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export async function signInWithGoogle(): Promise<UserCredential> {
  return signInWithPopup(auth, googleProvider);
}

export async function signInWithGoogleRedirect(): Promise<void> {
  return signInWithRedirect(auth, googleProvider);
}

export async function consumeGoogleRedirectResult(): Promise<UserCredential | null> {
  return getRedirectResult(auth);
}

export async function logOut(): Promise<void> {
  return signOut(auth);
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;

export async function testConnection(): Promise<void> {
  if (connectionTested || typeof window === 'undefined') return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}

const VISITOR_DOC_PATH = 'site_stats/visitors';
let entryVisitRecorded = false;

export function subscribeAndCountVisitor(
  onCount: (count: number) => void
): Unsubscribe {
  void testConnection();
  const visitorRef = doc(db, 'site_stats', 'visitors');

  const unsubscribe = onSnapshot(
    visitorRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.data()?.count;
        if (typeof val === 'number' && Number.isFinite(val)) {
          onCount(val);
        }
      }
    },
    (error) => {
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
        handleFirestoreError(error, OperationType.GET, VISITOR_DOC_PATH);
      }
    }
  );

  if (!entryVisitRecorded) {
    entryVisitRecorded = true;
    void (async () => {
      try {
        const nextCount = await runTransaction(db, async (transaction) => {
          const snap = await transaction.get(visitorRef);
          if (!snap.exists()) {
            transaction.set(visitorRef, {
              count: 1,
              updatedAt: serverTimestamp(),
            });
            return 1;
          }
          const current = snap.data()?.count;
          const prevCount =
            typeof current === 'number' && Number.isFinite(current) && current >= 1
              ? Math.floor(current)
              : 0;
          const updatedCount = prevCount + 1;
          transaction.update(visitorRef, {
            count: updatedCount,
            updatedAt: serverTimestamp(),
          });
          return updatedCount;
        });
        onCount(nextCount);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
          handleFirestoreError(error, OperationType.WRITE, VISITOR_DOC_PATH);
        }
      }
    })();
  }

  return unsubscribe;
}
