import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowDown, ArrowUpRight, CalendarCheck, ClipboardCheck, FileText,
  HeartHandshake, LockKeyhole, MapPinned, Medal, QrCode,
  School, Search, ShieldCheck, UserRound, Users, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SlideId } from "./deck";
import { AnimatedCount, Reveal } from "./reveal";

const liveSite = "https://vmis.bhutanyouth.org/";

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
      <li className="partner-mark partner-ydf"><Image src="/logos/ydf-logo.webp" width={461} height={492} unoptimized alt="Bhutan Youth Development Fund" /></li>
      <li className="partner-mark partner-yvia"><Image src="/logos/y-via-logo.webp" width={400} height={399} unoptimized alt="Young Volunteers In Action" /></li>
      <li className="partner-mark partner-gcit"><Image src="/logos/gcit-logo.webp" width={600} height={424} unoptimized alt="Gyalpozhing College of Information Technology" /></li>
    </ul>
  );
}

function Wordmark() {
  return (
    <span className="wordmark" role="img" aria-label="VMIS">
      <span>V</span><span>M</span><span className="sapling-letter">I</span><span>S</span>
    </span>
  );
}

function Cover() {
  return (
    <div className="slide-frame cover">
      <div className="cover-copy">
        <PartnerMarks />
        <h1><Wordmark /></h1>
        <p>Volunteer Management<br />Information System</p>
        <div className="byline">
          <strong>Purna Bahadur Rana</strong>
          <span>GCIT development team</span>
          <time dateTime="2026-12-23">23 December 2026 · Innovate Bhutan, YDF</time>
        </div>
      </div>
      <div className="cover-photos">
        <Photo name="tree-planting" alt="Two Y-VIA volunteers tending saplings together" preload />
        <Photo name="saplings" alt="The volunteer group holding their saplings" sizes="(max-width: 740px) 55vw, 30vw" />
      </div>
    </div>
  );
}

function Story() {
  return (
    <div className="slide-frame story">
      <h1>It starts with one activity</h1>
      <ol className="story-prints">
        <Reveal as="li" at={0}>
          <Photo name="saplings" alt="Young volunteers holding saplings" />
          <p>Join a friend</p>
        </Reveal>
        <Reveal as="li" at={1}>
          <Photo name="hands" alt="Members raising their hands" />
          <p>Come back</p>
        </Reveal>
        <Reveal as="li" at={2}>
          <Photo name="yvia-leadership" alt="Y-VIA members leading a group activity" />
          <p>Welcome others</p>
        </Reveal>
      </ol>
      <Reveal at={3} as="p" className="takeaway">A year later, how do you see how far you’ve come?</Reveal>
    </div>
  );
}

function Reach() {
  return (
    <div className="slide-frame reach">
      <h1>Y-VIA across Bhutan</h1>
      <div className="map-layout">
        <div className="growth">
          <p className="founding"><strong>30</strong> members in 2003</p>
          <Reveal at={1}>
            <ArrowDown aria-hidden="true" />
            <p><AnimatedCount from={30} to={5000} suffix="+" /> active volunteers</p>
          </Reveal>
        </div>
        <div className="reach-map">
          <Image src="/presentation/bhutan-boundaries.webp" width={1432} height={754}
            alt="Bhutan’s 20 dzongkhags" loading="eager" />
          <Image src="/presentation/bhutan-programme-reach.webp" width={1432} height={754}
            alt="" loading="eager" />
        </div>
      </div>
    </div>
  );
}

const roles = [
  {
    icon: UserRound,
    title: "Volunteers",
    work: "Sign up for activities and track their volunteer hours.",
  },
  {
    icon: School,
    title: "Cluster coordinators",
    work: "Manage activities and attendance at their assigned school or institution.",
  },
  {
    icon: MapPinned,
    title: "Dzongkhag coordinators",
    work: "Review reports and support cluster coordinators in their assigned dzongkhag.",
  },
  {
    icon: ShieldCheck,
    title: "YDF administrators",
    work: "Oversee activities and reports nationwide. Manage accounts, appointments and access.",
  },
];

