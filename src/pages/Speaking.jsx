import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import SpeakingInquiryForm from '../components/SpeakingInquiryForm';
import amandaPortrait from '../assets/img/amanda.webp';
import '../assets/css/Speaking.css';
import Hero from '../components/Hero';
import { usePageSEO } from '../hooks/usePageSEO';

const speakingTopics = [
  {
    title: 'Strong Women Still Need Care',
    description:
      'Preventive care, hormone changes, personal wellbeing, and prioritizing health while caring for others.',
  },
  {
    title: 'The Midlife Health Conversation Nobody Prepared Us For',
    description:
      'Perimenopause, menopause, metabolic and sexual health, and evidence-based care options.',
  },
  {
    title: 'Do It Scared: From Employee to Employer',
    description:
      'Amanda’s founder story, including funding a business, making sacrifices, and finding the courage to become an entrepreneur.',
  },
  {
    title: 'Building Beyond Yourself: From Business Owner to Legacy Builder',
    description:
      'Leadership, creating lasting institutions, and making an impact across generations.',
  },
  {
    title: 'Keep Him Here: Early Detection, More Moments, More Memories',
    description:
      'Men’s health screenings, prevention, chronic disease risks, and barriers to seeking care.',
  },
  {
    title: 'Beyond the Exam Room: The Clinician-to-CEO Journey',
    description:
      'The transition from clinician to healthcare founder, with lessons in leadership and building a patient-centered practice.',
  },
];

export default function Speaking() {
<SEO {...seo} jsonLd={speakerSchema} />

const speakerSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${seo.url}#profile`,
  url: seo.url,
  name: seo.title,
  description: seo.description,
  mainEntity: {
    '@type': 'Person',
    '@id': `${seo.url}#amanda-gaskin`,
    name: 'Amanda Gaskin',
    honorificSuffix: 'MSN, APRN',
    jobTitle: 'Nurse Practitioner and Founder',
    worksFor: {
      '@type': 'Organization',
      name: 'Ultimate Health Direct Primary Care',
      url: 'https://www.ultimatehealthdpc.com/',
    },
  },
};
  return (
    <>
      <SEO {...seo} />

      <main className="speaking-page">
        <Hero
            className="speaking-hero"
            heroImage={amandaPortrait}
            title={
                <>
                <small className="speaking-label">Speaking &amp; Engagements</small>
                Amanda Gaskin, MSN, APRN
                </>
            }
            subtitle="Healthcare Leader · Women’s Health Advocate · Entrepreneur · Speaker"
            cta={
                <a href="#speaking-inquiry" className="btn btn-dark rounded-pill px-4">
                Request Amanda to Speak
                </a>
            }
            >
            <p className="speaking-tagline">
                Where Healthcare, Leadership, and Purpose Meet.
            </p>
            <p className="speaking-intro">
                From women’s health and preventive medicine to entrepreneurship and building
                a lasting legacy, Amanda Gaskin brings clinical expertise, real-world
                experience, and compelling storytelling to audiences ready to learn, grow,
                and take action.
            </p>
        </Hero>

        <section className="speaking-bio speaking-section">
          <div className="container">
            <div className="speaking-reading-width mx-auto text-center">
              <h2 className="mb-3">Meet Amanda</h2>
              <p>
                Amanda Gaskin is a nurse practitioner and the founder of
                Ultimate Health Direct Primary Care in Leesburg, Florida.
                Her speaking connects her experience in nursing and primary
                care with her work in women’s health education, prevention,
                and healthcare entrepreneurship.
              </p>
              <Link to="/meet-us#about-us">
                Read Amanda’s professional bio
              </Link>
            </div>
          </div>
        </section>

        <section className="speaking-topics speaking-section">
          <div className="container">
            <h2 className="text-center mb-4">Signature Speaking Topics</h2>

            <div className="row g-3 g-lg-4">
              {speakingTopics.map(({ title, description }) => (
                <div key={title} className="col-md-6 col-lg-4">
                  <div className="speaking-topic-card h-100">
                    <h3 className="mb-3">{title}</h3>
                    <p className="mb-0">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center mt-4 mb-0">
              Presentations can be tailored to your audience and event goals.
            </p>
          </div>
        </section>

        <section id="speaking-inquiry" className="speaking-inquiry speaking-section">
          <div className="container">
            <div className="speaking-form-card mx-auto">
              <div className="text-center mb-4">
                <h2 className="mb-2">Request Amanda to Speak</h2>
                <p className="mb-0">
                  Tell us about your event and what you’d like Amanda to cover.
                </p>
              </div>

              <SpeakingInquiryForm topics={speakingTopics} submissionsEnabled />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}