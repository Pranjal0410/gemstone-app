import { useState } from 'react';
import Head from 'next/head';
import { gemstones } from '../data/gemstones';

const MOODS = ['Calm', 'Energized', 'Focused', 'Spiritual', 'Creative', 'Protected'];
const INTENTIONS = ['Love', 'Abundance', 'Clarity', 'Healing', 'Confidence', 'Peace'];
const COLORS = ['Red', 'Blue', 'Green', 'Purple', 'Clear', 'Black', 'Pink', 'Yellow'];

const COLOR_HEX = {
  Red: '#a03040', Blue: '#3050b0', Green: '#308858',
  Purple: '#6050b0', Clear: '#6090a8', Black: '#404055',
  Pink: '#b04868', Yellow: '#a08828',
};

const ELEMENT_EMOJI = { Fire: '🔥', Water: '💧', Earth: '🌿', Air: '🌬️', All: '✨' };

function score(gem, mood, intention, color) {
  let s = 0;
  if (mood && gem.moods.includes(mood)) s += 3;
  if (intention && gem.intentions.includes(intention)) s += 3;
  if (color && gem.color.includes(color)) s += 4;
  return s;
}

function matchLabel(s) {
  if (s >= 8) return { label: 'Perfect Match', cls: 'match-perfect' };
  if (s >= 5) return { label: 'Strong Match', cls: 'match-strong' };
  return { label: 'Good Match', cls: 'match-good' };
}

function recommend(mood, intention, color) {
  return [...gemstones]
    .map(g => ({ ...g, score: score(g, mood, intention, color) }))
    .filter(g => g.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function Chip({ label, selected, onClick }) {
  return (
    <button className={selected ? 'chip chip--on' : 'chip'} onClick={onClick}>
      {label}
    </button>
  );
}

export default function Home() {
  const [mood, setMood] = useState('');
  const [intention, setIntention] = useState('');
  const [color, setColor] = useState('');
  const [results, setResults] = useState(null);

  function toggle(val, setter, current) {
    setter(current === val ? '' : val);
    setResults(null);
  }

  function handleFind() {
    const gems = recommend(mood, intention, color);
    setResults(gems.length ? gems : []);
  }

  function handleClear() {
    setMood(''); setIntention(''); setColor(''); setResults(null);
  }

  const canFind = mood || intention || color;

  return (
    <>
      <Head><title>Gemstone Finder</title></Head>
      <div className="page">
        <header>
          <div className="header-gem">✦</div>
          <h1>Gemstone Finder</h1>
          <p className="sub">Pick what resonates. Find your stone.</p>
        </header>

        <section className="card">
          <div className="field">
            <span className="field-label">Mood</span>
            <div className="chips">
              {MOODS.map(m => <Chip key={m} label={m} selected={mood === m} onClick={() => toggle(m, setMood, mood)} />)}
            </div>
          </div>
          <div className="field">
            <span className="field-label">Intention</span>
            <div className="chips">
              {INTENTIONS.map(i => <Chip key={i} label={i} selected={intention === i} onClick={() => toggle(i, setIntention, intention)} />)}
            </div>
          </div>
          <div className="field">
            <span className="field-label">Color drawn to</span>
            <div className="chips">
              {COLORS.map(c => <Chip key={c} label={c} selected={color === c} onClick={() => toggle(c, setColor, color)} />)}
            </div>
          </div>

          <div className="btn-row">
            <button className="find-btn" onClick={handleFind} disabled={!canFind}>
              Find My Stones
            </button>
            {canFind && (
              <button className="clear-btn" onClick={handleClear}>Clear</button>
            )}
          </div>
        </section>

        {results !== null && (
          <section className="results">
            {results.length === 0 ? (
              <p className="empty">No strong matches found. Try a different combination.</p>
            ) : (
              results.map((gem, i) => {
                const accentColor = COLOR_HEX[gem.color[0]] || '#5a4f90';
                const { label, cls } = matchLabel(gem.score);
                return (
                  <div
                    key={gem.name}
                    className="gem-card"
                    style={{ borderLeft: `3px solid ${accentColor}`, animationDelay: `${i * 80}ms` }}
                  >
                    <div className="gem-left">
                      <span className="gem-emoji">{gem.emoji}</span>
                    </div>
                    <div className="gem-right">
                      <div className="gem-header">
                        <span className="gem-name">{gem.name}</span>
                        <span className="gem-chakra">{gem.chakra} Chakra</span>
                        <span className={`match-badge ${cls}`}>{label}</span>
                      </div>
                      <p className="gem-desc">{gem.description}</p>
                      <div className="tags">
                        {gem.properties.map(p => <span key={p} className="tag">{p}</span>)}
                      </div>
                      <div className="gem-meta">
                        <span className="meta-item">
                          {ELEMENT_EMOJI[gem.element] || ''} {gem.element}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </section>
        )}
      </div>
    </>
  );
}
