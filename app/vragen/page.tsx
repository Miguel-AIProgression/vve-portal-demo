'use client';

import { useState } from 'react';
import { sampleQuestions, properties } from '@/data/mockData';

export default function QuestionsPage() {
  const [questions, setQuestions] = useState(sampleQuestions);
  const [newQuestion, setNewQuestion] = useState('');
  const [selectedProperty, setSelectedProperty] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;

    setIsSubmitting(true);

    // Simuleer RAG processing
    setTimeout(() => {
      const mockAnswer = generateMockAnswer(newQuestion);

      const question = {
        id: `q-${Date.now()}`,
        userId: 'current-user',
        userName: 'Huidige gebruiker',
        propertyId: selectedProperty || undefined,
        question: newQuestion,
        answer: mockAnswer,
        timestamp: new Date().toISOString(),
        status: 'answered' as const,
      };

      setQuestions([question, ...questions]);
      setNewQuestion('');
      setSelectedProperty('');
      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const generateMockAnswer = (question: string): string => {
    const lowerQ = question.toLowerCase();

    if (lowerQ.includes('opstal')) {
      return 'De opstalverzekering dekt schade aan het gebouw zelf, zoals muren, daken, vloeren en vaste installaties. Dit omvat schade door brand, storm, blikseminslag, waterschade en inbraak. Het verzekerde bedrag is gebaseerd op de herbouwwaarde van de woning.';
    }

    if (lowerQ.includes('wa') || lowerQ.includes('wettelijke aansprakelijkheid')) {
      return 'De WA-verzekering dekt schade die u of uw medebewoners aan derden veroorzaken. Dit kan gaan om letselschade, materiële schade of gevolgschade. De dekking bedraagt tot €2.500.000 per gebeurtenis.';
    }

    if (lowerQ.includes('glas')) {
      return 'De glasverzekering dekt breuk van ruiten, spiegels, glazen deuren en andere glaswerk in uw woning. Ook isolatieglas en HR-glas vallen hieronder. Schade wordt vergoed op basis van de vervangingswaarde.';
    }

    if (lowerQ.includes('eigen risico')) {
      return 'Het eigen risico verschilt per type verzekering en per verzekeraar. Voor de meeste opstalverzekeringen bedraagt dit €250-€500. Voor glasschade is vaak geen eigen risico van toepassing. Controleer uw polisvoorwaarden voor de exacte bedragen.';
    }

    if (lowerQ.includes('schade') && lowerQ.includes('melden')) {
      return 'U kunt schade melden via de website of telefonisch bij uw verzekeraar. Heeft u de polisnummer bij de hand en maak foto\'s van de schade. De meeste verzekeraars hebben een 24/7 schademeldingslijn. U vindt de contactgegevens in uw polisdocumenten.';
    }

    if (lowerQ.includes('premie') || lowerQ.includes('kosten')) {
      return 'De premie wordt jaarlijks vastgesteld op basis van verschillende factoren zoals de herbouwwaarde, de woningtype, bouwjaar en eventuele veiligheidsvoorzieningen. U kunt de premie jaarlijks of maandelijks betalen. Automatische incasso geeft vaak een kleine korting.';
    }

    if (lowerQ.includes('opzeg')) {
      return 'U kunt uw verzekering opzeggen tot uiterlijk één maand voor de verlengingsdatum. Dit doet u schriftelijk bij uw verzekeraar. Let op: het is verstandig om eerst een nieuwe verzekering af te sluiten voordat u de oude opzegt, zodat u niet zonder dekking komt te zitten.';
    }

    // Default antwoord
    return 'Bedankt voor uw vraag. Op basis van de beschikbare polisdocumenten kunnen we u het volgende vertellen: Voor specifieke informatie over deze vraag raden we aan contact op te nemen met uw verzekeraar. U vindt de contactgegevens in uw polisdocumenten. U kunt ook de polisvoorwaarden raadplegen voor meer details.';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Vragen & Antwoorden</h1>
        <p className="mt-2 text-gray-600">
          Stel uw vragen over verzekeringen en ontvang direct antwoord op basis van uw polisdocumenten
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-green-400 text-xl">✓</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700 font-medium">
                Uw vraag is succesvol beantwoord!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Ask Question Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Stel een vraag</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="property" className="block text-sm font-medium text-gray-700 mb-2">
                Pand (optioneel)
              </label>
              <select
                id="property"
                value={selectedProperty}
                onChange={(e) => setSelectedProperty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Algemene vraag</option>
                {properties.map((property) => (
                  <option key={property.id} value={property.id}>
                    {property.address} {property.unit && `- Unit ${property.unit}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
                Uw vraag
              </label>
              <textarea
                id="question"
                rows={4}
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Bijvoorbeeld: Wat dekt de opstalverzekering precies?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                required
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <span className="text-blue-500 text-xl">ℹ️</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    Het antwoord wordt gegenereerd op basis van uw polisdocumenten en algemene verzekeringskennis.
                    Voor juridisch bindende informatie raadpleeg altijd uw polisvoorwaarden.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-colors ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Antwoord wordt gegenereerd...
                </span>
              ) : (
                'Vraag stellen'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Eerdere vragen</h2>

        {questions.map((q) => {
          const property = q.propertyId ? properties.find(p => p.id === q.propertyId) : null;

          return (
            <div key={q.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Question */}
              <div className="p-6 border-b border-gray-200 bg-gray-50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-semibold text-gray-900">{q.userName}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(q.timestamp).toLocaleDateString('nl-NL', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    {property && (
                      <div className="text-sm text-gray-600 mb-2">
                        📍 {property.address} {property.unit && `- Unit ${property.unit}`}
                      </div>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    q.status === 'answered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {q.status === 'answered' ? 'Beantwoord' : 'In behandeling'}
                  </span>
                </div>
                <p className="text-gray-900 font-medium">{q.question}</p>
              </div>

              {/* Answer */}
              {q.answer && (
                <div className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold">AI</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-1">VVE Portal Assistent</p>
                      <p className="text-gray-700 leading-relaxed">{q.answer}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {questions.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">Nog geen vragen gesteld. Stel uw eerste vraag hierboven!</p>
        </div>
      )}
    </div>
  );
}
