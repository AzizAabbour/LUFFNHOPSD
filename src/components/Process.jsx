import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownIcon } from '@radix-ui/react-icons';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    title: ' Strategic Planning',
    desc: "We start by understanding your video's topic, audience, and goal. This helps us create a powerful visual concept that grabs attention instantly.",
    img: `${import.meta.env.BASE_URL}prosses/Artboard 1.png`
  },
  {
    title: 'Initial Sketching & Draft Design',
    desc: "Next, we craft rough ideas, layouts, and compositions to test what works best balancing emotion, clarity, and click-worthiness.",
    img: `${import.meta.env.BASE_URL}prosses/Artboard 2.png`
  },
  {
    title: 'Final Polished Thumbnail Creation',
    desc: "Once approved, we refine everything: lighting, color grading, typography, and details to deliver a high-performing, ready-to-upload thumbnail.",
    img: `${import.meta.env.BASE_URL}prosses/Artboard 3.png`
  }
];

export default function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="process-section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-header process-header">
          <div className="process-badge">
            <ArrowDownIcon width={16} height={16} /> Process
          </div>
          <h2 className="section-heading process-title">
            Our Thumbnail Design process in<br />
            3 Simple Steps
          </h2>
          <div className="glow-line mx-auto mt-6" />
          <p className="section-subtitle process-subtitle">
            From idea to impact, every thumbnail crafted with purpose,<br />
            precision, and performance in mind.
          </p>
        </div>

        <div className="process-grid">
          {processSteps.map((step, idx) => (
            <div key={idx} className="process-card">
              <div className="process-text">
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.desc}</p>
              </div>
              <div className="process-image-wrapper">
                <img src={step.img} alt={step.title.replace('\n', ' ')} className="process-image" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
