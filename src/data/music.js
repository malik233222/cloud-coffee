// Hər əsərin «Audio dinlə» düyməsində çalınan 15 saniyəlik musiqi parçası.
// Fayllar public/audio/ qovluğundadır. Hamısı Wikimedia Commons-dan götürülüb,
// 15 saniyəyə kəsilib, səs səviyyəsi bərabərləşdirilib (ffmpeg loudnorm).
// CC BY-SA yazılarında ifaçının adı və lisenziya mütləq göstərilməlidir. Bu məlumat etiketdə görünür.

const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;

export const music = {
  latte: {
    src: '/audio/kuceler.mp3',
    title: 'Küçələrə su səpmişəm',
    artist: 'Rəşid Behbudov',
    kind: 'milli',
    license: 'Public domain',
    source: commons('Kuchelere Su Sepmishem by Rashid Behbudov.ogg'),
  },
  turk: {
    src: '/audio/arazbari.mp3',
    title: 'Arazbarı',
    artist: 'Cabbar Qaryağdıoğlu',
    kind: 'milli',
    license: 'Public domain',
    source: commons('Arazbari by Jabbar Karyagdi.ogg'),
  },
  amerikano: {
    src: '/audio/susa.mp3',
    title: 'Şuşanın dağları',
    artist: 'Xan Şuşinski',
    kind: 'milli',
    license: 'Public domain',
    source: commons('Xan Shushinski Shushanin Daglari.ogg'),
  },
  flat: {
    src: '/audio/heyrati.mp3',
    title: 'Heyratı muğamı',
    artist: 'Xalq musiqisi',
    kind: 'milli',
    license: 'Public domain',
    source: commons('Heyrati mugam.ogg'),
  },
  'iced-amerikano': {
    src: '/audio/ay-isigi.mp3',
    title: 'Ay işığı sonatası, I hissə',
    artist: 'Bethoven; ifa: Dorian Péquet',
    kind: 'klassik',
    license: 'CC BY-SA 4.0',
    source: commons('Beethoven Sonate n14 1er mvt.wav'),
  },
  kapucino: {
    src: '/audio/clair.mp3',
    title: 'Clair de lune (Ay işığı)',
    artist: 'Debüssi; ifa: Laurens Goedhart',
    kind: 'klassik',
    license: 'Public domain',
    source: commons('Clair de lune (Claude Debussy) Suite bergamasque.ogg'),
  },
  matca: {
    src: '/audio/mozart.mp3',
    title: 'Eine kleine Nachtmusik, I hissə',
    artist: 'Motsart',
    kind: 'klassik',
    license: 'Public domain',
    source: commons('Mozart K525 Serenade in G Major 1 - Allegro.ogg'),
  },
  espresso: {
    src: '/audio/elise.mp3',
    title: 'Für Elise',
    artist: 'Bethoven; ifa: JMC Han',
    kind: 'klassik',
    license: 'CC BY-SA 4.0',
    source: commons('For Elise (Für Elise) Beethoven JMC Han.ogg'),
  },
  raf: {
    src: '/audio/chopin.mp3',
    title: 'Noktürn op. 9 №2',
    artist: 'Şopen; ifa: Peter Johnston',
    kind: 'klassik',
    license: 'CC0',
    source: commons('Chopin Nocturne No. 2 in E Flat Major, Op. 9.ogg'),
  },
};
