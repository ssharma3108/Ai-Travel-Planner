import { useState } from 'react';
import { Globe, Volume2, Copy, Download, Mic, MicOff } from 'lucide-react';
import { translateText } from '../../lib/aiServices';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' }
];

const COMMON_PHRASES = [
  'Hello',
  'Thank you',
  'Please',
  'Excuse me',
  'Where is the bathroom?',
  'How much does this cost?',
  'I need help',
  'Do you speak English?',
  'I don\'t understand',
  'Can you help me?',
  'Where is the hotel?',
  'I would like to order',
  'The bill, please',
  'Emergency',
  'Call the police'
];

interface MultilingualSupportProps {
  destination?: string;
}

export function MultilingualSupport({ destination }: MultilingualSupportProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('es');
  const [customText, setCustomText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [translatedPhrases, setTranslatedPhrases] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeTab, setActiveTab] = useState<'phrases' | 'translator' | 'voice'>('phrases');

  const handleTranslatePhrase = async (phrase: string) => {
    if (translatedPhrases[phrase]) return;

    try {
      const translation = await translateText(phrase, selectedLanguage);
      setTranslatedPhrases(prev => ({
        ...prev,
        [phrase]: translation
      }));
    } catch (error) {
      console.error('Translation failed:', error);
    }
  };

  const handleCustomTranslation = async () => {
    if (!customText.trim()) return;

    setLoading(true);
    try {
      const translation = await translateText(customText, selectedLanguage);
      setTranslatedText(translation);
    } catch (error) {
      console.error('Translation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const speakText = (text: string, language: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    }
  };

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setCustomText(transcript);
      };

      recognition.start();
    }
  };

  const downloadPhrasebook = () => {
    const content = COMMON_PHRASES.map(phrase => {
      const translation = translatedPhrases[phrase] || phrase;
      return `${phrase} - ${translation}`;
    }).join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `phrasebook-${selectedLanguage}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedLang = LANGUAGES.find(lang => lang.code === selectedLanguage);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Multilingual Travel Assistant</h3>
            <p className="text-purple-100">Communicate confidently anywhere in the world</p>
          </div>
          <Globe size={48} className="text-purple-200" />
        </div>
      </div>

      {/* Language Selector */}
      <div className="p-6 border-b border-gray-200">
        <label className="form-label">Select Target Language</label>
        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
          className="w-full md:w-auto border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          {LANGUAGES.map(language => (
            <option key={language.code} value={language.code}>
              {language.flag} {language.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('phrases')}
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'phrases'
              ? 'border-b-2 border-purple-600 text-purple-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Common Phrases
        </button>
        <button
          onClick={() => setActiveTab('translator')}
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'translator'
              ? 'border-b-2 border-purple-600 text-purple-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Text Translator
        </button>
        <button
          onClick={() => setActiveTab('voice')}
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'voice'
              ? 'border-b-2 border-purple-600 text-purple-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Voice Assistant
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'phrases' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-semibold">Essential Travel Phrases</h4>
              <button
                onClick={downloadPhrasebook}
                className="flex items-center text-purple-600 hover:text-purple-700 text-sm"
              >
                <Download size={16} className="mr-1" />
                Download Phrasebook
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {COMMON_PHRASES.map((phrase, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{phrase}</span>
                    <button
                      onClick={() => handleTranslatePhrase(phrase)}
                      className="text-purple-600 hover:text-purple-700 text-sm"
                    >
                      Translate
                    </button>
                  </div>
                  
                  {translatedPhrases[phrase] && (
                    <div className="bg-purple-50 rounded p-3 mt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-purple-800 font-medium">
                          {selectedLang?.flag} {translatedPhrases[phrase]}
                        </span>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => speakText(translatedPhrases[phrase], selectedLanguage)}
                            className="text-purple-600 hover:text-purple-700"
                          >
                            <Volume2 size={16} />
                          </button>
                          <button
                            onClick={() => copyToClipboard(translatedPhrases[phrase])}
                            className="text-purple-600 hover:text-purple-700"
                          >
                            <Copy size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'translator' && (
          <div className="space-y-6">
            <div>
              <label className="form-label">Enter text to translate</label>
              <div className="flex space-x-2">
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Type anything you want to translate..."
                  className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                />
                <button
                  onClick={startVoiceRecognition}
                  className={`p-3 rounded-lg transition-colors ${
                    isListening
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
              </div>
            </div>

            <button
              onClick={handleCustomTranslation}
              disabled={!customText.trim() || loading}
              className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Translating...' : 'Translate'}
            </button>

            {translatedText && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium text-purple-800">
                    {selectedLang?.flag} Translation:
                  </h5>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => speakText(translatedText, selectedLanguage)}
                      className="text-purple-600 hover:text-purple-700"
                    >
                      <Volume2 size={16} />
                    </button>
                    <button
                      onClick={() => copyToClipboard(translatedText)}
                      className="text-purple-600 hover:text-purple-700"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
                <p className="text-purple-800 text-lg">{translatedText}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'voice' && (
          <div className="text-center space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8">
              <h4 className="text-xl font-semibold mb-4">Voice Translation</h4>
              <p className="text-gray-600 mb-6">
                Speak in English and get instant voice translation to {selectedLang?.name}
              </p>
              
              <button
                onClick={startVoiceRecognition}
                className={`w-32 h-32 rounded-full transition-all duration-300 ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {isListening ? <MicOff size={32} /> : <Mic size={32} />}
              </button>
              
              <p className="mt-4 text-sm text-gray-600">
                {isListening ? 'Listening... Speak now' : 'Tap to start speaking'}
              </p>
            </div>

            {customText && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-medium mb-2">You said:</h5>
                <p className="text-gray-800">{customText}</p>
              </div>
            )}

            <div className="bg-blue-50 rounded-lg p-4">
              <h5 className="font-medium text-blue-800 mb-2">💡 Voice Tips</h5>
              <div className="text-sm text-blue-700 space-y-1">
                <p>• Speak clearly and at a normal pace</p>
                <p>• Use simple, direct sentences</p>
                <p>• Ensure you're in a quiet environment</p>
                <p>• Allow microphone access when prompted</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Emergency Phrases */}
      <div className="bg-red-50 border-t border-red-200 p-6">
        <h4 className="font-semibold text-red-800 mb-4">🚨 Emergency Phrases</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {['Emergency', 'Call the police', 'I need help', 'Call an ambulance'].map((phrase, index) => (
            <div key={index} className="flex items-center justify-between bg-white rounded p-3 border border-red-200">
              <span className="font-medium text-red-800">{phrase}</span>
              <button
                onClick={() => handleTranslatePhrase(phrase)}
                className="text-red-600 hover:text-red-700 text-sm"
              >
                Translate
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}