import StudioPage from '../components/StudioPage';

export default function WebDevelopment() {
  return (
    <StudioPage
      title="Web Development"
      intro="We build fast, responsive websites and online stores that make it easy to browse, book or buy."
      sections={[
        ['Design', 'We map the steps people take from their first visit to checkout or enquiry. Then we test the layouts on small screens and large ones.'],
        ['Development', 'We use React, Next.js and Tailwind CSS to build reusable components so your site can grow without a redesign every time you add a page.'],
      ]}
      focus="From build to launch"
      points={[
        'Write clean code and structure pages for search engines.',
        'Test load times, forms and unusual user journeys.',
        'Support the site after launch and improve it as needs change.',
      ]}
      next={['Branding', '/branding']}
    />
  );
}
