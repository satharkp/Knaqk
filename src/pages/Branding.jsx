import StudioPage from '../components/StudioPage';

export default function Branding() {
  return (
    <StudioPage
      title="Branding"
      intro="We shape how your brand looks and sounds, from the mark on a label to the first line on your homepage."
      sections={[
        ['Brand strategy', 'We look at your audience, your competitors and the choices that make your business distinctive. Together we define what you stand for and how you speak.'],
        ['Visual identity', 'We design a logo, choose typefaces and build a colour palette. Then we try them on the things your customers actually see.'],
      ]}
      focus="What you get"
      points={[
        'A clear position in your market and a recognisable voice.',
        'A visual identity that works in print and on screen.',
        'Guidelines your team can use to keep new work consistent.',
      ]}
      next={['Marketing', '/marketing']}
    />
  );
}
