import { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Bot, Languages } from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DemoNotice } from '../components/DemoNotice';
import { useLocalStorage } from '../hooks/useLocalStorage';

const LANG_CONFIG = {
  en: {
    label: 'English',
    welcome:
      'Namaste! I am AgriBot (Demo Mode). Ask me about crop selection, soil preparation, irrigation, IPM pest management, fertilizer planning, storage, or Indian government schemes.',
    suggestions: [
      'How do I prepare soil before sowing?',
      'Tips for drip irrigation & saving water?',
      'Tell me about PM-KISAN & Soil Health Card',
      'Safe crop protection practices (IPM)',
    ],
  },
  hi: {
    label: 'हिन्दी (Hindi)',
    welcome:
      'नमस्ते! मैं AgriBot (डेमो मोड) हूँ। आप मुझसे फसल चयन, मिट्टी तैयारी, सिंचाई, कीट प्रबंधन (IPM), उर्वरक, भंडारण या सरकारी योजनाओं के बारे में पूछ सकते हैं।',
    suggestions: [
      'बुवाई से पहले मिट्टी की तैयारी कैसे करें?',
      'ड्रिप सिंचाई से पानी कैसे बचाएं?',
      'PM-KISAN और मृदा स्वास्थ्य कार्ड की जानकारी दें',
      'सुरक्षित कीट प्रबंधन (IPM) क्या है?',
    ],
  },
  mr: {
    label: 'मराठी (Marathi)',
    welcome:
      'नमस्कार! मी AgriBot (डेमो मोड) आहे. पीक निवड, जमीन मशागत, सिंचन, कीड व्यवस्थापन (IPM), खत नियोजन, साठवणूक किंवा सरकारी योजनांबद्दल विचारा.',
    suggestions: [
      'पेरणीपूर्वी जमिनीची मशागत कशी करावी?',
      'ठिबक सिंचनाने पाणी कसे वाचवावे?',
      'PM-KISAN आणि मृदा आरोग्य कार्ड माहिती द्या',
      'सुरक्षित पीक संरक्षण (IPM) टिप्स सांगा',
    ],
  },
};

function generateDemoReply(text, lang) {
  const q = text.toLowerCase();

  if (lang === 'hi') {
    if (q.includes('सिंचाई') || q.includes('पानी') || q.includes('irrigation')) {
      return '[डेमो उत्तर] सुबह या शाम को सिंचाई करने से वाष्पीकरण कम होता है। ड्रिप सिंचाई से पानी की 30–50% तक बचत हो सकती है। जड़ क्षेत्र में नमी जांचकर ही सिंचाई करें।';
    }
    if (q.includes('pm-kisan') || q.includes('योजना') || q.includes('कार्ड') || q.includes('scheme')) {
      return '[डेमो उत्तर] PM-KISAN (pmkisan.gov.in), मृदा स्वास्थ्य कार्ड (soilhealth.dac.gov.in) और PMFBY फसल बीमा की आधिकारिक जानकारी आप "Govt Scheme Finder" पेज पर देख सकते हैं।';
    }
    if (q.includes('मिट्टी') || q.includes('soil') || q.includes('खाद')) {
      return '[डेमो उत्तर] बुवाई से पहले गहरी जुताई, अच्छी सड़ी गोबर की खाद (FYM) और मृदा स्वास्थ्य कार्ड के अनुसार संतुलित पोषक तत्व दें। सटीक परीक्षण के लिए Soil Health Analyzer देखें।';
    }
    if (q.includes('कीट') || q.includes('रोग') || q.includes('ipm') || q.includes('दवा')) {
      return '[डेमो उत्तर] किसी भी रासायनिक छिड़काव से पहले पीले/नीले चिपचिपे ट्रैप लगाएं और कीट स्तर जांचें। AgriMed में सुरक्षा जानकारी देखें और हमेशा पैक लेबल की सटीक मात्रा ही उपयोग करें।';
    }
    return '[डेमो उत्तर] यह AgriBot का डेमो उत्तर है (कोई लाइव AI API कनेक्ट नहीं है)। आप फसल, सिंचाई, मिट्टी, कैलेंडर, या सरकारी योजनाओं के लिए संबंधित AgriSmart टूल्स भी उपयोग कर सकते हैं।';
  }

  if (lang === 'mr') {
    if (q.includes('सिंचन') || q.includes('पाणी') || q.includes('ठिबक')) {
      return '[डेमो उत्तर] सकाळी किंवा संध्याकाळी सिंचन केल्यास बाष्पीभवन कमी होते. ठिबक सिंचनामुळे पाण्याची बचत होते आणि मुळांशी योग्य ओलावा राहतो.';
    }
    if (q.includes('pm-kisan') || q.includes('योजना') || q.includes('कार्ड')) {
      return '[डेमो उत्तर] PM-KISAN (pmkisan.gov.in), मृदा आरोग्य कार्ड (soilhealth.dac.gov.in) व PMFBY पीक विम्याची अधिकृत माहिती Govt Scheme Finder विभागात उपलब्ध आहे.';
    }
    if (q.includes('मशागत') || q.includes('जमीन') || q.includes('खत')) {
      return '[डेमो उत्तर] पेरणीपूर्वी चांगले कुजलेले शेणखत मिसळा आणि मृदा आरोग्य कार्डनुसार खतांचे नियोजन करा. अधिक मदतीसाठी Soil Health Analyzer वापरा.';
    }
    if (q.includes('कीड') || q.includes('रोग') || q.includes('ipm')) {
      return '[डेमो उत्तर] फवारणीपूर्वी पिवळे/निळे चिकट सापळे लावून निरीक्षण करा. AgriMed मध्ये सुरक्षिततेची माहिती वाचा आणि नेहमी अधिकृत लेबलवरील प्रमाणच वापरा.';
    }
    return '[डेमो उत्तर] हा AgriBot चा डेमो प्रतिसाद आहे (सध्या कोणतेही लाइव AI API जोडलेले नाही). अधिक माहितीसाठी डाव्या मेनूमधील संबंधित विभाग तपासा.';
  }

  // English demo rules
  if (q.includes('soil') || q.includes('fertilizer') || q.includes('prepare')) {
    return '[DEMO RESPONSE] Start with a Soil Health Card test before buying fertilizers. Incorporate well-decomposed compost/FYM, maintain drainage, and check pH (6.0–7.5 suits most crops). You can enter your values in the Soil Health Analyzer tool.';
  }
  if (q.includes('water') || q.includes('irrigation') || q.includes('drip')) {
    return '[DEMO RESPONSE] Irrigate early morning or late evening to cut evaporation losses. Drip irrigation + organic mulching helps conserve moisture. Use the Smart Irrigation Assistant for a stage-based demo schedule.';
  }
  if (q.includes('scheme') || q.includes('pm-kisan') || q.includes('loan') || q.includes('insurance')) {
    return '[DEMO RESPONSE] Key Indian portals include PM-KISAN (pmkisan.gov.in), PMFBY Crop Insurance (pmfby.gov.in), Soil Health Card (soilhealth.dac.gov.in), and e-NAM (enam.gov.in). Open the Govt Scheme Finder page for eligibility & document checklists.';
  }
  if (q.includes('pest') || q.includes('disease') || q.includes('spray') || q.includes('ipm') || q.includes('medicine')) {
    return '[DEMO RESPONSE] Always scout the field and use sticky/pheromone traps before spraying. Never guess pesticide dosages—check AgriMed for PPE/PHI safety notes and consult the official printed pack label or local KVK officer.';
  }
  if (q.includes('harvest') || q.includes('storage') || q.includes('mandi')) {
    return '[DEMO RESPONSE] Harvest during cool morning hours, grade produce cleanly, and dry grains below 12% moisture before storage. Check the Mandi Price Tracker & Storage Finder for planning.';
  }
  return '[DEMO RESPONSE] AgriBot is currently running in offline demo mode (no external LLM API key connected). Ask about soil preparation, irrigation, IPM crop protection, harvest/storage, or government schemes, or explore the left sidebar tools!';
}

