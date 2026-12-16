import StudioPage from '../components/StudioPage';

export default function About() {
  return (
    <StudioPage
      about
      title="KNAQK"
      intro="We’re a creative studio in Kerala. Our designers, developers and strategists work together on brand identities, websites and campaigns."
      sections={[
        ['Our story', 'We kept seeing brands work harder to get noticed while the best part of their story got lost. We started KNAQK to bring that part into focus, from the first sketch of a logo to the last detail on a website.'],
        ['Why the Q?', 'Our name comes from “knack”, a natural ability to do something well. Ours is spotting possibilities when an idea feels stuck. The Q doubles as a light bulb, a little reminder of that moment when things click.'],
      ]}
      focus="What guides us"
      points={[
        'Give every brand a voice people can recognise.',
        'Use technology to make the next step easier for the person on the other side of the screen.',
        'Bring the same care to a tiny app icon as we do to a shopfront.',
      ]}
      next={['Explore services', '/#services']}
    />
  );
}
