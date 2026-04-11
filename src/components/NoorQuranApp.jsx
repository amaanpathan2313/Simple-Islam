 
 import React, { useState, useRef, useEffect } from 'react';
import './NoorQuran.css';

const NoorQuranApp = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [playingNum, setPlayingNum] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Translation modal state
  const [modal, setModal] = useState(null);       // surah object { num, name }
  const [ayahs, setAyahs] = useState([]);
  const [loadingTrans, setLoadingTrans] = useState(false);
  const [transError, setTransError] = useState(null);

  // Al-Afasy reciter via free Islamic Network CDN
  const getAudioSrc = (num) =>
    `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${num}.mp3`;

  // When playingNum changes, load and play the new track
  useEffect(() => {
    if (playingNum === null) return;
    const audio = audioRef.current;
    const src = getAudioSrc(playingNum);
    audio.src = src;
    audio.load();
    audio.play().catch((err) => console.error('[NoorQuran] Play failed:', err));
    setIsPlaying(true);
  }, [playingNum]);

  const handleListen = (num) => {
    const audio = audioRef.current;
    if (playingNum === num) {
      if (isPlaying) { audio.pause(); setIsPlaying(false); }
      else { audio.play().catch(() => {}); setIsPlaying(true); }
    } else {
      audio.pause();
      setPlayingNum(num);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setPlayingNum((prev) => (prev < 114 ? prev + 1 : null));
  };

  // Urdu audio translation state
  const transAudioRef = useRef(null);
  const [transPlaying, setTransPlaying] = useState(false);
  const [transAyahIndex, setTransAyahIndex] = useState(0);
  const [playingArabic, setPlayingArabic] = useState(true); // true=arabic, false=urdu
  const ayahsRef = useRef([]);

  // Open translation modal — fetches Arabic text + Urdu text + prepares audio
  const openTranslation = async (surah) => {
    setModal(surah);
    setAyahs([]);
    setTransError(null);
    setLoadingTrans(true);
    setTransPlaying(false);
    setTransAyahIndex(0);
    setPlayingArabic(true);
    try {
      const res = await fetch(
        `https://api.alquran.cloud/v1/surah/${surah.num}/editions/quran-uthmani,ur.jalandhry`
      );
      const json = await res.json();
      if (json.code === 200) {
        const arabicAyahs = json.data[0].ayahs;
        const urduAyahs = json.data[1].ayahs;
        const merged = arabicAyahs.map((a, i) => ({
          number: a.numberInSurah,
          globalNumber: a.number,
          arabic: a.text,
          urdu: urduAyahs[i]?.text || '',
        }));
        setAyahs(merged);
        ayahsRef.current = merged;
      } else {
        setTransError('Could not load. Please try again.');
      }
    } catch (e) {
      setTransError('Network error. Please check your connection.');
    } finally {
      setLoadingTrans(false);
    }
  };

  // Audio URL builders
  // Arabic ayah: cdn.islamic.network/quran/audio/128/ar.alafasy/{globalAyahNumber}.mp3
  // Urdu ayah:   cdn.islamic.network/quran/audio/128/ur.khan/{globalAyahNumber}.mp3
  const getAyahAudioSrc = (globalNum, isArabic) => {
    const edition = isArabic ? 'ar.alafasy' : 'ur.khan';
    return `https://cdn.islamic.network/quran/audio/128/${edition}/${globalNum}.mp3`;
  };

  // Play a specific ayah index (Arabic first, then Urdu)
  const playAyahAt = (index, isArabic = true) => {
    const ayahsList = ayahsRef.current;
    if (index >= ayahsList.length) {
      setTransPlaying(false);
      setTransAyahIndex(0);
      return;
    }
    const ayah = ayahsList[index];
    const src = getAyahAudioSrc(ayah.globalNumber, isArabic);
    const audio = transAudioRef.current;
    audio.src = src;
    audio.load();
    audio.play().catch(() => {});
    setTransAyahIndex(index);
    setPlayingArabic(isArabic);
    setTransPlaying(true);
  };

  const handleTransAudioEnded = () => {
    const ayahsList = ayahsRef.current;
    if (playingArabic) {
      // Arabic done → play Urdu translation of same ayah
      playAyahAt(transAyahIndex, false);
    } else {
      // Urdu done → move to next ayah Arabic
      const nextIndex = transAyahIndex + 1;
      if (nextIndex < ayahsList.length) {
        playAyahAt(nextIndex, true);
      } else {
        setTransPlaying(false);
        setTransAyahIndex(0);
      }
    }
  };

  function navigateUser(){
      alert("Click on Translations ")
  }

  const toggleTransPlay = () => {
    const audio = transAudioRef.current;
    if (transPlaying) {
      audio.pause();
      setTransPlaying(false);
    } else {
      if (audio.src && audio.src !== window.location.href) {
        audio.play().catch(() => {});
        setTransPlaying(true);
      } else {
        playAyahAt(transAyahIndex, true);
      }
    }
  };

  const closeModal = () => {
    const audio = transAudioRef.current;
    if (audio) { audio.pause(); audio.src = ''; }
    setModal(null);
    setAyahs([]);
    setTransError(null);
    setTransPlaying(false);
    setTransAyahIndex(0);
    ayahsRef.current = [];
  };

  // Juz links data (30 links)
  const juzLinks = [
    { num: 1,  url: 'http://j.mp/2b8SiNO' },
    { num: 2,  url: 'http://j.mp/2b8RJmQ' },
    { num: 3,  url: 'http://j.mp/2bFSrtF' },
    { num: 4,  url: 'http://j.mp/2b8SXi3' },
    { num: 5,  url: 'http://j.mp/2b8RZm3' },
    { num: 6,  url: 'http://j.mp/28MBohs' },
    { num: 7,  url: 'http://j.mp/2bFRIZC' },
    { num: 8,  url: 'http://j.mp/2bufF7o' },
    { num: 9,  url: 'http://j.mp/2byr1bu' },
    { num: 10, url: 'http://j.mp/2bHfyUH' },
    { num: 11, url: 'http://j.mp/2bHf80y' },
    { num: 12, url: 'http://j.mp/2bWnTby' },
    { num: 13, url: 'http://j.mp/2bFTiKQ' },
    { num: 14, url: 'http://j.mp/2b8SUTA' },
    { num: 15, url: 'http://j.mp/2bFRQIM' },
    { num: 16, url: 'http://j.mp/2b8SegG' },
    { num: 17, url: 'http://j.mp/2brHsFz' },
    { num: 18, url: 'http://j.mp/2b8SCfc' },
    { num: 19, url: 'http://j.mp/2bFSq95' },
    { num: 20, url: 'http://j.mp/2brI1zc' },
    { num: 21, url: 'http://j.mp/2b8VcBO' },
    { num: 22, url: 'http://j.mp/2bFRxNP' },
    { num: 23, url: 'http://j.mp/2brItxm' },
    { num: 24, url: 'http://j.mp/2brHKw5' },
    { num: 25, url: 'http://j.mp/2brImlf' },
    { num: 26, url: 'http://j.mp/2bFRHF2' },
    { num: 27, url: 'http://j.mp/2bFRXno' },
    { num: 28, url: 'http://j.mp/2brI3ai' },
    { num: 29, url: 'http://j.mp/2bFRyBF' },
    { num: 30, url: 'http://j.mp/2bFREcc' },
  ];

  const surahAudioLinks = [
    { num: 1,   name: "Al-Fatihah",     duration: "00:01:02" },
    { num: 2,   name: "Al-Baqarah",     duration: "02:12:56" },
    { num: 3,   name: "Aal-e-Imran",    duration: "01:18:30" },
    { num: 4,   name: "An-Nisa",        duration: "01:19:57" },
    { num: 5,   name: "Al-Maidah",      duration: "00:59:43" },
    { num: 6,   name: "Al-Anaam",       duration: "01:06:27" },
    { num: 7,   name: "Al-Araf",        duration: "01:12:59" },
    { num: 8,   name: "Al-Anfaal",      duration: "00:26:54" },
    { num: 9,   name: "At-Taubah",      duration: "00:54:51" },
    { num: 10,  name: "Yunus",          duration: "00:39:52" },
    { num: 11,  name: "Hood",           duration: "00:39:20" },
    { num: 12,  name: "Yusuf",          duration: "00:35:13" },
    { num: 13,  name: "Ar-Rad",         duration: "00:16:34" },
    { num: 14,  name: "Ibraheem",       duration: "00:17:02" },
    { num: 15,  name: "Al-Hijr",        duration: "00:14:58" },
    { num: 16,  name: "An-Nahl",        duration: "00:39:17" },
    { num: 17,  name: "Al-Isra",        duration: "00:32:32" },
    { num: 18,  name: "Al-Kahf",        duration: "00:30:42" },
    { num: 19,  name: "Maryam",         duration: "00:19:55" },
    { num: 20,  name: "Taahaa",         duration: "00:26:21" },
    { num: 21,  name: "Al-Anbiyah",     duration: "00:25:46" },
    { num: 22,  name: "Al-Hajj",        duration: "00:26:32" },
    { num: 23,  name: "Al-Muminoon",    duration: "00:21:58" },
    { num: 24,  name: "An-Noor",        duration: "00:27:50" },
    { num: 25,  name: "Al-Furqan",      duration: "00:18:01" },
    { num: 26,  name: "Ash-Shuara",     duration: "00:28:41" },
    { num: 27,  name: "An-Naml",        duration: "00:23:27" },
    { num: 28,  name: "Al-Qasas",       duration: "00:28:08" },
    { num: 29,  name: "Al-Ankaboot",    duration: "00:19:47" },
    { num: 30,  name: "Ar-Room",        duration: "00:16:29" },
    { num: 31,  name: "Luqman",         duration: "00:11:37" },
    { num: 32,  name: "As-Sajdah",      duration: "00:08:54" },
    { num: 33,  name: "Al-Ahzaab",      duration: "00:28:43" },
    { num: 34,  name: "Saba",           duration: "00:18:21" },
    { num: 35,  name: "Faatir",         duration: "00:15:59" },
    { num: 36,  name: "Yaseen",         duration: "00:16:18" },
    { num: 37,  name: "As-Saffaat",     duration: "00:20:20" },
    { num: 38,  name: "Saad",           duration: "00:15:54" },
    { num: 39,  name: "Az-Zumar",       duration: "00:24:04" },
    { num: 40,  name: "Al-momin",       duration: "00:24:19" },
    { num: 41,  name: "Fussilat",       duration: "00:17:51" },
    { num: 42,  name: "Ash-Shura",      duration: "00:17:42" },
    { num: 43,  name: "Az-Zukhruf",     duration: "00:19:08" },
    { num: 44,  name: "Ad-Dukhan",      duration: "00:08:19" },
    { num: 45,  name: "Al-Jaasiyah",    duration: "00:10:28" },
    { num: 46,  name: "Al-Ahqaaf",      duration: "00:12:57" },
    { num: 47,  name: "Muhammad",       duration: "00:10:57" },
    { num: 48,  name: "Al-Fath",        duration: "00:11:22" },
    { num: 49,  name: "Al-Hujurat",     duration: "00:07:48" },
    { num: 50,  name: "Qaaf",           duration: "00:07:26" },
    { num: 51,  name: "Az-Zariyaat",    duration: "00:07:59" },
    { num: 52,  name: "At-Toor",        duration: "00:06:56" },
    { num: 53,  name: "An-Najm",        duration: "00:06:55" },
    { num: 54,  name: "Al-Qamar",       duration: "00:07:17" },
    { num: 55,  name: "Ar-Rahman",      duration: "00:10:43" },
    { num: 56,  name: "Al-Waqiah",      duration: "00:10:01" },
    { num: 57,  name: "Al-Hadeed",      duration: "00:11:37" },
    { num: 58,  name: "Al-Mujadalah",   duration: "00:10:36" },
    { num: 59,  name: "Al-Hashr",       duration: "00:10:35" },
    { num: 60,  name: "Al-Mumtahinah",  duration: "00:08:07" },
    { num: 61,  name: "As-Saf",         duration: "00:05:18" },
    { num: 62,  name: "Al-Jumuah",      duration: "00:04:07" },
    { num: 63,  name: "Al-Munafiqoon",  duration: "00:06:24" },
    { num: 64,  name: "At-Taghabun",    duration: "00:04:28" },
    { num: 65,  name: "At-Talaaq",      duration: "00:05:46" },
    { num: 66,  name: "At-Tahreem",     duration: "00:05:59" },
    { num: 67,  name: "Al-Mulk",        duration: "00:07:13" },
    { num: 68,  name: "Al-Qalam",       duration: "00:07:32" },
    { num: 69,  name: "Al-Haqqah",      duration: "00:06:15" },
    { num: 70,  name: "Al-Maaarij",     duration: "00:05:35" },
    { num: 71,  name: "Nuh",            duration: "00:05:24" },
    { num: 72,  name: "Al-Jinn",        duration: "00:06:23" },
    { num: 73,  name: "Al-Muzzammil",   duration: "00:04:51" },
    { num: 74,  name: "Al-Muddassir",   duration: "00:06:05" },
    { num: 75,  name: "Al-Qiyamah",     duration: "00:04:03" },
    { num: 76,  name: "Ad-Dahr",        duration: "00:06:16" },
    { num: 77,  name: "Al-Mursalaat",   duration: "00:05:14" },
    { num: 78,  name: "An-Naba",        duration: "00:04:38" },
    { num: 79,  name: "An-Naziaat",     duration: "00:04:27" },
    { num: 80,  name: "Abas",           duration: "00:03:35" },
    { num: 81,  name: "At-Takweer",     duration: "00:02:32" },
    { num: 82,  name: "Al-Infitaar",    duration: "00:02:10" },
    { num: 83,  name: "Al-Mutaffifeen", duration: "00:04:24" },
    { num: 84,  name: "Al-Inshiqaq",    duration: "00:02:38" },
    { num: 85,  name: "Al-Burooj",      duration: "00:02:55" },
    { num: 86,  name: "At-Taariq",      duration: "00:01:46" },
    { num: 87,  name: "Al-Ala",         duration: "00:01:52" },
    { num: 88,  name: "Al-Ghaashiyah",  duration: "00:02:20" },
    { num: 89,  name: "Al-Fajr",        duration: "00:03:20" },
    { num: 90,  name: "Al-Balad",       duration: "00:02:05" },
    { num: 91,  name: "Ash-Shams",      duration: "00:01:40" },
    { num: 92,  name: "Al-Layl",        duration: "00:02:02" },
    { num: 93,  name: "Ad-Duha",        duration: "00:01:16" },
    { num: 94,  name: "Alam Nashrah",   duration: "00:00:52" },
    { num: 95,  name: "At-Teen",        duration: "00:01:06" },
    { num: 96,  name: "Al-Alaq",        duration: "00:01:50" },
    { num: 97,  name: "Al-Qadr",        duration: "00:00:59" },
    { num: 98,  name: "Al-Bayyinah",    duration: "00:02:17" },
    { num: 99,  name: "Az-Zilzaal",     duration: "00:01:07" },
    { num: 100, name: "Al-Aadiyaat",    duration: "00:01:11" },
    { num: 101, name: "Al-Qaariah",     duration: "00:01:11" },
    { num: 102, name: "At-Takasur",     duration: "00:01:04" },
    { num: 103, name: "Al-Asr",         duration: "00:00:39" },
    { num: 104, name: "Al-Humazah",     duration: "00:01:04" },
    { num: 105, name: "Al-Feel",        duration: "00:00:49" },
    { num: 106, name: "Quraysh",        duration: "00:00:45" },
    { num: 107, name: "Al-Maoon",       duration: "00:00:54" },
    { num: 108, name: "Al-Kawsar",      duration: "00:00:35" },
    { num: 109, name: "Al-Kafiroon",    duration: "00:00:57" },
    { num: 110, name: "An-Nasr",        duration: "00:00:44" },
    { num: 111, name: "Al-Lahab",       duration: "00:00:48" },
    { num: 112, name: "Al-Ikhlas",      duration: "00:00:33" },
    { num: 113, name: "Al-Falaq",       duration: "00:00:43" },
    { num: 114, name: "An-Naas",        duration: "00:00:50" },
  ];

  const filteredSurahs = surahAudioLinks.filter(surah =>
    surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    surah.num.toString().includes(searchTerm)
  );

  const handleLearnQuranClick = () => {
    window.open('https://qurancentral.com/learn-quran', '_blank', 'noopener,noreferrer');
  };

  const handleUnderstandQuranClick = () => {
    window.open('https://www.dawateislami.net/quran/quran-audio', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="body-wrapper">
      {/* Hidden audio element */}
      {/* Main Quran recitation audio */}
      <audio
        ref={audioRef}
        onEnded={handleAudioEnded}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={(e) => console.error('[NoorQuran] Audio error:', e.target.error, e.target.src)}
      />
      {/* Urdu translation audio — plays ayah by ayah */}
      <audio
        ref={transAudioRef}
        onEnded={handleTransAudioEnded}
        onPause={() => setTransPlaying(false)}
        onPlay={() => setTransPlaying(true)}
      />

      {/* ── TRANSLATION MODAL ── */}
      {modal && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.80)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
            padding: '20px', overflowY: 'auto',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#0a1a28',
              border: '1px solid #735e3c',
              borderRadius: '16px',
              width: '100%', maxWidth: '760px',
              maxHeight: '90vh', overflowY: 'auto',
              padding: '24px',
              color: '#f3cd8b',
            }}
          >
            {/* Modal header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '20px', fontWeight: '600' }}>
                  سورة {modal.num} — Surah {modal.name}
                </div>
                <div style={{ fontSize: '13px', color: '#a0886a', marginTop: '4px' }}>
                  عربی تلاوت + اردو ترجمہ — آیت بآیت
                </div>
              </div>
              <button onClick={closeModal} style={{
                background: 'transparent', border: '1px solid #735e3c',
                color: '#f3cd8b', borderRadius: '8px',
                padding: '6px 14px', cursor: 'pointer', fontSize: '14px', flexShrink: 0,
              }}>
                ✕ بند کریں
              </button>
            </div>

            {/* Audio controls bar */}
            {ayahs.length > 0 && (
              <div style={{
                background: 'rgba(244,205,99,0.08)',
                border: '1px solid rgba(115,94,60,0.5)',
                borderRadius: '12px',
                padding: '14px 18px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                flexWrap: 'wrap',
              }}>
                {/* Play/Pause button */}
                <button
                  onClick={toggleTransPlay}
                  style={{
                    background: transPlaying ? '#1e3d10' : '#1a3347',
                    border: `1px solid ${transPlaying ? '#7ec850' : '#e4b45a'}`,
                    color: transPlaying ? '#b8f07a' : '#f9d48b',
                    borderRadius: '8px',
                    padding: '8px 18px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex', alignItems: 'center', gap: '7px',
                  }}
                >
                  <i className={`fas fa-${transPlaying ? 'pause' : 'play'}`}></i>
                  {transPlaying ? 'توقف' : 'سنیں'}
                </button>

                {/* Now playing indicator */}
                <div style={{ flex: 1, fontSize: '13px', color: '#a0886a' }}>
                  {transPlaying ? (
                    <span>
                      <i className="fas fa-volume-up" style={{ marginRight: '6px', color: '#f9d48b' }}></i>
                      آیت {ayahs[transAyahIndex]?.number} —{' '}
                      <span style={{ color: playingArabic ? '#fff' : '#f9d48b' }}>
                        {playingArabic ? '🕌 عربی تلاوت' : '🌙 اردو ترجمہ'}
                      </span>
                    </span>
                  ) : (
                    <span>سنیں بٹن دبائیں — ہر آیت پہلے عربی، پھر اردو ترجمہ چلے گا</span>
                  )}
                </div>

                {/* Ayah progress */}
                <div style={{ fontSize: '12px', color: '#735e3c' }}>
                  {transAyahIndex + 1} / {ayahs.length}
                </div>
              </div>
            )}

            {/* Loading */}
            {loadingTrans && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#a0886a', fontSize: '16px' }}>
                <i className="fas fa-spinner fa-spin" style={{ marginRight: '8px' }}></i>
                آیات لوڈ ہو رہی ہیں...
              </div>
            )}

            {/* Error */}
            {transError && (
              <div style={{ textAlign: 'center', padding: '24px', color: '#e07070' }}>
                {transError}
              </div>
            )}

            {/* Ayahs list */}
            {ayahs.map((ayah, idx) => {
              const isActive = transAyahIndex === idx && transPlaying;
              return (
                <div
                  key={ayah.number}
                  onClick={() => playAyahAt(idx, true)}
                  style={{
                    borderBottom: '1px solid rgba(115,94,60,0.25)',
                    padding: '16px 12px',
                    borderRadius: '10px',
                    background: isActive ? 'rgba(244,205,99,0.08)' : 'transparent',
                    border: isActive ? '1px solid rgba(244,205,99,0.2)' : '1px solid transparent',
                    marginBottom: '4px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {/* Ayah number badge + playing indicator */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    {isActive && (
                      <span style={{ fontSize: '12px', color: playingArabic ? '#fff' : '#f9d48b' }}>
                        <i className="fas fa-volume-up"></i>{' '}
                        {playingArabic ? 'عربی' : 'اردو'}
                      </span>
                    )}
                    <div style={{
                      background: isActive ? 'rgba(244,205,99,0.3)' : 'rgba(244,205,99,0.1)',
                      border: '1px solid #735e3c',
                      borderRadius: '20px',
                      padding: '2px 12px',
                      fontSize: '12px',
                      color: '#f9d48b',
                    }}>
                      {ayah.number}
                    </div>
                  </div>

                  {/* Arabic text */}
                  <div style={{
                    fontSize: '24px',
                    lineHeight: '2.1',
                    textAlign: 'right',
                    direction: 'rtl',
                    fontFamily: '"Scheherazade New", serif',
                    color: isActive && !playingArabic ? '#aaa' : '#ffffff',
                    marginBottom: '10px',
                    transition: 'color 0.3s',
                  }}>
                    {ayah.arabic}
                  </div>

                  {/* Urdu translation */}
                  <div style={{
                    fontSize: '16px',
                    lineHeight: '2',
                    textAlign: 'right',
                    direction: 'rtl',
                    fontFamily: '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", serif',
                    color: isActive && !playingArabic ? '#f9d48b' : '#b8965a',
                    transition: 'color 0.3s',
                  }}>
                    {ayah.urdu}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>

      <div className="glass-panel">
        {/* Welcome Badge */}
        <div className="welcome-badge">
          <i className="fas fa-hand-sparkles"></i> Assalamu Alaikum · Welcome
        </div>

        {/* Header Title */}
        <div className="header-title">
          <i className="fas fa-moon"></i>
          <h1>القرآن • 30 JUZ ( SIPARA )</h1>
          <i className="fas fa-star"></i>
        </div>

        {/* Subhead */}
        <div className="subhead">
          <i className="fas fa-headphones-alt"></i> just touch & listen · no download <i className="fas fa-mouse-pointer"></i>
        </div>

        {/* NEW: Children's Learning Section */}
        <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
          <div className="section-label" style={{ marginBottom: '1rem' }}>
            <i className="fas fa-child"></i> For Children & Beginners
            <span className="feature-badge">Learn Quran from Basics</span>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, rgba(244,205,99,0.12) 0%, rgba(115,94,60,0.08) 100%)',
            borderRadius: '20px',
            padding: '28px 24px',
            border: '1px solid rgba(244,205,99,0.25)',
            backdropFilter: 'blur(8px)',
            textAlign: 'center',
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '12px',
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}>
              <span>📖</span>
              <span>🌟</span>
              <span>🎓</span>
              <span>🤲</span>
            </div>
            <h3 style={{
              color: '#f9d48b',
              fontSize: '22px',
              marginBottom: '12px',
              fontWeight: '600',
            }}>
              Start Your Quran Learning Journey
            </h3>
            <p style={{
              color: '#b8965a',
              fontSize: '15px',
              marginBottom: '24px',
              maxWidth: '500px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.6',
            }}>
              Perfect for children and new learners. Learn Noorani Qaida, Tajweed rules, 
              Arabic alphabet, and basic Quran reading with interactive lessons.
            </p>
            <button
              onClick={handleLearnQuranClick}
              onMouseEnter={() => setHoveredBtn('learn-quran')}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                background: hoveredBtn === 'learn-quran' 
                  ? 'linear-gradient(135deg, #2a5f3a 0%, #1e4a2a 100%)' 
                  : 'linear-gradient(135deg, #1e5a3a 0%, #144520 100%)',
                border: 'none',
                color: '#f9d48b',
                borderRadius: '50px',
                padding: '14px 32px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: hoveredBtn === 'learn-quran' ? 'translateY(-3px) scale(1.02)' : 'translateY(0)',
                boxShadow: hoveredBtn === 'learn-quran' 
                  ? '0 10px 25px rgba(0,0,0,0.3)' 
                  : '0 5px 15px rgba(0,0,0,0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <i className="fas fa-graduation-cap" style={{ fontSize: '20px' }}></i>
              Learn Quran from Basic
              <i className="fas fa-arrow-right" style={{ fontSize: '14px' }}></i>
            </button>
            <div style={{
              marginTop: '20px',
              fontSize: '12px',
              color: '#735e3c',
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              flexWrap: 'wrap',
            }}>
              <span>✅ Noorani Qaida</span>
              <span>✅ Tajweed Rules</span>
              <span>✅ Arabic Alphabet</span>
              <span>✅ Interactive Lessons</span>
            </div>
          </div>
        </div>

        {/* Juz Grid Section */}
        <div className="section-label">
          <i className="fas fa-list"></i> Quick Access by Juz (Sipara)
        </div>
        <div className="juz-grid">
          {juzLinks.map((item, index) => (
            <div className="juz-card" key={item.num} style={{ '--i': index + 1 }}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <div className="juz-icon"><i className="fas fa-book-open"></i></div>
                <span className="juz-label">Sipara' {item.num}</span>
                <span className="link-hint"><i className="fas fa-play-circle"></i> listen</span>
              </a>
            </div>
          ))}
        </div>

        {/* Surah Audio Section */}
        <div style={{ marginTop: '3rem', marginBottom: '1rem' }}>
          <div className="section-label">
            <i className="fas fa-headphones"></i> Quran Audio by Surah
            <span className="feature-badge">with Urdu Translation</span>
          </div>

          {/* Search */}
          <div className="flex-row">
            <div className="search-container">
              <i className="fas fa-search search-icon"></i>
              <input
                type="text"
                className="search-input"
                placeholder="Search surah by name or number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="stats-row">
            <span><i className="fas fa-list"></i> {filteredSurahs.length} surahs available</span>
            <span><i className="fas fa-clock"></i> Total listening ~30h</span>
            {playingNum && (
              <span style={{ color: '#f9d48b' }}>
                <i className={`fas fa-${isPlaying ? 'volume-up' : 'pause'}`}></i>{' '}
                {isPlaying ? 'Playing' : 'Paused'}: Surah {surahAudioLinks[playingNum - 1]?.name}
              </span>
            )}
          </div>

          {/* Surah Table */}
          <div className="table-container">
            <table className="surah-table">
              <thead className="table-header">
                <tr>
                  <th>Surah</th>
                  <th>Name</th>
                  <th>Duration</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSurahs.map((surah) => {
                  const isThisPlaying = playingNum === surah.num && isPlaying;
                  const isThisActive = playingNum === surah.num;
                  return (
                    <tr
                      key={surah.num}
                      className="surah-row"
                      onMouseEnter={() => setHoveredRow(surah.num)}
                      onMouseLeave={() => setHoveredRow(null)}
                      style={{
                        background: isThisActive
                          ? 'rgba(255,215,140,0.15)'
                          : hoveredRow === surah.num
                          ? 'rgba(255,215,140,0.07)'
                          : 'transparent',
                        transition: 'all 0.2s',
                      }}
                    >
                      <td className="surah-number">{surah.num}</td>
                      <td>
                        <div>Surah {surah.name}</div>
                        {isThisActive && (
                          <small style={{ color: '#f9d48b', fontSize: '11px' }}>
                            {isThisPlaying ? '▶ Now Playing' : '⏸ Paused'}
                          </small>
                        )}
                      </td>
                      <td>{surah.duration}</td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="audio-actions">

                          {/* LISTEN button */}
                          <button
                            onClick={() => handleListen(surah.num)}
                            className="audio-btn"
                            title={isThisPlaying ? 'Pause' : 'Play recitation'}
                            onMouseEnter={() => setHoveredBtn(`listen-${surah.num}`)}
                            onMouseLeave={() => setHoveredBtn(null)}
                            style={{
                              background: isThisActive ? '#2a4a1a' : hoveredBtn === `listen-${surah.num}` ? '#1c3147' : '#0d2133',
                              borderWidth: '1px',
                              borderStyle: 'solid',
                              borderColor: isThisActive ? '#7ec850' : hoveredBtn === `listen-${surah.num}` ? '#e4b45a' : '#735e3c',
                              color: isThisActive ? '#b8f07a' : '#f3cd8b',
                              transform: hoveredBtn === `listen-${surah.num}` ? 'translateY(-2px)' : 'translateY(0)',
                              cursor: 'pointer',
                              borderRadius: '6px',
                              padding: '6px 12px',
                              fontSize: '13px',
                              transition: 'all 0.2s',
                            }}
                          >
                            <i className={`fas fa-${isThisPlaying ? 'pause' : 'play-circle'}`}></i>{' '}
                            {isThisPlaying ? 'Pause' : 'Listen'}
                          </button>

                          {/* TRANSLATION button → opens modal */}
                          <button
                            onClick={() => openTranslation(surah)}
                            className="audio-btn translation-btn"
                            title="Read Urdu translation"
                            onMouseEnter={() => setHoveredBtn(`trans-${surah.num}`)}
                            onMouseLeave={() => setHoveredBtn(null)}
                            style={{
                              background: hoveredBtn === `trans-${surah.num}` ? '#1c3147' : '#1a2c3b',
                              borderWidth: '1px',
                              borderStyle: 'solid',
                              borderColor: hoveredBtn === `trans-${surah.num}` ? '#e4b45a' : '#735e3c',
                              color: '#f3cd8b',
                              transform: hoveredBtn === `trans-${surah.num}` ? 'translateY(-2px)' : 'translateY(0)',
                              cursor: 'pointer',
                              borderRadius: '6px',
                              padding: '6px 12px',
                              fontSize: '13px',
                              transition: 'all 0.2s',
                            }}
                          >
                            <i className="fas fa-language"></i> ترجمہ
                          </button>

                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* NEW: Understand Full Quran Section - Bottom */}
        <div style={{ marginTop: '3rem', marginBottom: '2rem' }}>
          <div className="section-label" style={{ marginBottom: '1rem' }}>
            <i className="fas fa-book-quran"></i> Deep Understanding
            <span className="feature-badge">Complete Quran Resources</span>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, rgba(115,94,60,0.15) 0%, rgba(244,205,99,0.08) 100%)',
            borderRadius: '20px',
            padding: '28px 24px',
            border: '1px solid rgba(244,205,99,0.3)',
            backdropFilter: 'blur(8px)',
            textAlign: 'center',
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '12px',
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}>
              <span>📚</span>
              <span>🎧</span>
              <span>💡</span>
              <span>🤲</span>
            </div>
            <h3 style={{
              color: '#f9d48b',
              fontSize: '22px',
              marginBottom: '12px',
              fontWeight: '600',
            }}>
              Understand the Full Quran
            </h3>
            <p style={{
              color: '#b8965a',
              fontSize: '15px',
              marginBottom: '24px',
              maxWidth: '550px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.6',
            }}>
              Access complete Quran audio with translations, Tafsir, and comprehensive resources 
              to deepen your understanding of Allah's message.
            </p>
            <button
            // onClick={navigateUser}
              onClick={() => {navigateUser(), handleUnderstandQuranClick()}}
              onMouseEnter={() => setHoveredBtn('understand-quran')}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                background: hoveredBtn === 'understand-quran' 
                  ? 'linear-gradient(135deg, #4a3a1a 0%, #3a2a10 100%)' 
                  : 'linear-gradient(135deg, #3a2a10 0%, #2a1a08 100%)',
                border: '1px solid #f9d48b',
                color: '#f9d48b',
                borderRadius: '50px',
                padding: '14px 32px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: hoveredBtn === 'understand-quran' ? 'translateY(-3px) scale(1.02)' : 'translateY(0)',
                boxShadow: hoveredBtn === 'understand-quran' 
                  ? '0 10px 25px rgba(0,0,0,0.3)' 
                  : '0 5px 15px rgba(0,0,0,0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <i className="fas fa-book" style={{ fontSize: '20px' }}></i>
              Understand Full Quran
              <i className="fas fa-arrow-right" style={{ fontSize: '14px' }}></i>
            </button>
            <div style={{
              marginTop: '20px',
              fontSize: '12px',
              color: '#735e3c',
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              flexWrap: 'wrap',
            }}>
              <span>📖 Complete Audio Quran</span>
              <span>📝 Tafsir & Translations</span>
              <span>🎙 Multiple Reciters</span>
              <span>📱 Free Resources</span>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="share-save">
          <div className="save-text">
            <i className="fas fa-share-alt"></i>
            <span>🔗 Please save and share as many as possible, may it benefit to all Muslims.</span>
          </div>
          <div className="share-icons">
            <a href="https://wa.me/?text=JUST touch the links for revision of Al-Qur'an 30 juzu (Sipara).. No need to download, just click the links and listen to the Qur'an." target="_blank" rel="noopener noreferrer" title="Share on WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=https://simpleislam.netlify.app" target="_blank" rel="noopener noreferrer" title="Share on Facebook">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://twitter.com/intent/tweet?text=Beautiful%20Quran%20audio%20by%20Juz%20and%20Surah" target="_blank" rel="noopener noreferrer" title="Share on Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }} title="Copy link">
              <i className="fas fa-link"></i>
            </a>
          </div>
        </div>

        {/* Dua */}
        <div className="dua">
          بسم الله • revision of Al-Qur'an 30 Siparas • just click & listen
        </div>

        {/* Footer */}
        <div className="external-hint">
          <span>Made with <span className="love">❤︎</span> by Amaan Pathan <i className="fas fa-moon"></i></span>
        </div>
      </div>

      <div className="footer-ayah">
        <span>✨</span> وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا <span>✨</span>
      </div>
    </div>
  );
};

export default NoorQuranApp;