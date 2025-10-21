import React, { useState } from 'react';
import {
  FaLock,
  FaComments,
  FaShieldAlt,
  FaStar,
  FaBalanceScale,
  FaUsers,
  FaPlus,
  FaMinus,
} from 'react-icons/fa';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'Can I find out who commented on me?',
      a: 'No, identities remain confidential to protect privacy. This ensures honest, unbiased feedback without fear of retaliation.',
    },
    {
      q: 'How is my data protected?',
      a: 'We use encryption and strict access controls. All data is stored securely and complies with leading privacy standards.',
    },
    {
      q: 'Can I delete or edit comments?',
      a: 'Users can manage their own comments. Comments made by others remain immutable to maintain integrity and accountability.',
    },
    {
      q: 'What happens if someone posts inappropriate content?',
      a: 'We have automated and human moderation systems that filter out inappropriate, false, or harassing content. We maintain internal accountability records to prevent abuse.',
    },
    {
      q: 'Why is anonymity important?',
      a: 'Anonymity encourages candid, unbiased feedback free from social pressure. It protects users while building a culture of trust and openness.',
    },
  ];

  const features = [
    {
      icon: <FaLock className='text-white text-3xl' />,
      title: 'Complete Privacy',
      text: 'Only you can see what others have said about you. No one else can access your personal feedback hub.',
    },
    {
      icon: <FaComments className='text-white text-3xl' />,
      title: 'Anonymous Engagement',
      text: "Comment on others' reviews while your identity remains confidential, fostering honest dialogue.",
    },
    {
      icon: <FaShieldAlt className='text-white text-3xl' />,
      title: 'Secure Storage',
      text: "All reviews are stored with encrypted identity data that's never displayed publicly or to other users.",
    },
    {
      icon: <FaStar className='text-white text-3xl' />,
      title: 'Honest Feedback',
      text: 'Encourages candid, unbiased feedback free from social pressure or fear of retaliation.',
    },
    {
      icon: <FaBalanceScale className='text-white text-3xl' />,
      title: 'Fair & Transparent',
      text: 'No review gating or selective display. All genuine comments are treated equally.',
    },
    {
      icon: <FaUsers className='text-white text-3xl' />,
      title: 'Accountability Maintained',
      text: 'While identities are hidden, we log who said what to prevent abuse and maintain integrity.',
    },
  ];

  const steps = [
    { n: 1, title: 'Sign Up', text: 'Create your secure account in seconds' },
    {
      n: 2,
      title: 'View Feedback',
      text: 'Access your personal dashboard to see all comments about you',
    },
    {
      n: 3,
      title: 'Engage Anonymously',
      text: "Comment on others' reviews while staying anonymous",
    },
    {
      n: 4,
      title: 'Grow Together',
      text: 'Build trust and receive honest feedback that empowers growth',
    },
  ];

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className='min-h-screen bg-darkBg text-white overflow-hidden'>
      {/* Hero */}
      <section className='relative h-[90vh] flex flex-col justify-center items-center text-center px-6'>
        <div className='absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-70'></div>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_70%)]'></div>

        <h1 className='text-5xl md:text-6xl font-extrabold tracking-tight mb-6 relative z-10'>
          Your Voice, Your Privacy
        </h1>
        <p className='text-gray-300 max-w-2xl mb-10 relative z-10'>
          Experience a new way to share and receive feedback in a secure,
          private environment.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 relative z-10'>
          <button
            onClick={() => scrollToId('signup')}
            className='px-10 py-3 bg-white text-gray-900 rounded-full font-semibold hover:scale-105 transition-transform shadow-glow'
          >
            Get Started
          </button>
          <button
            onClick={() => scrollToId('how-it-works')}
            className='px-10 py-3 bg-glass text-white rounded-full border border-white/20 hover:bg-white/10 transition backdrop-blur-lg'
          >
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section
        id='features'
        className='relative py-28 bg-[#0b0b0f] text-white overflow-hidden'
      >
        {/* Soft background glow */}
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_70%)] pointer-events-none'></div>
        <div className='absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)] blur-3xl rounded-full opacity-30 pointer-events-none'></div>

        <div className='relative z-10 max-w-6xl mx-auto px-6'>
          <h2 className='text-4xl md:text-5xl font-extrabold text-center mb-20 bg-clip-text text-transparent bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500'>
            Core Principles of Privacy
          </h2>

          <div className='grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
            {features.map((f, i) => (
              <div
                key={i}
                className='relative group p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl transition-all duration-500 
                     hover:bg-white/[0.06] hover:border-white/20 hover:scale-[1.03] 
                     shadow-[0_0_20px_rgba(255,255,255,0.04)] hover:shadow-[0_0_35px_rgba(255,255,255,0.08)]'
              >
                {/* Subtle inner highlight */}
                <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_80%)] rounded-2xl opacity-60 pointer-events-none'></div>

                <div className='relative z-10 flex flex-col items-center text-center'>
                  <div className='text-4xl mb-5 bg-gradient-to-r from-gray-200 to-white bg-clip-text text-transparent group-hover:from-white group-hover:to-gray-200 transition-colors'>
                    {f.icon}
                  </div>
                  <h3 className='text-xl font-semibold mb-3 tracking-wide group-hover:text-gray-100 transition-colors'>
                    {f.title}
                  </h3>
                  <p className='text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors'>
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id='how-it-works'
        className='py-28 bg-gradient-to-br from-[#0d0d10] to-[#141620] text-white'
      >
        <div className='max-w-6xl mx-auto px-6 text-center'>
          <h2 className='text-4xl font-bold mb-12'>How It Works</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {steps.map((s) => (
              <div
                key={s.n}
                className='bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-glow'
              >
                <div className='w-14 h-14 bg-white text-gray-900 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4'>
                  {s.n}
                </div>
                <h3 className='text-lg font-semibold mb-2'>{s.title}</h3>
                <p className='text-gray-400 text-sm'>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id='faq' className='py-28 bg-darkBg'>
        <div className='max-w-4xl mx-auto px-6'>
          <h2 className='text-4xl font-bold text-center mb-12'>FAQs</h2>
          <div className='space-y-4'>
            {faqs.map((f, i) => {
              const active = openFaq === i;
              return (
                <div
                  key={i}
                  className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-glow transition-all ${
                    active ? 'scale-[1.02]' : ''
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(active ? null : i)}
                    className='w-full flex justify-between items-center px-6 py-4 font-semibold text-left'
                  >
                    <span>{f.q}</span>
                    <span>{active ? <FaMinus /> : <FaPlus />}</span>
                  </button>
                  {active && (
                    <div className='px-6 pb-4 text-gray-400 text-sm'>{f.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id='signup'
        className='py-28 text-center bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white'
      >
        <h2 className='text-4xl font-bold mb-4'>Join the Future of Feedback</h2>
        <p className='text-gray-400 mb-8 max-w-2xl mx-auto'>
          Experience feedback that empowers growth without compromising privacy.
        </p>
        <button className='bg-white text-gray-900 font-semibold px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-glow'>
          Create Account
        </button>
      </section>
    </main>
  );
}
