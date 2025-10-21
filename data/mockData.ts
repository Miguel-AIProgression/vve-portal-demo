import { Property, Policy, Question } from '@/types';

export const properties: Property[] = [
  {
    id: 'prop-1',
    address: 'Keizersgracht 123',
    type: 'apartment',
    unit: 'A',
    size: 85,
    buildYear: 1920
  },
  {
    id: 'prop-2',
    address: 'Keizersgracht 123',
    type: 'apartment',
    unit: 'B',
    size: 92,
    buildYear: 1920
  },
  {
    id: 'prop-3',
    address: 'Keizersgracht 123',
    type: 'apartment',
    unit: 'C',
    size: 78,
    buildYear: 1920
  }
];

export const policies: Policy[] = [
  // Property 1 - Keizersgracht 123A
  {
    id: 'pol-1',
    propertyId: 'prop-1',
    type: 'opstal',
    insurer: 'Interpolis',
    policyNumber: 'OPS-2024-001',
    startDate: '2024-01-01',
    endDate: '2025-01-01',
    premium: 850,
    coverage: 450000,
    status: 'active',
    documents: [
      {
        id: 'doc-1',
        name: 'Opstalverzekering_Polisblad.pdf',
        type: 'pdf',
        uploadDate: '2024-01-01',
        size: '245 KB'
      },
      {
        id: 'doc-2',
        name: 'Voorwaarden_Opstal.pdf',
        type: 'pdf',
        uploadDate: '2024-01-01',
        size: '1.2 MB'
      }
    ]
  },
  {
    id: 'pol-2',
    propertyId: 'prop-1',
    type: 'wa',
    insurer: 'Centraal Beheer',
    policyNumber: 'WA-2024-445',
    startDate: '2024-03-01',
    endDate: '2025-03-01',
    premium: 320,
    coverage: 2500000,
    status: 'active',
    documents: [
      {
        id: 'doc-3',
        name: 'WA_Verzekering.pdf',
        type: 'pdf',
        uploadDate: '2024-03-01',
        size: '189 KB'
      }
    ]
  },
  {
    id: 'pol-3',
    propertyId: 'prop-1',
    type: 'glas',
    insurer: 'Interpolis',
    policyNumber: 'GLS-2024-112',
    startDate: '2024-01-01',
    endDate: '2025-01-01',
    premium: 125,
    coverage: 15000,
    status: 'active',
    documents: [
      {
        id: 'doc-4',
        name: 'Glasverzekering.pdf',
        type: 'pdf',
        uploadDate: '2024-01-01',
        size: '95 KB'
      }
    ]
  },

  // Property 2 - Keizersgracht 123B
  {
    id: 'pol-4',
    propertyId: 'prop-2',
    type: 'opstal',
    insurer: 'OHRA',
    policyNumber: 'OPS-2024-287',
    startDate: '2024-02-01',
    endDate: '2024-12-15',
    premium: 920,
    coverage: 480000,
    status: 'expiring',
    documents: [
      {
        id: 'doc-5',
        name: 'Opstalverzekering_OHRA.pdf',
        type: 'pdf',
        uploadDate: '2024-02-01',
        size: '312 KB'
      }
    ]
  },
  {
    id: 'pol-5',
    propertyId: 'prop-2',
    type: 'wa',
    insurer: 'OHRA',
    policyNumber: 'WA-2024-288',
    startDate: '2024-02-01',
    endDate: '2025-02-01',
    premium: 295,
    coverage: 2500000,
    status: 'active',
    documents: [
      {
        id: 'doc-6',
        name: 'WA_OHRA.pdf',
        type: 'pdf',
        uploadDate: '2024-02-01',
        size: '201 KB'
      }
    ]
  },
  {
    id: 'pol-6',
    propertyId: 'prop-2',
    type: 'aansprakelijkheid',
    insurer: 'OHRA',
    policyNumber: 'AVP-2024-289',
    startDate: '2024-02-01',
    endDate: '2025-02-01',
    premium: 180,
    coverage: 1250000,
    status: 'active',
    documents: [
      {
        id: 'doc-7',
        name: 'Aansprakelijkheid.pdf',
        type: 'pdf',
        uploadDate: '2024-02-01',
        size: '156 KB'
      }
    ]
  },

  // Property 3 - Keizersgracht 123C
  {
    id: 'pol-7',
    propertyId: 'prop-3',
    type: 'opstal',
    insurer: 'Centraal Beheer',
    policyNumber: 'OPS-2024-556',
    startDate: '2024-01-15',
    endDate: '2025-01-15',
    premium: 795,
    coverage: 420000,
    status: 'active',
    documents: [
      {
        id: 'doc-8',
        name: 'Opstal_CentraalBeheer.pdf',
        type: 'pdf',
        uploadDate: '2024-01-15',
        size: '278 KB'
      },
      {
        id: 'doc-9',
        name: 'Taxatierapport.pdf',
        type: 'pdf',
        uploadDate: '2024-01-15',
        size: '456 KB'
      }
    ]
  },
  {
    id: 'pol-8',
    propertyId: 'prop-3',
    type: 'wa',
    insurer: 'Centraal Beheer',
    policyNumber: 'WA-2024-557',
    startDate: '2024-01-15',
    endDate: '2025-01-15',
    premium: 310,
    coverage: 2500000,
    status: 'active',
    documents: [
      {
        id: 'doc-10',
        name: 'WA_Polis.pdf',
        type: 'pdf',
        uploadDate: '2024-01-15',
        size: '192 KB'
      }
    ]
  },
  {
    id: 'pol-9',
    propertyId: 'prop-3',
    type: 'glas',
    insurer: 'Centraal Beheer',
    policyNumber: 'GLS-2024-558',
    startDate: '2024-01-15',
    endDate: '2025-01-15',
    premium: 135,
    coverage: 18000,
    status: 'active',
    documents: [
      {
        id: 'doc-11',
        name: 'Glas_Verzekering.pdf',
        type: 'pdf',
        uploadDate: '2024-01-15',
        size: '103 KB'
      }
    ]
  }
];

