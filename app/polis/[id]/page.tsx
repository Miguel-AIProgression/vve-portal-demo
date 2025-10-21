'use client';

import { getPolicyById, getPropertyById } from '@/data/mockData';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function PolicyDetailPage({ params }: { params: { id: string } }) {
  const policy = getPolicyById(params.id);

  if (!policy) {
    notFound();
  }

  const property = getPropertyById(policy.propertyId);

  const getStatusBadge = (status: string) => {
    const badges = {
      active: 'bg-green-100 text-green-800',
      expiring: 'bg-yellow-100 text-yellow-800',
      expired: 'bg-red-100 text-red-800',
    };
    return badges[status as keyof typeof badges] || badges.active;
  };

  const getPolicyTypeLabel = (type: string) => {
    const labels = {
      opstal: 'Opstalverzekering',
      wa: 'WA-verzekering',
      glas: 'Glasverzekering',
      inboedel: 'Inboedelverzekering',
      aansprakelijkheid: 'Aansprakelijkheidsverzekering',
    };
    return labels[type as keyof typeof labels] || type;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
          ← Terug naar overzicht
        </Link>
      </nav>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                {getPolicyTypeLabel(policy.type)}
              </h1>
              <p className="text-blue-100">
                {property?.address} {property?.unit && `- Unit ${property.unit}`}
              </p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusBadge(policy.status)}`}>
              {policy.status === 'active' ? 'Actief' : policy.status === 'expiring' ? 'Verloopt binnenkort' : 'Verlopen'}
            </span>
          </div>
        </div>

        {/* Policy Details */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Polisgegevens</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Verzekeraar</dt>
                  <dd className="text-base text-gray-900 font-medium">{policy.insurer}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Polisnummer</dt>
                  <dd className="text-base text-gray-900 font-medium">{policy.policyNumber}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Type verzekering</dt>
                  <dd className="text-base text-gray-900 font-medium">{getPolicyTypeLabel(policy.type)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="text-base text-gray-900 font-medium">
                    {policy.status === 'active' ? 'Actief' : policy.status === 'expiring' ? 'Verloopt binnenkort' : 'Verlopen'}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Financiële details</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Verzekerd bedrag</dt>
                  <dd className="text-base text-gray-900 font-medium">€{policy.coverage.toLocaleString('nl-NL')}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Jaarlijkse premie</dt>
                  <dd className="text-base text-gray-900 font-medium">€{policy.premium.toLocaleString('nl-NL')}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Maandelijkse premie</dt>
                  <dd className="text-base text-gray-900 font-medium">€{(policy.premium / 12).toFixed(2)}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Looptijd</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Ingangsdatum</dt>
                  <dd className="text-base text-gray-900 font-medium">
                    {new Date(policy.startDate).toLocaleDateString('nl-NL', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Einddatum</dt>
                  <dd className="text-base text-gray-900 font-medium">
                    {new Date(policy.endDate).toLocaleDateString('nl-NL', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Pandinformatie</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Adres</dt>
                  <dd className="text-base text-gray-900 font-medium">
                    {property?.address} {property?.unit && `- Unit ${property.unit}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Oppervlakte</dt>
                  <dd className="text-base text-gray-900 font-medium">{property?.size}m²</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Bouwjaar</dt>
                  <dd className="text-base text-gray-900 font-medium">{property?.buildYear}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Documenten</h2>
        </div>
        <div className="px-8 py-6">
          {policy.documents.length > 0 ? (
            <div className="space-y-3">
              {policy.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <span className="text-red-600 font-semibold text-sm">PDF</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{doc.name}</p>
                      <p className="text-sm text-gray-500">
                        {doc.size} • Geüpload op {new Date(doc.uploadDate).toLocaleDateString('nl-NL')}
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">
                    Downloaden
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Geen documenten beschikbaar</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex gap-4">
        <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Contact opnemen met verzekeraar
        </button>
        <button className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium">
          Schade melden
        </button>
      </div>
    </div>
  );
}
