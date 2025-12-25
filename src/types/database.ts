export type OperationType = 'encrypt' | 'decrypt'

export interface HistoryRecord {
  id: string
  user_id: string
  type: OperationType
  input_text: string
  output_text: string
  caesar_shift: number
  vigenere_key: string
  is_favorite: boolean
  created_at: string
}

export interface CreateHistoryInput {
  type: OperationType
  input_text: string
  output_text: string
  caesar_shift: number
  vigenere_key: string
}

export interface User {
  id: string
  email: string
}
