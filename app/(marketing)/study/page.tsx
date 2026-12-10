import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Lock,
  NotebookPen,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Eyebrow, InfoNotice, SectionHeading } from '@/components/ui';
import { curricula } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Zimflix Study',
  description:
    'Planned ZIMSEC and Cambridge learning pathways on Zimflix: structured lessons, objectives and revision resources with educator review.',
};

const lessonSteps = [
  {
    icon: ClipboardList,
    title: 'Objective-led lessons',
    body: 'Every lesson begins with what the learner should be able to do, mapped to a qualification and topic sequence.',
  },
  {
    icon: PlayCircle,
    title: 'Video where it helps',
    body: 'Short teaching segments with captions and a transcript where available. No auto-playing lesson behind a locked screen.',
  },
  {
    icon: NotebookPen,
    title: 'Practice and revision',
    body: 'Worked examples and revision prompts attached to the lesson, not a disconnected quiz marketplace.',
  },
  {
    icon: ShieldCheck,
    title: 'Educator review',
    body: 'Lessons are intended to pass subject review before publication. The review workflow is part of the plan, not yet operating.',
  },
];

export default function StudyPage() {
  return (
    <>
      <section className="marketing-hero study-hero">
        <div className="container">
          <Eyebrow>Zimflix Study</Eyebrow>
          <h1>
            Learn for the exam
            <br />
            in front of <em>you.</em>
          </h1>
          <p>
            Study is being designed around Zimbabwean and international qualification pathways, with lessons that state
            their objective and the level they belong to. The framework is ready; reviewed lesson content is not yet
            published.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="gold">Framework ready</Badge>
            <Badge tone="neutral">Lessons in preparation</Badge>
            <Badge tone="outline">No exam-board endorsement</Badge>
          </div>
          <div className="marketing-hero-actions">
            <Link className="btn btn-primary" href="/register">
              Create a learning account <ArrowRight size={15} />
            </Link>
            <Link className="btn btn-secondary" href="/contact">
              Educator enquiry
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Qualification pathways"
            title="Mapped to the qualification, not a generic course shelf."
            description="Study will separate local ZIMSEC pathways from Cambridge international pathways so learners and parents can see exactly what a lesson is aligned to."
          />
          <div className="qualification-grid">
            {curricula.map((curriculum) => (
              <article className="qualification-card" key={curriculum.id}>
                <span className="qualification-body">{curriculum.body}</span>
                <h3>{curriculum.qualification}</h3>
                <p>{curriculum.level}</p>
                <span className="qualification-note">{curriculum.note}</span>
                <span className="qualification-status">
                  <span className="status-dot status-dot-yellow" /> Lessons in preparation
                </span>
              </article>
            ))}
          </div>
          <InfoNotice title="Independent study platform">
            Zimflix Study is not affiliated with, endorsed by or approved by ZIMSEC or Cambridge International. Exam
            names are used to describe intended curriculum alignment only. Always check current official syllabi.
          </InfoNotice>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="split-section">
            <div>
              <Eyebrow>Lesson design</Eyebrow>
              <h2>A lesson should be clear about what it teaches.</h2>
              <p>
                The proposed lesson schema stores a curriculum, qualification, subject, topic, position and explicit
                objectives. That structure is what allows Study to be more than a folder of videos.
              </p>
              <ul className="check-list">
                <li>
                  <CheckCircle2 size={15} /> Curriculum and qualification shown before playback
                </li>
                <li>
                  <CheckCircle2 size={15} /> Lesson objectives and resources on the record
                </li>
                <li>
                  <CheckCircle2 size={15} /> Publication status controlled server-side
                </li>
                <li>
                  <CheckCircle2 size={15} /> No implied accreditation or guaranteed grade improvement
                </li>
              </ul>
            </div>
            <div className="lesson-preview" aria-label="Lesson interface concept">
              <div className="lesson-preview-bar">
                <span className="status-dot status-dot-yellow" />
                Lesson shell · awaiting reviewed content
              </div>
              <div className="lesson-preview-body">
                <span className="lesson-preview-badge">
                  <GraduationCap size={14} /> ZIMSEC O-Level · Mathematics
                </span>
                <h3>Topic placeholder</h3>
                <p>Objectives and teaching media appear here once a lesson is authored and reviewed.</p>
                <div className="lesson-preview-locked">
                  <Lock size={16} />
                  <span>
                    No lesson content is available.
                    <br />
                    Nothing is playable.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How a lesson is built"
            title="Four steps, in order."
            description="The learning experience depends on authoring, review and media production — not just a video player."
          />
          <div className="step-grid">
            {lessonSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article className="step-card" key={step.title}>
                  <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  <Icon size={20} />
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tight section-dark">
        <div className="container">
          <div className="cta-band">
            <div>
              <Eyebrow>For educators</Eyebrow>
              <h2>Teach on Zimflix.</h2>
              <p>
                We are documenting educator interest before opening applications. Share your subject, pathway and
                experience through the contact form; no application is accepted automatically.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link className="btn btn-primary" href="/contact">
                Contact the team <ArrowRight size={15} />
              </Link>
              <Link className="btn btn-secondary" href="/help">
                <BookOpen size={15} /> Study FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
