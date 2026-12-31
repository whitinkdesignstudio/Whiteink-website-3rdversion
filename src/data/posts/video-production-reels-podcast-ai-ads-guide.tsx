import { DataTable } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'video-production-reels-podcast-ai-ads-guide',
  im: 'blog_video',
  c: 'video',
  grp: 'Shoots and films',
  sv: ['video-production', 'ai-video-ads', 'podcast-shoot'],
  cat: 'Video, podcast and AI ads',
  svc: ['/services/video-production', 'See video production'],
  t: 'Video production in Ahmedabad: reels, podcasts, ad films and AI video ads explained',
  mt: 'Video Production Company in Ahmedabad: Reels, Podcasts, AI Ads',
  md: 'Which video to make first: reel, podcast, ad film or AI video ad. A simple script format, shoot checklist and editing tips from an Ahmedabad studio.',
  alt: 'Jainam Tours founder in a reel about Kashmir',
  s: 'Choose the video by the job. Reels get attention, podcasts build trust, ad films explain an offer and AI video ads show scenes that are hard to shoot. In all four, the first two seconds decide if anyone stays.',
  b: [
    {
      title: 'Which video first?',
      body: (
        <>
          <>
            <DataTable
              head={['Type', 'Best for', 'Plan']}
              rows={[
                ['Reel', 'New people', 'Four to eight a month, one idea each'],
                ['Podcast', 'Doctors, founders, teachers', 'One long talk, cut into many clips'],
                ['Ad film', 'A launch or a season', 'Script, storyboard, one shoot day'],
                ['AI video ad', 'Places, fantasy, quick tests', 'Script first, then shots, then voice'],
                ['Testimonial', 'People who are almost ready to buy', 'Real customer, real words'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'A script that fits on one card',
      body: (
        <>
          <>
            <ol>
              <li>
                <b>Hook:</b> the question or the surprise
              </li>
              <li>
                <b>Point:</b> one idea, said simply
              </li>
              <li>
                <b>Proof:</b> show it
              </li>
              <li>
                <b>Next step:</b> DM, call or visit
              </li>
            </ol>
            <p>Read it aloud. If you run out of breath, the sentence is too long.</p>
          </>
        </>
      ),
    },
    {
      title: 'Recording a podcast that people finish',
      body: (
        <>
          <p>
            Good sound matters more than a third camera. Send questions a day before, sit at an angle, and ask
            for stories, not opinions. Each strong answer becomes a short clip with its own title.
          </p>
        </>
      ),
    },
    {
      title: 'Where AI video helps, and where it does not',
      body: (
        <>
          <p>
            AI is useful for a travel scene, a concept or a fast test of three ideas. Do not use it to invent
            customers, results or a product that looks different from the real one. People feel cheated, and
            platforms may ask you to label it.
          </p>
        </>
      ),
    },
    {
      title: 'Editing checks',
      body: (
        <>
          <ul>
            <li>Text appears when it is spoken, not before</li>
            <li>Words stay inside the safe area of the screen</li>
            <li>Subtitles for people who watch without sound</li>
            <li>Cover readable in the grid</li>
            <li>Versions for reel, YouTube and WhatsApp</li>
          </ul>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'How long should a reel be?',
      body: (
        <>As long as it stays useful. For most brands, twenty to forty seconds is a good place to start.</>
      ),
    },
    {
      title: 'Can you shoot at our clinic, shop or factory?',
      body: <>Yes. Real places usually look more honest than a rented set.</>,
    },
    {
      title: 'What is an AI video ad?',
      body: (
        <>
          An ad where some or all scenes are made with AI tools from a script, then edited with voice, music
          and text.
        </>
      ),
    },
  ],
  src: [],
  min: 2,
};
