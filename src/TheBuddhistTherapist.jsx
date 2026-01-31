import React, { useState } from 'react';

// The Buddhist Therapist - CBT meets Eastern Philosophy
// Full interactive version: https://claude.ai/public/artifacts/5f8a2604-116d-40dd-8738-42804016c238

const TheBuddhistTherapist = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const responses = {
          catastrophizing: {
                  pattern: "Catastrophizing",
                  cbtName: "Fortune Telling / Magnification",
                  easternName: "Papañca (Mental Proliferation)",
                  triggers: ['worst', 'disaster', 'ruined', 'never', 'always', 'terrible', 'horrible', 'going to fail', 'falling apart', 'what if'],
                  realTalk: "Your brain is writing horror movies about your future. 85% of the scary shit you imagine never actually happens.",
                  cbt: "This is 'fortune telling' — predicting disaster without evidence.",
                  eastern: "The Buddha called this papañca — taking one small worry and spinning it into a universe of suffering.",
                  stoic: "\"We suffer more often in imagination than in reality.\" — Seneca",
                  practice: { name: "Labeling", time: "10-15 min", instructions: "When the thought shows up, mentally whisper 'worrying'. Don't fight it. Just name it." }
          },
          anxiety: {
                  pattern: "Anxiety Spiral",
                  cbtName: "Worry / Rumination", 
                  easternName: "Dukkha (Suffering from Craving Certainty)",
                  triggers: ['anxious', 'anxiety', 'worried', 'worry', 'racing thoughts', 'nervous', 'panic', 'overwhelmed', 'stressed', 'overthinking'],
                  realTalk: "Your threat-detection system evolved to protect you from tigers. Now it's protecting you from emails.",
                  cbt: "Worry feels productive but you're just rehearsing pain.",
                  eastern: "Lao Tzu: 'If you are anxious, you are living in the future.'",
                  stoic: "\"Today I escaped anxiety — I discarded it, because it was within me.\" — Marcus Aurelius",
                  practice: { name: "Box Breathing", time: "5-10 min", instructions: "Inhale 4 counts. Hold 4. Exhale 4. Hold 4. Repeat." }
          },
          imposter: {
                  pattern: "Imposter Syndrome",
                  cbtName: "Discounting the Positive",
                  easternName: "Asmitā (False Self-Identity)",
                  triggers: ['fraud', 'imposter', 'not good enough', 'dont belong', 'fake', 'found out', 'pretending'],
                  realTalk: "Imposter syndrome is more common in competent people. Your self-doubt is ironically evidence you're not an idiot.",
                  cbt: "You're explaining away achievements as luck while attributing setbacks to your core inadequacy.",
                  eastern: "The Bhagavad Gita: 'You have the right to work, but never to the fruit of work.'",
                  stoic: "Marcus Aurelius was Emperor of Rome and still journaled about his insecurities.",
                  practice: { name: "Self-Compassion", time: "15 min", instructions: "Hand on chest. Breathe. 'This is hard. Others feel this too. May I be kind to myself.'" }
          },
          general: {
                  pattern: "General Unease",
                  cbtName: "Emotional Reasoning",
                  easternName: "Dukkha (Unsatisfactoriness)",
                  triggers: [],
                  realTalk: "Sometimes you feel like shit with no clear reason. That's okay.",
                  cbt: "Feelings aren't facts. They're weather.",
                  eastern: "Muddy water, let stand, becomes clear. — Lao Tzu",
                  stoic: "\"What stands in the way becomes the way.\" — Marcus Aurelius",
                  practice: { name: "Breath Awareness", time: "15 min", instructions: "Sit down. Close eyes. Notice breath. When mind wanders, return." }
          }
    };

    const detectPattern = (text) => {
          const lower = text.toLowerCase();
          for (const [key, data] of Object.entries(responses)) {
                  if (key === 'general') continue;
                  if (data.triggers.some(t => lower.includes(t))) return { key, ...data };
          }
          return { key: 'general', ...responses.general };
    };

    const handleSubmit = () => {
          if (!input.trim()) return;
          setIsProcessing(true);
          setTimeout(() => { setResult(detectPattern(input)); setIsProcessing(false); }, 1500);
    };

    return (
          <div style={{ minHeight: '100vh', background: '#0f0f14', color: '#e8e8e8', padding: '40px 20px', fontFamily: 'system-ui' }}>
                  <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                            <h1 style={{ textAlign: 'center' }}>The Buddhist Therapist</h1>h1>
                            <p style={{ textAlign: 'center', color: '#888' }}>CBT + Eastern Philosophy. Tell me what's bothering you.</p>p>
                    {!result ? (
                      <div>
                                  <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="I can't stop worrying..." 
                                    style={{ width: '100%', minHeight: '120px', background: '#1a1a24', border: '1px solid #333', borderRadius: '8px', padding: '16px', color: '#e8e8e8' }} />
                                  <button onClick={handleSubmit} disabled={isProcessing} 
                                    style={{ width: '100%', marginTop: '16px', padding: '16px', background: '#4299e1', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                                    {isProcessing ? 'Processing...' : 'Get Perspective'}
                                  </button>button>
                      </div>div>
                    ) : (
                      <div>
                                  <h2>{result.pattern}</h2>h2>
                                  <p><strong>CBT:</strong>strong> {result.cbtName}</p>p>
                                  <p><strong>Eastern:</strong>strong> {result.easternName}</p>p>
                                  <p style={{ background: '#1a1a24', padding: '16px', borderRadius: '8px' }}>{result.realTalk}</p>p>
                                  <p><em>{result.stoic}</em>em></p>p>
                                  <h3>Try This: {result.practice.name} ({result.practice.time})</h3>h3>
                                  <p>{result.practice.instructions}</p>p>
                                  <button onClick={() => { setResult(null); setInput(''); }} style={{ marginTop: '16px', padding: '12px 24px', background: 'transparent', border: '1px solid #333', color: '#888', borderRadius: '8px', cursor: 'pointer' }}>
                                                Ask Something Else
                                  </button>button>
                      </div>div>
                          )}
                          <p style={{ textAlign: 'center', marginTop: '40px', color: '#444', fontSize: '12px' }}>Built by Aakarsh Sharma — 10,171 minutes meditated</p>p>
                  </div>div>
          </div>div>
        );
};

export default TheBuddhistTherapist;</div>
