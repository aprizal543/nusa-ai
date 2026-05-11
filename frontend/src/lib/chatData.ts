import { FileText, GitCompare, MessageSquare, TrendingUp } from 'lucide-react';

export const suggestionPrompts = [
  {
    icon: FileText,
    label: 'Ringkas APBN 2025',
    query: 'Ringkas APBN 2025 Indonesia secara objektif dan sertakan poin utama belanja negara.'
  },
  {
    icon: MessageSquare,
    label: 'Apa isi revisi UU TNI?',
    query: 'Jelaskan poin-poin utama revisi Undang-Undang TNI dan implikasinya terhadap tata kelola pertahanan.'
  },
  {
    icon: TrendingUp,
    label: 'Dampak subsidi energi',
    query: 'Analisis dampak kebijakan subsidi energi terhadap APBN, inflasi, dan rumah tangga Indonesia.'
  },
  {
    icon: GitCompare,
    label: 'Bandingkan RPJMN',
    query: 'Bandingkan fokus utama RPJMN 2020-2024 dengan RPJMN 2025-2029.'
  }
];

export const initialChatHistory = [
  {
    id: 'example-1',
    title: 'Contoh: Analisis APBN 2025',
    preview: 'Kerangka analisis alokasi anggaran dan prioritas belanja negara.',
    timestamp: new Date()
  },
  {
    id: 'example-2',
    title: 'Contoh: Kebijakan subsidi energi',
    preview: 'Dampak fiskal, sosial, dan ekonomi dari subsidi energi.',
    timestamp: new Date()
  }
];
