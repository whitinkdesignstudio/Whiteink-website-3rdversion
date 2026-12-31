import { Banner } from '../components/Banner';
import { Page } from '../components/Page';
import { ServiceStack } from '../components/ServiceStack';
import { A } from '../lib/links';

export function Services() {
  return (
    <Page view="services">
      <Banner
        t="Marketing and design services *in Ahmedabad*"
        text="Branding, websites, ads, SEO, packaging, shoots and events from one team."
        bannerImage="banner_services.webp"
        images={[
          'c_vioniq2',
          's_felke',
          'c_vaama3',
          'v_genz3',
          'c_kore1',
          'a_aura',
          'w_zydus',
          'v_ananta2',
          'c_unfold',
          'c_setu1',
          's_vioniq',
          'c_pmaura4',
        ]}
      >
        <div className="mt-5 flex flex-wrap gap-3.5">
          <A className="btn" href="/contact">
            Get a quote
          </A>
        </div>
      </Banner>
      <ServiceStack />
    </Page>
  );
}
