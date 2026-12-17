import type { Metadata } from "next";
import {
  ArrowRight, BookOpen, BriefcaseBusiness, BusFront, GraduationCap,
  HandCoins, House, Landmark, Bell, Menu, ShieldCheck,
} from "lucide-react";
import { PageEffects } from "@/components/page-effects";
import { appLink, routes } from "@/lib/content";
import "./home-proposal.css";

export const metadata: Metadata = {
  title: "Kagie.app | Plan and manage your student journey",
  description: "Explore South African universities and TVET colleges, find courses, manage applications and discover funding and career guidance with Kagie.",
  openGraph: {
    title: "Kagie.app | Plan and manage your student journey",
    description: "Explore institutions, find courses and keep your applications together.",
    url: "/", siteName: "Kagie", locale: "en_ZA", type: "website",
    images: [{ url: "/images/social-card.png", width: 1729, height: 910, alt: "Kagie student application platform" }],
  },
  twitter: {
    card: "summary_large_image", title: "Kagie.app | Plan and manage your student journey",
    images: ["/images/social-card.png"],
  },
};

const navigation = [
  { label: "Explore services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Help & FAQs", href: "#faq" },
];

const services = [
  { title: "University & TVET applications", description: "Start and manage your applications.", href: routes.signup, icon: GraduationCap, color: "red" },
  { title: "Explore institutions", description: "Discover universities and colleges.", href: routes.institutions, icon: Landmark, color: "blue" },
  { title: "Find courses", description: "Explore courses and entry requirements.", href: routes.courses, icon: BookOpen, color: "blue" },
  { title: "Funding & bursaries", description: "Explore bursary and NSFAS information.", href: routes.funding, icon: HandCoins, color: "red" },
  { title: "Career Hub", description: "Explore career paths and learner resources.", href: routes.career, icon: BriefcaseBusiness, color: "red" },
  { title: "Accommodation", description: "Find student housing information.", href: routes.housing, icon: House, color: "blue" },
  { title: "Student transport", description: "Explore transport information.", href: routes.transport, icon: BusFront, color: "blue" },
  { title: "Track applications", description: "Check your application progress.", href: routes.updates, icon: Bell, color: "red" },
];

const steps = [
  { title: "Create your account", description: "Sign up and complete your profile with your information." },
  { title: "Choose your next step", description: "Explore institutions, courses and the application options available to you." },
  { title: "Manage your journey", description: "Review requirements, manage your applications and check updates in your dashboard." },
];

const questions = [
  { question: "Is it free to create an account?", answer: "Yes. Creating your Kagie account is free. Institution fees and optional assistance services may have separate costs, which you can review before paying." },
  { question: "Does Kagie guarantee admission or funding?", answer: "No. Institutions and funding providers make their own decisions. Kagie is an independent application and student support platform." },
  { question: "Can I apply to more than one institution?", answer: "You can explore multiple institutions and application options using your account. Each institution has its own entry requirements, closing dates and fees." },
  { question: "How can I check my application status?", answer: "Sign in to your dashboard to review your application information and available status updates. An institution may also communicate decisions directly to you." },
  { question: "Where can I get help?", answer: "Contact the Kagie team if you have a question about your account, application or available services." },
];

function Brand() {
  return (
    <a href="/" className="kh-brand" aria-label="Kagie.app home">
      {/* The supplied wordmark includes white margins; the frame crops only those margins. */}
      <img src="/images/logos/app-logo.jpg" width="500" height="500" alt="" />
    </a>
  );
}

