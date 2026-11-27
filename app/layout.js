import '@fontsource-variable/manrope';
import '@fontsource-variable/dm-sans';
import './base.css';
import './studio.css';
import './choreography.css';
import './pointer.css';
import './about-scene.css';
import './project-experience.css';
import './portfolio-animations.css';

export const metadata = {
  title: 'Muhammad Fareed | Full Stack Developer',
  description: 'Thoughtful interfaces. Solid engineering. Full stack development by Muhammad Fareed, Karachi, Pakistan.',
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
