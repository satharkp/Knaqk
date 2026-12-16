import StudioPage from '../components/StudioPage';

export default function Marketing() {
  return (
    <StudioPage
      title="Marketing"
      intro="We find out where your audience spends time and plan campaigns that give people a reason to come back."
      sections={[
        ['Strategy', 'We start with a business goal, like more enquiries or repeat orders. Then we choose the channels, topics and timing that fit your customers.'],
        ['Measurement', 'We track what happens after someone clicks. Our reports show which campaigns bring in leads or sales and where to adjust spending.'],
      ]}
      focus="How we work"
      points={[
        'Plan campaigns around a specific audience.',
        'Connect social content, search and email.',
        'Review the return on each channel and refine the plan.',
      ]}
      next={['Advertising', '/advertising']}
    />
  );
}