export function AgriBotPage() {
  const [lang, setLang] = useLocalStorage('agrismart_bot_lang', 'en');
  const [messages, setMessages] = useLocalStorage('agrismart_bot_messages', [
    { id: 'm-init', sender: 'bot', text: LANG_CONFIG.en.welcome },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || typing) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setTyping(true);

    setTimeout(() => {
      const botReply = generateDemoReply(clean, lang);
      setMessages((prev) => [...prev, { id: `b-${Date.now()}`, sender: 'bot', text: botReply }]);
      setTyping(false);
    }, 500);
  };

  const handleLangChange = (newLang) => {
    setLang(newLang);
    setMessages((prev) => [
      ...prev,
      { id: `sys-${Date.now()}`, sender: 'bot', text: LANG_CONFIG[newLang].welcome },
    ]);
  };

  const clearChat = () => {
    setMessages([{ id: `reset-${Date.now()}`, sender: 'bot', text: LANG_CONFIG[lang].welcome }]);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <span className="badge badge-demo">DEMO CHATBOT — NO EXTERNAL AI API CONNECTED</span>
          <h1 className="page-title" style={{ marginTop: 8 }}>AgriBot — Multilingual Farming Assistant</h1>
          <p className="page-subtitle">
            Ask farming questions in English, Hindi, or Marathi. Responses below are clearly labeled demo guidance.
          </p>
        </div>

        <div className="page-actions">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Languages size={17} />
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={lang}
              onChange={(e) => handleLangChange(e.target.value)}
              aria-label="Select AgriBot language"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="mr">मराठी (Marathi)</option>
            </select>
          </div>
          <button type="button" className="btn btn-outline" onClick={clearChat}>
            <Trash2 size={15} /> Clear Chat
          </button>
        </div>
      </div>

      <DemoNotice
        variant="info"
        badge="DEMO MODE"
        title="Rule-Based Demo Responses"
        message="No external AI model API key is configured. AgriBot provides structured offline demo responses in English, Hindi, and Marathi without inventing pesticide dosages."
      />

      {/* Suggested Questions */}
      <div className="pill-row" style={{ marginBottom: 16 }}>
        {LANG_CONFIG[lang].suggestions.map((sug) => (
          <button
            key={sug}
            type="button"
            className="pill"
            onClick={() => sendMessage(sug)}
          >
            {sug}
          </button>
        ))}
      </div>

      <div className="chat-window">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
              {msg.sender === 'bot' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>
                  <Bot size={14} /> AgriBot ({LANG_CONFIG[lang].label})
                </div>
              )}
              {msg.text}
            </div>
          ))}
          {typing && (
            <div className="chat-bubble bot" style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
              AgriBot is typing...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          style={{
            display: 'flex',
            gap: 10,
            padding: 14,
            borderTop: '1px solid var(--border-color)',
            background: 'var(--bg-surface-muted)',
          }}
        >
          <input
            className="form-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask in ${LANG_CONFIG[lang].label}...`}
            aria-label="AgriBot message input"
          />
          <button type="submit" className="btn btn-primary" disabled={!input.trim() || typing}>
            <Send size={16} /> Send
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
