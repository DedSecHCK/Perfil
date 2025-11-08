

import './App.css';

import LogoLoop from './LogoLoop';
import Threads from './Threads';
import ProfileCard from './ProfileCard';
// @ts-expect-error: MagicBento is a JS component
import MagicBento from './components/MagicBento.jsx';
// @ts-expect-error: TextType is a JS component
import TextType from './components/TextType.jsx';
import RotatingText from './components/RotatingText';
import { SiGithub, SiKalilinux, SiParrotsecurity, SiUbuntu, SiArchlinux, SiDiscord } from 'react-icons/si';


const HTBLogo = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="12" fill="#9FEF00" />
    <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fontSize="22" fontWeight="bold" fill="#222">HTB</text>
  </svg>
);

const DedSecLogo = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="12" fill="#000" />
    <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fontSize="18" fontWeight="bold" fill="#fff">DedSec</text>
  </svg>
);

const techLogos = [
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <SiKalilinux />, title: "Kali Linux", href: "https://www.kali.org" },
  { node: <SiParrotsecurity />, title: "Parrot Security", href: "https://www.parrotsec.org" },
  { node: <SiUbuntu />, title: "Ubuntu", href: "https://ubuntu.com" },
  { node: HTBLogo, title: "Hack The Box", href: "https://www.hackthebox.com" },
  { node: <SiArchlinux />, title: "Arch Linux", href: "https://archlinux.org" },
  { node: <SiDiscord />, title: "Discord", href: "https://discord.com" },
  { node: DedSecLogo, title: "DedSec", href: "https://watchdogs.fandom.com/wiki/DedSec" },
];



function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#1d1b1bff' }}>
      <Threads color={[0.5, 0, 0.5]} amplitude={1} distance={0} enableMouseInteraction={true} className="threads-bg" />
      <div className="logo-loop">
        <LogoLoop
          logos={techLogos}
          speed={120}
          direction="left"
          logoHeight={48}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#864a4aff"
          ariaLabel="Technology partners"
        />
      </div>
      {/* ProfileCard en la esquina superior izquierda */}
      <div className="profile-section">
        <ProfileCard
          name="Ariel Guerrero"
          title="Developer FullStack"
          handle="DedSecHCK"
          status="Online"
          contactText="Contact Me"
          avatarUrl="https://github.com/DedSecHCK.png"
          iconUrl="https://github.githubassets.com/images/modules/site/icons/header/github-mark.svg"
          showUserInfo={true}
          showIconPattern={true}
          enableTilt={true}
          enableMobileTilt={false}
          onContactClick={() => console.log('Contact clicked')}
        />
        <div className="rotating-text-container">
          <RotatingText
            texts={['Developer Apps', 'React Native', 'IA Development', 'Hacker Ético', 'DedSec']}
            mainClassName="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-pink-300 to-red-500 text-white text-5xl md:!text-8xl !font-black overflow-hidden rounded-lg border-2 md:border-4 border-white drop-shadow-2xl pulse-border glow-effect"
            staggerFrom="last"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-1 text-3xl md:!text-6xl !font-black drop-shadow-lg"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={2000}
          />
        </div>
      </div>
      <div className="title-section">
        <TextType 
          text={["Bienvenidos a una nueva era de desarrollo web, donde la creatividad y la tecnología se unen para crear experiencias inolvidables."]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
        />
      </div>
      <div className="bento-section">
        <MagicBento 
          textAutoHide={false}
          enableStars={true}
          enableSpotlight={false}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={300}
          particleCount={12}
          glowColor="132, 0, 255"
        />
      </div>
    </div>
  );
}

export default App;
