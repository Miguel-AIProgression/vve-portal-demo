export interface Property {
  id: string;
  address: string;
  type: 'apartment' | 'house';
  unit?: string;
  size: number; // m2
  buildYear: number;
}

export interface Policy {
  id: string;
  propertyId: string;
  type: 'opstal' | 'wa' | 'glas' | 'inboedel' | 'aansprakelijkheid';
  insurer: string;
  policyNumber: string;
  startDate: string;
  endDate: string;
  premium: number; // yearly
  coverage: number; // coverage amount
  status: 'active' | 'expiring' | 'expired';
  documents: PolicyDocument[];
}

export interface PolicyDocument {
  id: string;
  name: string;
  type: 'pdf' | 'docx';
  uploadDate: string;
  size: string;
}

export interface Question {
  id: string;
  userId: string;
  userName: string;
  propertyId?: string;
  question: string;
  answer?: string;
  timestamp: string;
  status: 'pending' | 'answered';
}