export const sampleQuestions: Question[] = [
  {
    id: 'q-1',
    userId: 'user-1',
    userName: 'Jan de Vries',
    propertyId: 'prop-1',
    question: 'Wat dekt de opstalverzekering precies?',
    answer: 'De opstalverzekering dekt schade aan het gebouw zelf, inclusief de vaste onderdelen zoals muren, daken, vloeren en sanitair. Ook schade door brand, storm, blikseminslag, waterschade en inbraak vallen onder de dekking. Het verzekerde bedrag is €450.000, wat gebaseerd is op de herbouwwaarde van uw woning.',
    timestamp: '2024-10-15T10:30:00',
    status: 'answered'
  },
  {
    id: 'q-2',
    userId: 'user-2',
    userName: 'Maria Jansen',
    propertyId: 'prop-2',
    question: 'Hoe dien ik een schade in bij de WA-verzekering?',
    answer: 'Voor het indienen van een WA-schade kunt u contact opnemen met OHRA via hun schademeldingslijn op 088-6472 000, of via hun online portal. U heeft uw polisnummer (WA-2024-288) nodig. Zorg ervoor dat u foto\'s maakt van de schade en relevante documenten zoals correspondentie met betrokken partijen verzamelt.',
    timestamp: '2024-10-18T14:22:00',
    status: 'answered'
  },
  {
    id: 'q-3',
    userId: 'user-3',
    userName: 'Pieter Bakker',
    propertyId: 'prop-3',
    question: 'Mijn glasverzekering loopt af, wordt deze automatisch verlengd?',
    answer: 'Uw glasverzekering bij Centraal Beheer (GLS-2024-558) wordt inderdaad automatisch verlengd tenzij u of de verzekeraar deze opzegt. De premie kan wel aangepast worden. U ontvangt ongeveer 6 weken voor de verlengingsdatum een bericht met de nieuwe polisvoorwaarden en premie. Controleer dit bericht goed en neem contact op als u vragen heeft.',
    timestamp: '2024-10-20T09:15:00',
    status: 'answered'
  },
  {
    id: 'q-4',
    userId: 'user-1',
    userName: 'Jan de Vries',
    question: 'Is er een eigen risico bij stormschade aan het dak?',
    timestamp: '2024-10-21T11:45:00',
    status: 'pending'
  }
];

// Helper functions
export const getPoliciesByProperty = (propertyId: string): Policy[] => {
  return policies.filter(p => p.propertyId === propertyId);
};

export const getPropertyById = (propertyId: string): Property | undefined => {
  return properties.find(p => p.id === propertyId);
};

export const getPolicyById = (policyId: string): Policy | undefined => {
  return policies.find(p => p.id === policyId);
};

export const getExpiringPolicies = (): Policy[] => {
  return policies.filter(p => p.status === 'expiring');
};

export const getTotalPremiumByProperty = (propertyId: string): number => {
  return getPoliciesByProperty(propertyId).reduce((sum, p) => sum + p.premium, 0);
};
