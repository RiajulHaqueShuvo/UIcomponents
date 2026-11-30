import type { ComponentMeta } from '../../../registry/types';

export const meta: ComponentMeta = {
  name: 'Music Player Card',
  slug: 'music-player-card',
  description:
    'A music player with a spinning vinyl cover, equaliser bars, seek bar, like button and a small playlist. Plays real audio when you pass src.',
  isNew: true,
  usage: `<MusicPlayerCard
  tracks={[
    { title: 'Song name', artist: 'Artist', duration: 201, src: '/audio/song.mp3', cover: '/covers/song.jpg' },
    { title: 'Second song', artist: 'Artist', duration: 176, src: '/audio/two.mp3', colors: ['#22d3ee', '#1e3a8a'] },
  ]}
/>`,
  controls: [
    { prop: 'accent', label: 'Accent', type: 'color', default: '#f472b6' },
    { prop: 'autoPlay', label: 'Playing at start', type: 'boolean', default: false },
  ],
  props: [
    { name: 'tracks', type: 'Track[]', default: '3 demo tracks', description: 'title, artist, duration (s); optional src (audio), cover (image) or colors.' },
    { name: 'accent', type: 'string', default: "'#f472b6'", description: 'Like, progress and focus colour.' },
    { name: 'autoPlay', type: 'boolean', default: 'false', description: 'Start playing. Browsers may block sound until the visitor clicks.' },
  ],
};
