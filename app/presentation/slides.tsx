import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowDown, ArrowUpRight, CalendarCheck, ClipboardCheck, Clock3, FileCheck2, FileText,
  HeartHandshake, LockKeyhole, MapPinned, Medal, MessageCircle, QrCode,
  School, Search, ShieldCheck, UserRound, Users, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SlideId } from "./deck";
import { Reveal, VolunteerCount } from "./reveal";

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

type Point = [LucideIcon, string, string];

function Feature({ title, photo, alt, points, reverse = false }: {
  title: string;
  photo: string;
  alt: string;
  points: Point[];
  reverse?: boolean;
}) {
  return (
    <div className="slide-frame feature">
      <h1>{title}</h1>
      <div className={`spread ${reverse ? "reverse" : ""}`}>
        <Photo name={photo} alt={alt} />
        <ul className="points">
          {points.map(([Icon, label, detail]) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              <div><h2>{label}</h2><p>{detail}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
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
            <p><VolunteerCount /> active volunteers</p>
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

function Participation() {
  return (
    <div className="slide-frame participation">
      <h1>Who are we reaching?</h1>
      <p>Imagine one volunteer attending three events.</p>
      <div className="comparison">
        <div>
          <div className="event-icons"><CalendarCheck /><CalendarCheck /><CalendarCheck /></div>
          <strong>3 events</strong>
        </div>
        <div className="connector" />
        <div><UserRound /><strong>1 volunteer</strong></div>
      </div>
      <Reveal at={1} as="p" className="takeaway">Where could YDF offer more opportunities or support?</Reveal>
    </div>
  );
}

function Capstone() {
  return (
    <div className="slide-frame capstone">
      <h1>How the project began</h1>
      <PartnerMarks />
      <h2>Our final-year capstone at GCIT</h2>
      <p>Working with YDF and Y-VIA gave us the chance to learn from the people who would use VMIS.</p>
      <Reveal at={1} as="p" className="takeaway">“What is this person trying to get done today?”</Reveal>
    </div>
  );
}

function Thanks() {
  return (
    <div className="slide-frame thanks">
      <h1>With thanks</h1>
      <dl>
        <div><dt>YDF and Y-VIA</dt><dd>Ms. Roma Pradhan and Sir Pema Wangdi</dd></div>
        <div><dt>Testing and feedback</dt><dd>Y-VIA coordinators and members</dd></div>
        <div><dt>Capstone supervisor</dt><dd>Ms. Pema Yangden</dd></div>
        <div><dt>GCIT development team</dt><dd>Purna Bahadur Rana, Leki Wangmo Rai, Khenden Zangmo, Wangchen Thinley and Pelden Wangchuk</dd></div>
      </dl>
    </div>
  );
}

export const slideContent = {
  launch: <Cover />,
  "first-activity": <Story />,
  "y-via": <Reach />,
  "vmis-roles": <Roles />,
  volunteers: (
    <Feature title="Finding an activity" photo="volunteers-in-session" alt="Y-VIA members planning together"
      points={[
        [Search, "Find a way to help", "See what’s happening and who can join."],
        [MapPinned, "Make a plan", "Check the time and place, then sign up."],
        [CalendarCheck, "Keep track", "See what’s coming up and where you’ve volunteered."],
      ]} />
  ),
  "event-record": (
    <div className="slide-frame record">
      <h1>A record of your service</h1>
      <ul className="milestones">
        <li><MessageCircle /><h2>Feedback</h2><p>Tell organisers what worked and what could improve.</p></li>
        <li><Clock3 /><h2>Service hours</h2><p>See confirmed hours and those still under review.</p></li>
        <li><Medal /><h2>Recognition</h2><p>Track your next badge and keep your certificates.</p></li>
      </ul>
      <Reveal at={1} className="takeaway">Your portfolio brings your activities, skills and achievements together.</Reveal>
    </div>
  ),
  coordinators: (
    <div className="slide-frame operations">
      <h1>Organising an activity</h1>
      <p>Cluster coordinators</p>
      <ol className="milestones">
        <li><ClipboardCheck /><h2>Before</h2><p>Plan the activity, get approval if needed and see who signs up.</p></li>
        <li><QrCode /><h2>On the day</h2><p>Check people in with a QR code or take attendance manually.</p></li>
        <li><FileText /><h2>Afterwards</h2><Reveal at={1} as="p">Use attendance and feedback to report what happened and what comes next.</Reveal></li>
      </ol>
    </div>
  ),
  dzongkhag: (
    <Feature title="Supporting local coordinators" photo="youth-participation" reverse
      alt="Young people collaborating on an outdoor activity"
      points={[
        [Users, "Dzongkhag coordinators", "See activities across schools and institutions in their area."],
        [FileCheck2, "Review reports", "See which reports have come in and which are missing."],
        [HeartHandshake, "Follow up", "Check in with cluster coordinators who may need support."],
      ]} />
  ),
  "programme-planning": <Participation />,
  privacy: (
    <Feature title="Who can see each record?" photo="hands" alt="Young participants at a Y-VIA event"
      points={[
        [UserRound, "Volunteers", "See their own service records."],
        [LockKeyhole, "Coordinators", "See records for the groups or areas they support."],
        [ShieldCheck, "Guardian consent", "Designated reviewers check permission when it’s required."],
      ]} />
  ),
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
