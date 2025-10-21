'use client';

import { properties, policies, getExpiringPolicies, getPoliciesByProperty, getTotalPremiumByProperty } from '@/data/mockData';
import Link from 'next/link';

export default function Dashboard() {
  const expiringPolicies = getExpiringPolicies();
  const totalPolicies = policies.length;
  const totalPremium = policies.reduce((sum, p) => sum + p.premium, 0);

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
      opstal: 'Opstal',
      wa: 'WA',
      glas: 'Glas',
      inboedel: 'Inboedel',
      aansprakelijkheid: 'Aansprakelijkheid',
    };
    return labels[type as keyof typeof labels] || type;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Polisoverzicht</h1>
        <p className="mt-2 text-gray-600">Beheer en bekijk alle verzekeringen voor uw panden</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Totaal Polissen</p>
              <p className="text-3xl font-bold text-gray-900">{totalPolicies}</p>
            </div>
            <div className="text-4xl">📋</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Jaarlijkse Premie</p>
              <p className="text-3xl font-bold text-gray-900">€{totalPremium.toLocaleString('nl-NL')}</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">Verlopend Binnenkort</p>
              <p className="text-3xl font-bold text-yellow-600">{expiringPolicies.length}</p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>
      </div>

      {/* Expiring Policies Alert */}
      {expiringPolicies.length > 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-2xl">⚠️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong className="font-medium">Let op:</strong> {expiringPolicies.length} polis(sen) verlopen binnenkort.
                Controleer of deze verlengd moeten worden.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Properties and Policies */}
      <div className="space-y-8">
        {properties.map((property) => {
          const propertyPolicies = getPoliciesByProperty(property.id);
          const totalPropertyPremium = getTotalPremiumByProperty(property.id);

          return (
            <div key={property.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {property.address} {property.unit && `- Unit ${property.unit}`}
                    </h2>
                    <p className="text-blue-100 text-sm mt-1">
                      {property.size}m² • Bouwjaar {property.buildYear} • {propertyPolicies.length} polissen
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-100 text-sm">Totale premie</p>
                    <p className="text-2xl font-bold text-white">€{totalPropertyPremium.toLocaleString('nl-NL')}</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {propertyPolicies.map((policy) => (
                    <Link
                      key={policy.id}
                      href={`/polis/${policy.id}`}
                      className="block border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow hover:border-blue-300"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{getPolicyTypeLabel(policy.type)}</h3>
                          <p className="text-sm text-gray-500">{policy.insurer}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(policy.status)}`}>
                          {policy.status === 'active' ? 'Actief' : policy.status === 'expiring' ? 'Verloopt' : 'Verlopen'}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Polisnummer:</span>
                          <span className="font-medium text-gray-900">{policy.policyNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Dekking:</span>
                          <span className="font-medium text-gray-900">€{policy.coverage.toLocaleString('nl-NL')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Premie:</span>
                          <span className="font-medium text-gray-900">€{policy.premium.toLocaleString('nl-NL')}/jaar</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Loopt tot:</span>
                          <span className="font-medium text-gray-900">
                            {new Date(policy.endDate).toLocaleDateString('nl-NL')}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <span className="text-blue-600 text-sm font-medium hover:text-blue-800">
                          Bekijk details →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
