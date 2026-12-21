import Image from "next/image";
import {
  ArrowDown, ArrowUpRight, CalendarCheck, ChartColumn, ClipboardCheck, Clock3, Compass,
  FileCheck2, FileText, LockKeyhole, MapPinned, Medal, NotebookPen, QrCode, Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SlideId } from "./deck";
import { PhotoSequence, Reveal } from "./reveal";

const liveSite = "https://vmis.bhutanyouth.org/";
const demoVideoId = "woMo1SY7Ikg";

function Photo({ name, alt, className = "", preload = false, sizes = "(max-width: 740px) 100vw, 57vw" }: {
  name: string; alt: string; className?: string; preload?: boolean; sizes?: string;
}) {
  return (
    <figure className={`slide-photo ${className}`}>
      <Image src={`/images/${name}.webp`} alt={alt} fill preload={preload}
        loading={preload ? undefined : "eager"} sizes={sizes} />
    </figure>
  );
}

function PartnerMarks() {
  return (
    <ul className="partner-marks" aria-label="Launch partners">
      <li className="partner-mark partner-ydf"><Image src="/logos/ydf-logo.webp" width={461} height={492} sizes="80px" alt="Bhutan Youth Development Fund" /></li>
      <li className="partner-mark partner-yvia"><Image src="/logos/y-via-logo.webp" width={400} height={399} sizes="84px" alt="Young Volunteers In Action" /></li>
      <li className="partner-mark partner-gcit"><Image src="/logos/gcit-logo.webp" width={600} height={424} sizes="150px" alt="Gyalpozhing College of Information Technology" /></li>
    </ul>
  );
}

function Cover() {
  return (
    <div className="cover slide-frame">
      <div className="cover-copy">
        <h1>VMIS</h1>
        <p className="cover-subtitle">Volunteer Management<br />Information System</p>
        <div className="cover-details">
          <p><strong>Purna Bahadur Rana</strong><br />GCIT development team</p>
          <p><time dateTime="2026-12-23">23 December 2026</time><br />Innovate Bhutan, YDF</p>
        </div>
        <PartnerMarks />
      </div>
      <div className="cover-art">
        <div className="cover-mat" aria-hidden="true" />
        <Photo name="volunteers-in-session" alt="Y-VIA volunteers working together during a session" className="cover-photo" preload />
        <Reveal at={1} className="cover-print">
          <Photo name="saplings" alt="Y-VIA volunteers holding saplings together" />
        </Reveal>
      </div>
    </div>
  );
}

const story = [
  "Joins a tree planting with a friend",
  "Comes back to volunteer",
  "Helps new volunteers get started",
];

function FirstActivity() {
  return (
    <div className="slide-frame story-slide">
      <div className="story-body">
        <h1 className="slide-title">It starts with <span className="serif-accent">one activity</span></h1>
        <ol className="story-timeline" aria-label="A year of volunteering">
          {story.map((entry, index) => (
            <Reveal key={entry} as="li" at={index}><span>{index + 1}</span>{entry}</Reveal>
          ))}
        </ol>
        <Reveal at={2} as="p" className="slide-question">How will they see the work they’ve done?</Reveal>
      </div>
      <PhotoSequence>
        <Photo name="tree-planting" alt="Two young volunteers tending saplings together" className="story-planting" />
        <Photo name="hands" alt="Y-VIA members raising their hands during an activity" />
        <Photo name="yvia-leadership" alt="Y-VIA volunteers gathered at a leadership activity" />
      </PhotoSequence>
    </div>
  );
}

const networkStats = [
  { value: "5,000+", label: "Active volunteers" },
  { value: "67", label: "Schools" },
  { value: "20", label: "Dzongkhags" },
];

function Network() {
  return (
    <div className="slide-frame network-slide">
      <div className="network-head">
        <h1 className="slide-title">Y-VIA across Bhutan</h1>
        <p className="slide-lead">Founded in <strong>2003</strong> with <strong>30 members.</strong></p>
      </div>
      <div className="network-layout">
        <div className="network-map">
          <Image src="/presentation/bhutan-boundaries.webp" width={1432} height={754} loading="eager" sizes="(max-width: 740px) 100vw, 65vw" alt="Bhutan’s 20 dzongkhag boundaries" />
          <Reveal at={3} className="map-color">
            <Image src="/presentation/bhutan-programme-reach.webp" width={1432} height={754} loading="eager" sizes="(max-width: 740px) 100vw, 65vw" alt="Y-VIA’s programme reach spans all 20 dzongkhags" />
          </Reveal>
        </div>
        <div className="network-stats" aria-label="Y-VIA programme reach">
          {networkStats.map(({ value, label }, index) => (
            <Reveal key={label} at={index + 1} className="network-stat">
              <strong>{value}</strong><span>{label}</span>
            </Reveal>
          ))}
        </div>
      </div>
      <p className="slide-source">Figures from the Y-VIA programme flyer</p>
    </div>
  );
}

