import { Suspense } from 'react';
import HistoryContent from './HistoryContent';

export default function HistoryPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Riwayat Screening</h1>
        <p className="text-gray-600">Lihat riwayat screening diabetes Anda</p>
      </div>

      <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
        <HistoryContent />
      </Suspense>
    </div>
  );
}