export default function HomePage() {
  return (
    <div className="kh-home">
      <a href="#main-content" className="kh-skip">Skip to main content</a>
      <header className="kh-header">
        <div className="kh-wrap kh-header-inner">
          <Brand />
          <nav className="kh-nav" aria-label="Main navigation">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="kh-header-actions">
            <a className="kh-login" href={routes.updates}>Log in</a>
            <a className="kh-button kh-primary kh-header-signup" href={routes.signup}>Sign up</a>
            <details className="kh-mobile-menu">
              <summary aria-label="Navigation menu"><Menu size={21} aria-hidden="true" /></summary>
              <nav aria-label="Mobile navigation">
                {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
                <a href={routes.updates}>Log in</a>
                <a href={routes.signup}>Sign up</a>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="kh-wrap kh-hero" aria-labelledby="kh-hero-title">
          <div className="kh-hero-copy">
            <h1 id="kh-hero-title">Your next chapter <span>starts here.</span></h1>
            <p className="kh-hero-lead">Explore South African universities and TVET colleges, find the right course and keep your applications in one place.</p>
            <div className="kh-hero-actions">
              <a className="kh-button kh-primary" href={routes.signup}>Create account <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="kh-button kh-secondary" href="#services">Explore services</a>
            </div>
            <p className="kh-google-notice"><ShieldCheck size={18} aria-hidden="true" /> <span>If you choose Google Sign-In, Kagie uses basic Google account information (such as your name and email address) only to identify you and sign you in. <a href={appLink("privacy.html")}>Read our Privacy Policy.</a></span></p>
          </div>
          <div className="kh-hero-photo" aria-hidden="true">
            <img src="/images/students.webp" width="900" height="600" alt="" fetchPriority="high" />
          </div>
        </section>

        <section id="services" className="kh-wrap kh-section kh-services" aria-labelledby="kh-services-title">
          <div className="kh-section-heading">
            <h2 id="kh-services-title">What would you like to do?</h2>
            <p>Choose a service to get started.</p>
          </div>
          <div className="kh-service-grid">
            {services.map(({ title, description, href, icon: Icon, color }) => (
              <a key={title} href={href} className="kh-service-card">
                <div className="kh-card-top">
                  <span className={"kh-service-icon kh-icon-" + color}><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></span>
                  <ArrowRight size={17} aria-hidden="true" className="kh-card-arrow" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="kh-wrap kh-section" aria-labelledby="kh-steps-title">
          <div className="kh-section-heading">
            <h2 id="kh-steps-title">From school to your next step</h2>
            <p>Here’s how to use Kagie.</p>
          </div>
          <ol className="kh-steps">
            {steps.map(({ title, description }, index) => (
              <li key={title}><span className="kh-step-number">{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>
            ))}
          </ol>
        </section>

        <section className="kh-wrap kh-section kh-guidance" aria-labelledby="kh-guidance-title">
          <div>
            <h2 id="kh-guidance-title">For learners, applicants and parents.</h2>
            <p>Kagie helps you organise your next steps. Institutions and funding providers set their own requirements and make final decisions. Review any applicable fees before paying.</p>
          </div>
          <a className="kh-button kh-secondary" href={appLink("personal-assistance.html")}>Get application assistance <ArrowRight size={17} aria-hidden="true" /></a>
        </section>

        <section id="faq" className="kh-wrap kh-section kh-faq" aria-labelledby="kh-faq-title">
          <div className="kh-section-heading">
            <h2 id="kh-faq-title">Frequently asked questions</h2>
            <p>Need more help? <a href="mailto:support@kagie.app">Contact Kagie support.</a></p>
          </div>
          <div className="kh-faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true" className="kh-faq-toggle" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="kh-wrap kh-final" aria-labelledby="kh-final-title">
          <div><h2 id="kh-final-title">Ready to take the next step?</h2><p>Create your account or pick up where you left off.</p></div>
          <div className="kh-final-actions">
            <a href={routes.signup} className="kh-button kh-primary">Create free account <ArrowRight size={18} aria-hidden="true" /></a>
            <a href={routes.updates} className="kh-button kh-secondary">Log in</a>
          </div>
        </section>
      </main>

      <footer className="kh-footer">
        <div className="kh-wrap">
          <div className="kh-footer-content">
            <div className="kh-footer-about"><Brand /><p>Helping South African learners and applicants plan their next chapter.</p></div>
            <nav aria-label="Footer services"><h2>Explore</h2><a href={routes.institutions}>Institutions</a><a href={routes.courses}>Courses</a><a href={routes.funding}>Funding</a><a href={routes.career}>Career Hub</a></nav>
            <nav aria-label="Footer support"><h2>Support</h2><a href="#faq">FAQs</a><a href={appLink("personal-assistance.html")}>Application assistance</a><a href="mailto:support@kagie.app">Contact support</a></nav>
            <nav aria-label="Footer legal"><h2>Kagie</h2><a href={appLink("privacy.html")}>Privacy Policy</a><a href={appLink("terms.html")}>Terms of service</a><a href={routes.updates}>My account</a></nav>
          </div>
          <p className="kh-footer-note">Kagie.app is independent and is not affiliated with the institutions listed. Admission and funding are not guaranteed.</p>
          <p className="kh-copyright">© Kagie.app. All rights reserved.</p>
        </div>
      </footer>
      <PageEffects />
    </div>
  );
}