function Roles() {
  return (
    <div className="slide-frame roles">
      <h1>Who uses VMIS?</h1>
      <ol className="role-scopes">
        {roles.map(({ icon: Icon, title, work }, index) => (
          <li key={title}>
            <div className="scope-ring" aria-hidden="true" />
            <div className="scope-marker"><Icon aria-hidden="true" /></div>
            <div className="scope-copy">
              <h2>{title}</h2>
              <Reveal at={index}><p>{work}</p></Reveal>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

type Stage = [LucideIcon, string, string];

function Timeline({ title, stages }: { title: string; stages: Stage[] }) {
  return (
    <div className="slide-frame timeline">
      <h1>{title}</h1>
      <ol>
        {stages.map(([Icon, label, description], index) => (
          <li key={label}>
            <div className="stage-icon"><Icon aria-hidden="true" /></div>
            <h2>{label}</h2>
            <Reveal as="p" at={index}>{description}</Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ServiceRecord() {
  return (
    <div className="slide-frame record">
      <h1>A record of your service</h1>
      <p>Example of a 50-hour badge</p>
      <div className="service-example">
        <div className="hours">
          <AnimatedCount from={48} to={50} /> verified hours
        </div>
        <div className="hour-track" aria-hidden="true"><div /><Medal /></div>
        <div className="hour-status">
          <p>2 hours under review</p>
          <Reveal at={1} as="p">2 more hours confirmed · Badge earned</Reveal>
        </div>
      </div>
      <Reveal at={2} as="p" className="takeaway">Keep a record of your activities, skills, badges and certificates.</Reveal>
    </div>
  );
}

function District() {
  return (
    <div className="slide-frame district">
      <h1>Supporting local coordinators</h1>
      <div className="district-root"><MapPinned />Dzongkhag coordinator</div>
      <ul className="branches">
        {["School A", "School B", "Institution C"].map((name) => (
          <li key={name}>
            <School /><h2>{name}</h2>
            <p>Cluster coordinator</p>
            <div><Users />Volunteers</div>
          </li>
        ))}
      </ul>
      <div className="district-actions">
        <Reveal at={1}><FileText />Review reports and spot gaps</Reveal>
        <Reveal at={2}><HeartHandshake />Follow up with coordinators</Reveal>
      </div>
    </div>
  );
}

function Participation() {
  return (
    <div className="slide-frame participation">
      <h1>Who are we reaching?</h1>
      <div className="attendance">
        <div><UserRound /><strong>1 volunteer</strong></div>
        <Reveal at={1} className="visits">
          <div className="event-icons"><CalendarCheck /><CalendarCheck /><CalendarCheck /></div>
          <strong>3 events attended</strong>
        </Reveal>
      </div>
      <Reveal at={2} as="p" className="takeaway">Where could YDF offer more opportunities or support?</Reveal>
    </div>
  );
}

const access: Stage[] = [
  [UserRound, "Volunteers", "Their own service records"],
  [Users, "Coordinators", "Records for their assigned groups or areas"],
  [ShieldCheck, "Designated reviewers", "Parent or guardian consent when required"],
];

function Privacy() {
  return (
    <div className="slide-frame privacy">
      <h1>Who can see each record?</h1>
      <ul>
        {access.map(([Icon, role, records], index) => (
          <li key={role}>
            <h2><Icon />{role}</h2>
            <Reveal at={index}><LockKeyhole /><p>{records}</p></Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Capstone() {
  return (
    <div className="slide-frame capstone">
      <h1>How the project began</h1>
      <h2>Our final-year capstone at GCIT</h2>
      <div className="partnership">
        <PartnerMarks />
        <Reveal at={1}><Wordmark /></Reveal>
      </div>
      <Reveal at={1} as="p" className="takeaway">“What is this person trying to get done today?”</Reveal>
    </div>
  );
}

function Thanks() {
  return (
    <div className="slide-frame thanks">
      <h1>With thanks</h1>
      <ul>
        <Reveal as="li" at={0}><h2>YDF and Y-VIA</h2><p>Ms. Roma Pradhan and Sir Pema Wangdi</p></Reveal>
        <Reveal as="li" at={1}><h2>Testing and feedback</h2><p>Y-VIA coordinators and members</p></Reveal>
        <Reveal as="li" at={2}><h2>Capstone supervisor</h2><p>Ms. Pema Yangden</p></Reveal>
        <Reveal as="li" at={3}><h2>GCIT development team</h2><p>Purna Bahadur Rana, Leki Wangmo Rai, Khenden Zangmo, Wangchen Thinley and Pelden Wangchuk</p></Reveal>
      </ul>
    </div>
  );
}

export const slideContent = {
  launch: <Cover />,
  "first-activity": <Story />,
  "y-via": <Reach />,
  "vmis-roles": <Roles />,
  volunteers: (
    <Timeline title="Finding an activity" stages={[
      [Search, "Discover", "Find an activity and check who can join."],
      [ClipboardCheck, "Register", "Check the time and place, then sign up."],
      [HeartHandshake, "Participate", "Join the group and share your feedback afterwards."],
    ]} />
  ),
  "event-record": <ServiceRecord />,
  coordinators: (
    <Timeline title="Organising an activity" stages={[
      [ClipboardCheck, "Before", "Plan the event, get approval if needed and manage sign-ups."],
      [QrCode, "On the day", "Check people in with a QR code or record attendance manually."],
      [FileText, "Afterwards", "Use attendance and feedback to report results and plan follow-up."],
    ]} />
  ),
  dzongkhag: <District />,
  "programme-planning": <Participation />,
  privacy: <Privacy />,
  capstone: <Capstone />,
  thanks: <Thanks />,
  "looking-back": (
    <div className="slide-frame reflection">
      <h1>A year later</h1>
      <div className="spread">
        <div className="reflection-photos">
          <Photo name="tree-planting" alt="Two volunteers tending saplings together" />
          <Reveal at={1}>
            <Photo name="volunteer-speaking" alt="A Y-VIA volunteer addressing a group" />
          </Reveal>
        </div>
        <div className="reflection-copy">
          <div className="reflection-intro">
            <p>From planting trees with a friend to welcoming new volunteers.</p>
            <Reveal at={1}><Wordmark /></Reveal>
          </div>
          <Reveal at={1} className="pledge">
            <span>Be the change.</span><span>Lead with purpose.</span><span>Serve with heart.</span>
          </Reveal>
        </div>
      </div>
    </div>
  ),
  "thank-you": (
    <div className="slide-frame farewell">
      <h1>Thank you</h1>
      <Image src="/presentation/vmis-link.png" width={462} height={462} loading="eager" unoptimized alt="Scan to open VMIS" />
      <Button asChild variant="link"><a href={liveSite} target="_blank" rel="noreferrer">vmis.bhutanyouth.org <ArrowUpRight aria-hidden="true" /></a></Button>
      <PartnerMarks />
    </div>
  ),
} satisfies Record<SlideId, ReactNode>;
