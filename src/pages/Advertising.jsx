import StudioPage from '../components/StudioPage';

export default function Advertising() {
  return (
    <StudioPage
      title="Advertising"
      intro="We turn one clear idea into ads that fit the places your customers spend their time."
      sections={[
        ['Creative direction', 'We pair a story with a specific action, like booking a visit or trying a product. Then we make the videos, images and copy to tell it.'],
        ['Media planning', 'A short video and a static ad have different jobs. We match the message and format to each platform while keeping the campaign recognisable.'],
      ]}
      focus="Our approach"
      points={[
        'Choose a story that matters to your audience.',
        'Test different headlines, visuals and calls to action.',
        'Move budget towards the ads that bring in results.',
      ]}
      next={['Web development', '/web-development']}
    />
  );
}
