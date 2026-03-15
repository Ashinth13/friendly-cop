export interface User {
  id: number
  name: string
  email: string
  role: 'citizen' | 'officer'
  phone?: string
  badge_number?: string
}

export interface Complaint {
  id: number
  user_id: number
  title: string
  description: string
  category: string
  status: 'pending' | 'investigating' | 'resolved' | 'closed'
  location?: string
  assigned_officer_id?: number
  officer_notes?: string
  officer_name?: string
  citizen_name?: string
  citizen_phone?: string
  created_at: string
  updated_at: string
}

export interface SOSAlert {
  id: number
  user_id: number
  latitude?: number
  longitude?: number
  address?: string
  message?: string
  status: 'active' | 'responded' | 'resolved'
  responded_by?: number
  responder_name?: string
  citizen_name?: string
  citizen_phone?: string
  created_at: string
}

export interface Tip {
  id: number
  title: string
  description: string
  category?: string
  location?: string
  is_anonymous: boolean
  submitted_by?: number
  submitter_name?: string
  status: 'new' | 'reviewed' | 'acted_upon'
  created_at: string
}

export interface Evidence {
  id: number
  complaint_id: number
  uploaded_by: number
  uploaded_by_name: string
  file_name: string
  file_path: string
  file_type: string
  description?: string
  created_at: string
}
