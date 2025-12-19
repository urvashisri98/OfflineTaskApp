export type SyncStatus = 'PENDING' | 'SYNCED' | 'FAILED';

export interface Task {
  id: string;
  title: string;
  amount: number;
  createdAt: string;
  syncStatus: SyncStatus;
}
