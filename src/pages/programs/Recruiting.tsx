import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import PageHeader from "@/components/site/PageHeader";
import PlaybookCTA from "@/components/site/PlaybookCTA";
import { photos } from "@/components/site/photos";

const Recruiting = () => (
  <Layout>
    <SEO
      title="College Golf Recruiting | The Student Athlete Foundation"
      description="Six simple steps to college golf recruiting, and JJ Wood's College Recruiting Playbook."
      path="/programs/recruiting"
    />
    <PageHeader
      eyebrow="College recruiting"
      title="A clear plan for the college golf search."
      intro="JJ Wood recruited players as a college coach at Rice and Ohio State. Varsity families get recruiting guidance as part of the coaching pathway, built around six simple steps."
      image={photos.varsityCoachDiscussion}
    />
    <PlaybookCTA />
  </Layout>
);

export default Recruiting;
