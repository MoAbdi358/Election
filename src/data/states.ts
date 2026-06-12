export type StateStatus = 'voting' | 'closed' | 'not_started'

export interface SomaliState {
  id: string
  name: string
  status: StateStatus
  votes: number
  progress: number
}

export const initialStates: SomaliState[] = [
  { id: 'banadir', name: 'Banadir', status: 'voting', votes: 345000, progress: 85 },
  { id: 'puntland', name: 'Puntland', status: 'closed', votes: 198500, progress: 100 },
  { id: 'jubaland', name: 'Jubaland', status: 'voting', votes: 156200, progress: 62 },
  {
    id: 'koonfur',
    name: 'Koonfur Galbeed',
    status: 'not_started',
    votes: 0,
    progress: 0,
  },
  { id: 'galmudug', name: 'Galmudug', status: 'voting', votes: 124800, progress: 48 },
  { id: 'hirshabelle', name: 'Hirshabelle', status: 'closed', votes: 231500, progress: 100 },
]

export function getStatusLabel(status: StateStatus): string {
  switch (status) {
    case 'voting':
      return 'Voting Active'
    case 'closed':
      return 'Closed'
    case 'not_started':
      return 'Preparing'
  }
}

export function getStatusColor(status: StateStatus): string {
  switch (status) {
    case 'voting':
      return 'text-primary'
    case 'closed':
      return 'text-green-400'
    case 'not_started':
      return 'text-outline'
  }
}
