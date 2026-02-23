 import React, { useState } from 'react';
import './NoorQuran.css';

const NoorQuranApp = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReciter, setSelectedReciter] = useState('default');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  // Juz links data (30 links)
  const juzLinks = [
    { num: 1, url: 'http://j.mp/2b8SiNO' },
    { num: 2, url: 'http://j.mp/2b8RJmQ' },
    { num: 3, url: 'http://j.mp/2bFSrtF' },
    { num: 4, url: 'http://j.mp/2b8SXi3' },
    { num: 5, url: 'http://j.mp/2b8RZm3' },
    { num: 6, url: 'http://j.mp/28MBohs' },
    { num: 7, url: 'http://j.mp/2bFRIZC' },
    { num: 8, url: 'http://j.mp/2bufF7o' },
    { num: 9, url: 'http://j.mp/2byr1bu' },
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
    { num: 30, url: 'http://j.mp/2bFREcc' }
  ];

  // Surah audio data (114 surahs)
  const surahAudioLinks = [
    { num: 1, name: "Al-Fatihah", duration: "00:01:02" },
    { num: 2, name: "Al-Baqarah", duration: "02:12:56" },
    { num: 3, name: "Aal-e-Imran", duration: "01:18:30" },
    { num: 4, name: "An-Nisa", duration: "01:19:57" },
    { num: 5, name: "Al-Maidah", duration: "00:59:43" },
    { num: 6, name: "Al-Anaam", duration: "01:06:27" },
    { num: 7, name: "Al-Araf", duration: "01:12:59" },
    { num: 8, name: "Al-Anfaal", duration: "00:26:54" },
    { num: 9, name: "At-Taubah", duration: "00:54:51" },
    { num: 10, name: "Yunus", duration: "00:39:52" },
    { num: 11, name: "Hood", duration: "00:39:20" },
    { num: 12, name: "Yusuf", duration: "00:35:13" },
    { num: 13, name: "Ar-Rad", duration: "00:16:34" },
    { num: 14, name: "Ibraheem", duration: "00:17:02" },
    { num: 15, name: "Al-Hijr", duration: "00:14:58" },
    { num: 16, name: "An-Nahl", duration: "00:39:17" },
    { num: 17, name: "Al-Isra", duration: "00:32:32" },
    { num: 18, name: "Al-Kahf", duration: "00:30:42" },
    { num: 19, name: "Maryam", duration: "00:19:55" },
    { num: 20, name: "Taahaa", duration: "00:26:21" },
    { num: 21, name: "Al-Anbiyah", duration: "00:25:46" },
    { num: 22, name: "Al-Hajj", duration: "00:26:32" },
    { num: 23, name: "Al-Muminoon", duration: "00:21:58" },
    { num: 24, name: "An-Noor", duration: "00:27:50" },
    { num: 25, name: "Al-Furqan", duration: "00:18:01" },
    { num: 26, name: "Ash-Shuara", duration: "00:28:41" },
    { num: 27, name: "An-Naml", duration: "00:23:27" },
    { num: 28, name: "Al-Qasas", duration: "00:28:08" },
    { num: 29, name: "Al-Ankaboot", duration: "00:19:47" },
    { num: 30, name: "Ar-Room", duration: "00:16:29" },
    { num: 31, name: "Luqman", duration: "00:11:37" },
    { num: 32, name: "As-Sajdah", duration: "00:08:54" },
    { num: 33, name: "Al-Ahzaab", duration: "00:28:43" },
    { num: 34, name: "Saba", duration: "00:18:21" },
    { num: 35, name: "Faatir", duration: "00:15:59" },
    { num: 36, name: "Yaseen", duration: "00:16:18" },
    { num: 37, name: "As-Saffaat", duration: "00:20:20" },
    { num: 38, name: "Saad", duration: "00:15:54" },
    { num: 39, name: "Az-Zumar", duration: "00:24:04" },
    { num: 40, name: "Al-momin", duration: "00:24:19" },
    { num: 41, name: "Fussilat", duration: "00:17:51" },
    { num: 42, name: "Ash-Shura", duration: "00:17:42" },
    { num: 43, name: "Az-Zukhruf", duration: "00:19:08" },
    { num: 44, name: "Ad-Dukhan", duration: "00:08:19" },
    { num: 45, name: "Al-Jaasiyah", duration: "00:10:28" },
    { num: 46, name: "Al-Ahqaaf", duration: "00:12:57" },
    { num: 47, name: "Muhammad", duration: "00:10:57" },
    { num: 48, name: "Al-Fath", duration: "00:11:22" },
    { num: 49, name: "Al-Hujurat", duration: "00:07:48" },
    { num: 50, name: "Qaaf", duration: "00:07:26" },
    { num: 51, name: "Az-Zariyaat", duration: "00:07:59" },
    { num: 52, name: "At-Toor", duration: "00:06:56" },
    { num: 53, name: "An-Najm", duration: "00:06:55" },
    { num: 54, name: "Al-Qamar", duration: "00:07:17" },
    { num: 55, name: "Ar-Rahman", duration: "00:10:43" },
    { num: 56, name: "Al-Waqiah", duration: "00:10:01" },
    { num: 57, name: "Al-Hadeed", duration: "00:11:37" },
    { num: 58, name: "Al-Mujadalah", duration: "00:10:36" },
    { num: 59, name: "Al-Hashr", duration: "00:10:35" },
    { num: 60, name: "Al-Mumtahinah", duration: "00:08:07" },
    { num: 61, name: "As-Saf", duration: "00:05:18" },
    { num: 62, name: "Al-Jumuah", duration: "00:04:07" },
    { num: 63, name: "Al-Munafiqoon", duration: "00:06:24" },
    { num: 64, name: "At-Taghabun", duration: "00:04:28" },
    { num: 65, name: "At-Talaaq", duration: "00:05:46" },
    { num: 66, name: "At-Tahreem", duration: "00:05:59" },
    { num: 67, name: "Al-Mulk", duration: "00:07:13" },
    { num: 68, name: "Al-Qalam", duration: "00:07:32" },
    { num: 69, name: "Al-Haqqah", duration: "00:06:15" },
    { num: 70, name: "Al-Maaarij", duration: "00:05:35" },
    { num: 71, name: "Nuh", duration: "00:05:24" },
    { num: 72, name: "Al-Jinn", duration: "00:06:23" },
    { num: 73, name: "Al-Muzzammil", duration: "00:04:51" },
    { num: 74, name: "Al-Muddassir", duration: "00:06:05" },
    { num: 75, name: "Al-Qiyamah", duration: "00:04:03" },
    { num: 76, name: "Ad-Dahr", duration: "00:06:16" },
    { num: 77, name: "Al-Mursalaat", duration: "00:05:14" },
    { num: 78, name: "An-Naba", duration: "00:04:38" },
    { num: 79, name: "An-Naziaat", duration: "00:04:27" },
    { num: 80, name: "Abas", duration: "00:03:35" },
    { num: 81, name: "At-Takweer", duration: "00:02:32" },
    { num: 82, name: "Al-Infitaar", duration: "00:02:10" },
    { num: 83, name: "Al-Mutaffifeen", duration: "00:04:24" },
    { num: 84, name: "Al-Inshiqaq", duration: "00:02:38" },
    { num: 85, name: "Al-Burooj", duration: "00:02:55" },
    { num: 86, name: "At-Taariq", duration: "00:01:46" },
    { num: 87, name: "Al-Ala", duration: "00:01:52" },
    { num: 88, name: "Al-Ghaashiyah", duration: "00:02:20" },
    { num: 89, name: "Al-Fajr", duration: "00:03:20" },
    { num: 90, name: "Al-Balad", duration: "00:02:05" },
    { num: 91, name: "Ash-Shams", duration: "00:01:40" },
    { num: 92, name: "Al-Layl", duration: "00:02:02" },
    { num: 93, name: "Ad-Duha", duration: "00:01:16" },
    { num: 94, name: "Alam Nashrah", duration: "00:00:52" },
    { num: 95, name: "At-Teen", duration: "00:01:06" },
    { num: 96, name: "Al-Alaq", duration: "00:01:50" },
    { num: 97, name: "Al-Qadr", duration: "00:00:59" },
    { num: 98, name: "Al-Bayyinah", duration: "00:02:17" },
    { num: 99, name: "Az-Zilzaal", duration: "00:01:07" },
    { num: 100, name: "Al-Aadiyaat", duration: "00:01:11" },
    { num: 101, name: "Al-Qaariah", duration: "00:01:11" },
    { num: 102, name: "At-Takasur", duration: "00:01:04" },
    { num: 103, name: "Al-Asr", duration: "00:00:39" },
    { num: 104, name: "Al-Humazah", duration: "00:01:04" },
    { num: 105, name: "Al-Feel", duration: "00:00:49" },
    { num: 106, name: "Quraysh", duration: "00:00:45" },
    { num: 107, name: "Al-Maoon", duration: "00:00:54" },
    { num: 108, name: "Al-Kawsar", duration: "00:00:35" },
    { num: 109, name: "Al-Kafiroon", duration: "00:00:57" },
    { num: 110, name: "An-Nasr", duration: "00:00:44" },
    { num: 111, name: "Al-Lahab", duration: "00:00:48" },
    { num: 112, name: "Al-Ikhlas", duration: "00:00:33" },
    { num: 113, name: "Al-Falaq", duration: "00:00:43" },
    { num: 114, name: "An-Naas", duration: "00:00:50" },
  ];

  // Filter surahs based on search
  const filteredSurahs = surahAudioLinks.filter(surah =>
    surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    surah.num.toString().includes(searchTerm)
  );

  return (
    <div className="body-wrapper">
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

        {/* Juz Grid Section */}
        <div className="section-label">
          <i className="fas fa-list"></i> Quick Access by Juz (Sipara)
        </div>
        <div className="juz-grid">
          {juzLinks.map((item, index) => (
            <div
              className="juz-card"
              key={item.num}
              style={{ '--i': index + 1 }}
            >
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <div className="juz-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <span className="juz-label">Sipara' {item.num}</span>
                <span className="link-hint">
                  <i className="fas fa-play-circle"></i> listen
                </span>
              </a>
            </div>
          ))}
        </div>

        {/* Surah Audio Section */}
        <div style={{ marginTop: '3rem', marginBottom: '1rem' }}>
          <div className="section-label">
            <i className="fas fa-headphones"></i> Quran Audio by Surah
            <span className="feature-badge">with Translation</span>
          </div>

          {/* Search and Filter Controls */}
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
            <div style={{ flex: 1, minWidth: '80vw' }}>
              
            </div>
          </div>

          {/* Stats */}
          <div className="stats-row">
            <span><i className="fas fa-list"></i> {filteredSurahs.length} surahs available</span>
            <span><i className="fas fa-clock"></i> Total listening ~30h</span>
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
                {filteredSurahs.map((surah) => (
                  <tr
                    key={surah.num}
                    className="surah-row"
                    onMouseEnter={() => setHoveredRow(surah.num)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      background: hoveredRow === surah.num ? 'rgba(255, 215, 140, 0.1)' : 'transparent',
                      transition: 'all 0.2s'
                    }}
                  >
                    <td className="surah-number">{surah.num}</td>
                    <td>
                      <div>Surah {surah.name}</div>
                      <small className="surah-name-small"></small>
                    </td>
                    <td>{surah.duration}</td>
                    <td style={{ textAlign: 'center' }}>
                      <div className="audio-actions">
                        <a
                          href="https://www.dawateislami.net/quran/quran-audio"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="audio-btn"
                          title="Listen to recitation"
                          onMouseEnter={() => setHoveredBtn(`listen-${surah.num}`)}
                          onMouseLeave={() => setHoveredBtn(null)}
                          style={{
                            background: hoveredBtn === `listen-${surah.num}` ? '#1c3147' : '#0d2133',
                            borderColor: hoveredBtn === `listen-${surah.num}` ? '#e4b45a' : '#735e3c',
                            color: hoveredBtn === `listen-${surah.num}` ? '#f9d48b' : '#f3cd8b',
                            transform: hoveredBtn === `listen-${surah.num}` ? 'translateY(-2px)' : 'translateY(0)'
                          }}
                        >
                          <i className="fas fa-play-circle"></i> Listen
                        </a>
                        <a
                          href="https://www.dawateislami.net/quran/quran-audio"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="audio-btn translation-btn"
                          title="Listen with translation"
                          onMouseEnter={() => setHoveredBtn(`trans-${surah.num}`)}
                          onMouseLeave={() => setHoveredBtn(null)}
                          style={{
                            background: hoveredBtn === `trans-${surah.num}` ? '#1c3147' : '#1a2c3b',
                            borderColor: hoveredBtn === `trans-${surah.num}` ? '#e4b45a' : '#735e3c',
                            color: hoveredBtn === `trans-${surah.num}` ? '#f9d48b' : '#f3cd8b',
                            transform: hoveredBtn === `trans-${surah.num}` ? 'translateY(-2px)' : 'translateY(0)'
                          }}
                        >
                          <i className="fas fa-language"></i> Translation
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        
        </div>

        {/* Share Section */}
        <div className="share-save">
          <div className="save-text">
            <i className="fas fa-share-alt"></i>
            
            <span>🔗 Please save and share as many as possible, may it benefit to all Muslims.</span>
          </div>
          <div className="share-icons">
            <a
              href="https://wa.me/?text=JUST touch the links for revision of Al-Qur'an 30 juzu (Sipara).. No need to download, just click the links and listen to the Qur'an."
              target="_blank"
              rel="noopener noreferrer"
              title="Share on WhatsApp"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
            <a
              href="https://www.facebook.com/sharer/sharer.php?u=https://tinywow.com/write/blog-outline"
              target="_blank"
              rel="noopener noreferrer"
              title="Share on Facebook"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://twitter.com/intent/tweet?text=Beautiful%20Quran%20audio%20by%20Juz%20and%20Surah"
              target="_blank"
              rel="noopener noreferrer"
              title="Share on Twitter"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied!');
              }}
              title="Copy link"
            >
              <i className="fas fa-link"></i>
            </a>
          </div>
        </div>

        {/* Dua Section */}
        <div className="dua">
          بسم الله • revision of Al-Qur'an 30 Siparas • just click & listen
        </div>

        {/* Footer Credit */}
        <div className="external-hint">
          <span>
            Made with <span className="love">❤︎</span> by Amaan Pathan <i className="fas fa-moon"></i>
          </span>
        </div>
      </div>

      {/* Footer Ayah */}
      <div className="footer-ayah">
        <span>✨</span> وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا <span>✨</span>
      </div>
    </div>
  );
};

export default NoorQuranApp;