const eventSteps = [
  { icon: Compass, title: "Find an event", detail: "Check the date, venue and eligibility." },
  { icon: CalendarCheck, title: "Register", detail: "Sign up and track your participation." },
  { icon: ClipboardCheck, title: "Confirm attendance", detail: "The coordinator records who took part." },
  { icon: FileCheck2, title: "Credit service", detail: "Verified hours appear in the volunteer’s record." },
];

function EventRecord() {
  return (
    <div className="slide-frame event-slide">
      <h1 className="slide-title">How an event becomes<br /> a <span className="serif-accent">service record</span></h1>
      <ol className="event-flow">
        {eventSteps.map(({ icon: Icon, title, detail }, index) => (
          <Reveal key={title} as="li" at={index} className="event-step">
            <div className="event-node"><Icon aria-hidden="true" /></div>
            <h2>{title}</h2><p>{detail}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal at={4} className="event-outcome">
        <FileText aria-hidden="true" />
        <div><h2>Programme reporting</h2><p>YDF draws on the same event records.</p></div>
      </Reveal>
    </div>
  );
}

const serviceSteps = [
  { title: "My Participation", detail: "Check what you signed up for and whether your attendance is confirmed." },
  { title: "Service Progress", detail: "See verified hours, hours under review and progress towards your next badge." },
  { title: "Volunteer portfolio", detail: "Bring activities, skills and recognition together. Use issued certificates as a record of your service." },
];

function Volunteers() {
  return (
    <div className="slide-frame volunteer-slide">
      <div className="volunteer-head">
        <h1 className="slide-title">A record of<br /> your service</h1>
        <ol className="feature-list">
          {serviceSteps.map(({ title, detail }, index) => (
            <Reveal key={title} as="li" at={index}><h2>{title}</h2><p>{detail}</p></Reveal>
          ))}
        </ol>
      </div>
      <div className="service-art" aria-hidden="true">
        <div className="service-mat" />
        <Reveal at={0} className="service-sheet participation-sheet">
          <CalendarCheck /><strong>My Participation</strong><div>Registration <span>Attendance</span></div>
        </Reveal>
        <Reveal at={1} className="service-sheet progress-sheet">
          <Clock3 /><strong>Service Progress</strong><div>Verified hours <span>Under review</span></div>
        </Reveal>
        <Reveal at={2} className="service-sheet portfolio-sheet">
          <Medal /><strong>Volunteer portfolio</strong><div>Activities <span>Recognition</span></div>
        </Reveal>
      </div>
    </div>
  );
}

const coordinatorSteps = [
  { time: "Before the event", title: "Prepare and publish", detail: "Send the activity for review and manage registrations.", icon: NotebookPen },
  { time: "On the day", title: "Record attendance", detail: "Use QR check-in or record attendance manually.", icon: QrCode },
  { time: "After the event", title: "Write the report", detail: "Use participation figures from VMIS and add what the team learned.", icon: FileCheck2 },
];

function Coordinators() {
  return (
    <div className="slide-frame coordinator-slide">
      <h1 className="slide-title">Running an event in VMIS</h1>
      <div className="coordinator-story">
        <Photo
          name="youth-participation"
          alt="Y-VIA volunteers working with yarn around an outdoor table"
          className="coordinator-photo"
          sizes="(max-width: 740px) 100vw, 90vw"
        />
        <ol className="coordinator-timeline">
          {coordinatorSteps.map(({ time, title, detail, icon: Icon }, index) => (
            <Reveal key={time} as="li" at={index}>
              <div className="coordinator-icon"><Icon aria-hidden="true" /></div>
              <div><p className="phase-label">{time}</p><h2>{title}</h2><p>{detail}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ProgrammePlanning() {
  return (
    <div className="slide-frame programme-slide">
      <h1 className="slide-title">Planning across schools<br /> and dzongkhags</h1>
      <div className="planning-grid">
        <ol className="planning-questions" aria-label="Questions VMIS helps YDF answer">
          <Reveal at={0} as="li">Which activities are attracting volunteers?</Reveal>
          <Reveal at={1} as="li">Where is participation growing?</Reveal>
          <Reveal at={2} as="li">Where do coordinators need more support?</Reveal>
        </ol>
        <div className="planning-diagram" aria-label="How YDF uses event records">
          <div className="planning-record"><ClipboardCheck aria-hidden="true" /><h2>Event records</h2></div>
          <Reveal at={1} className="planning-arrow"><ArrowDown aria-hidden="true" /></Reveal>
          <div className="planning-outputs">
            <Reveal at={1} className="planning-output"><FileText aria-hidden="true" /><h2>Programme reports</h2></Reveal>
            <Reveal at={2} className="planning-output"><Users aria-hidden="true" /><h2>Where to offer support</h2></Reveal>
          </div>
        </div>
      </div>
      <Reveal at={3} className="privacy-note">
        <LockKeyhole aria-hidden="true" />
        <div><h2>Access follows each role</h2><p>Volunteers see their own records. Coordinators see assigned groups or areas. Authorised reviewers handle guardian consent.</p></div>
      </Reveal>
    </div>
  );
}

const vmisRoles = [
  { scope: "Personal", title: "Volunteers", icon: Medal, description: "Find events, register and track service hours." },
  { scope: "School or organization", title: "Cluster coordinators", icon: CalendarCheck, description: "Create events, manage registrations and record attendance." },
  { scope: "District", title: "Dzongkhag coordinators", icon: MapPinned, description: "Monitor participation across clusters and support local coordinators." },
  { scope: "National", title: "YDF administrators", icon: ChartColumn, description: "Manage access and use participation records for reporting and planning." },
];

function VmisRoles() {
  return (
    <div className="slide-frame roles-slide">
      <h1 className="slide-title">Who does what in <span className="serif-accent">VMIS?</span></h1>
      <ol className="roles-diagram" aria-label="VMIS roles by scope">
        {vmisRoles.map(({ scope, title, icon: Icon, description }, index) => (
          <Reveal key={title} as="li" at={index} className="roles-group">
            <div className="roles-node"><Icon aria-hidden="true" /></div>
            <div className="roles-copy">
              <p className="roles-scope">{scope}</p>
              <h2>{title}</h2>
              <p className="roles-description">{description}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function DemoVideo() {
  return (
    <div className="slide-frame demo-slide">
      <div className="demo-video">
        <div className="demo-video-header">
          <h1 className="slide-title">Demo video</h1>
          <Button asChild variant="outline">
            <a href={`https://www.youtube.com/watch?v=${demoVideoId}`} target="_blank" rel="noreferrer">
              Watch on YouTube <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${demoVideoId}?playsinline=1`}
          title="Demo video on YouTube"
          width={640}
          height={360}
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}

function LookingBack() {
  return (
    <div className="slide-frame reflection-slide">
      <div className="reflection-copy">
        <h1 className="sr-only">Looking back on a year of service</h1>
        <blockquote>
          <Reveal at={0} as="p">“This is where I started.</Reveal>
          <Reveal at={1} as="p">This is the work I did.</Reveal>
          <Reveal at={2} as="p">And this is what I’m ready <span className="serif-accent">to take on next.”</span></Reveal>
        </blockquote>
      </div>
      <div className="reflection-art">
        <Reveal at={1}>
          <Photo name="volunteer-speaking" alt="A Y-VIA volunteer speaking into a microphone" className="reflection-photo" />
        </Reveal>
      </div>
    </div>
  );
}

function ThankYou() {
  return (
    <div className="slide-frame closing-slide">
      <div className="closing-copy">
        <h1 className="serif-accent">Thank you</h1>
        <Reveal at={1} className="acknowledgements">
          <div>
            <h2>GCIT development team</h2>
            <ul className="capstone-team">
              <li>Purna Bahadur Rana</li>
              <li>Leki Wangmo Rai</li>
              <li>Khenden Zangmo</li>
              <li>Wangchen Thinley</li>
              <li>Pelden Wangchuk</li>
            </ul>
          </div>
          <div><h2>Bhutan Youth Development Fund and Y-VIA</h2><p>Ms. Roma Pardhan and Sir Pema Wandgdi</p></div>
          <div><h2>GCIT capstone supervision</h2><p>Ms. Pema Yangden</p></div>
        </Reveal>
        <PartnerMarks />
      </div>
      <Reveal at={2} className="launch-link">
        <Image src="/presentation/vmis-link.png" width={462} height={462} loading="eager" unoptimized alt="Scan to open the live VMIS site" />
        <Button asChild><a href={liveSite} target="_blank" rel="noreferrer">Open VMIS <ArrowUpRight aria-hidden="true" /></a></Button>
        <p>vmis.bhutanyouth.org</p>
      </Reveal>
    </div>
  );
}

export const slideContent = {
  launch: <Cover />,
  "first-activity": <FirstActivity />,
  "y-via": <Network />,
  "event-record": <EventRecord />,
  volunteers: <Volunteers />,
  coordinators: <Coordinators />,
  "programme-planning": <ProgrammePlanning />,
  "vmis-roles": <VmisRoles />,
  demo: <DemoVideo />,
  "looking-back": <LookingBack />,
  "thank-you": <ThankYou />,
} satisfies Record<SlideId, React.ReactNode>;
