import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowDown, ArrowUpRight, BadgeCheck, CalendarCheck, CalendarPlus, ClipboardList, Clock,
  FileSpreadsheet, FileText, Building2, LockKeyhole, MapPin, Medal, QrCode, ScrollText,
  Smartphone, Sparkles, UserRound, Users, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SlideId } from "./deck";
import { DemoVideo } from "./demo-video";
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
      <span>V</span><span>M</span><span>I</span><span>S</span>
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

function HandsUp({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="slide-frame hands-up">
      <Photo name="hands" alt="Y-VIA members raising their hands" />
      <div>
        <h1>{title}</h1>
        <Reveal at={1} as="p">{children}</Reveal>
      </div>
    </div>
  );
}

function Story() {
  return (
    <div className="slide-frame story">
      <h1>Meet Sonam</h1>
      <ol className="story-prints">
        <Reveal as="li" at={0}>
          <Photo name="saplings" alt="Young volunteers holding saplings" />
          <p>Goes tree planting with a friend</p>
        </Reveal>
        <Reveal as="li" at={1}>
          <Photo name="volunteers-in-session" alt="Y-VIA members sharing a joke during a session" />
          <p>Goes again. And again.</p>
        </Reveal>
        <Reveal as="li" at={2}>
          <Photo name="yvia-leadership" alt="Y-VIA members laughing together outdoors" />
          <p>Shows new volunteers what to do</p>
        </Reveal>
      </ol>
    </div>
  );
}

function File({ children }: { children: ReactNode }) {
  return <span className="file"><FileSpreadsheet aria-hidden="true" />{children}</span>;
}

function WithoutVmis() {
  return (
    <div className="slide-frame problems">
      <h1>Imagine there’s no VMIS</h1>
      <ol>
        <li>
          <div className="stage-icon"><UserRound aria-hidden="true" /></div>
          <h2>Sonam</h2>
          <Reveal at={0} className="evidence">
            <span className="bubble">How many hours?</span>
            <Reveal at={1} as="span" className="bubble reply">Umm... many?</Reveal>
          </Reveal>
        </li>
        <li>
          <div className="stage-icon"><Users aria-hidden="true" /></div>
          <h2>Coordinator</h2>
          <Reveal at={2} className="evidence">
            <File>attendance sheet</File>
            <File>final.xlsx</File>
            <Reveal at={3} as="span" className="punchline"><File>final final.xlsx</File></Reveal>
          </Reveal>
        </li>
        <li>
          <div className="stage-icon"><Building2 aria-hidden="true" /></div>
          <h2>YDF</h2>
          <Reveal at={4} className="evidence pile">
            <File>school 1.xlsx</File>
            <File>school 2.xlsx</File>
            <File>school 3.xlsx</File>
            <File>and more...</File>
          </Reveal>
        </li>
      </ol>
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

const people: Stage[] = [
  [UserRound, "Volunteer", "Can’t show the work"],
  [Users, "Coordinator", "Stuck with the paperwork"],
  [Building2, "YDF", "Can’t see the full picture"],
];

function MeetVmis() {
  return (
    <div className="slide-frame meet">
      <h1 className="sr-only">Meet VMIS</h1>
      <div className="merge">
        <ul className="people">
          {people.map(([Icon, person, problem]) => (
            <li key={person}>
              <div className="stage-icon"><Icon aria-hidden="true" /></div>
              <h2>{person}</h2>
              <p>{problem}</p>
            </li>
          ))}
        </ul>
        <Reveal at={1} className="arrival">
          <Wordmark />
          <p>Volunteer Management Information System</p>
        </Reveal>
      </div>
      <Reveal at={2} as="p" className="takeaway">One place where volunteers, coordinators and YDF all work together</Reveal>
    </div>
  );
}

type Stage = [LucideIcon, string, string];

function Timeline({ title, who, stages, children }: { title: string; who: string; stages: Stage[]; children?: ReactNode }) {
  return (
    <div className="slide-frame timeline">
      <h1>{title}</h1>
      <p className="subtitle">{who}</p>
      <ol>
        {stages.map(([Icon, label, description], index) => (
          <li key={label}>
            <div className="stage-icon"><Icon aria-hidden="true" /></div>
            <h2>{label}</h2>
            <Reveal as="p" at={index}>{description}</Reveal>
          </li>
        ))}
      </ol>
      {children}
    </div>
  );
}

const portfolio: [LucideIcon, string][] = [
  [Clock, "Hours"],
  [CalendarCheck, "Activities"],
  [Sparkles, "Skills"],
  [Medal, "Badges"],
  [ScrollText, "Certificates"],
];

const badges = ["1-active", "2-committed", "3-dedicated", "4-outstanding", "5-elite"];

function Portfolio() {
  return (
    <div className="slide-frame portfolio">
      <h1>Every hour adds up</h1>
      <div className="hour-track" role="img" aria-label="Volunteer hours growing, with badges earned along the way">
        <div />
        {badges.map((badge) => <Image key={badge} src={`/badges/yvia-level-${badge}.webp`} width={512} height={512} sizes="20vw" loading="eager" alt="" />)}
      </div>
      <Reveal at={1} className="portfolio-card">
        <h2>Sonam’s digital portfolio</h2>
        <ul>
          {portfolio.map(([Icon, label]) => <li key={label}><Icon aria-hidden="true" />{label}</li>)}
        </ul>
      </Reveal>
      <Reveal at={2} as="p" className="takeaway">No more “Umm... many?”</Reveal>
    </div>
  );
}

const dzongkhags = Array.from({ length: 20 }, (_, index) => index);
const quietDzongkhag = 13;

function WholeCountry() {
  return (
    <div className="slide-frame country">
      <h1>Serve with heart</h1>
      <p className="subtitle">YDF</p>
      <div className="dzongkhags">
        <ul role="img" aria-label="All 20 dzongkhags in one place">
          {dzongkhags.map((number) => (
            <li key={number} className={number === quietDzongkhag ? "quiet" : undefined} style={{ animationDelay: `${200 + number * 35}ms` }}><MapPin aria-hidden="true" /></li>
          ))}
        </ul>
        <Reveal at={2} as="span" className="bubble reply">How can we help?</Reveal>
      </div>
      <p className="facts"><span>Who signed up</span><span>Who came</span><span>Where</span></p>
      <Reveal at={3} as="p" className="takeaway"><LockKeyhole aria-hidden="true" />People only see the records they’re allowed to see</Reveal>
    </div>
  );
}

function Vimo() {
  return (
    <div className="slide-frame vimo">
      <h1>Just ask Vimo</h1>
      <p className="subtitle">Our AI assistant inside VMIS</p>
      <div className="chat">
        <span className="bubble">How many hours do I have?</span>
        <Reveal at={1} className="answer">
          <div className="stage-icon"><Sparkles aria-hidden="true" /></div>
          <span className="bubble reply">Sonam, you have 12 verified hours.</span>
        </Reveal>
      </div>
      <p className="example">Example conversation</p>
    </div>
  );
}

function Thanks() {
  return (
    <div className="slide-frame thanks">
      <h1>Thank you</h1>
      <ul>
        <Reveal as="li" at={0}><h2>Bhutan Youth Development Fund</h2><p>Ms. Roma Pradhan and Sir Pema Wangdi</p></Reveal>
        <Reveal as="li" at={1}><h2>GCIT</h2><p>Gyalpozhing College of Information Technology</p></Reveal>
        <Reveal as="li" at={2}><h2>Our supervisor</h2><p>Ms. Pema Yangden</p></Reveal>
        <Reveal as="li" at={3}><h2>Everyone who tested VMIS</h2><p>Coordinators and Y-VIA members</p></Reveal>
        <Reveal as="li" at={4}><h2>My teammates</h2><p>Leki Wangmo Rai, Khenden Zangmo, Wangchen Thinley and Pelden Wangchuk</p></Reveal>
      </ul>
    </div>
  );
}

function Together() {
  return (
    <div className="slide-frame together">
      <div className="together-photos">
        <Photo name="yvia-leadership" alt="Y-VIA members laughing together outdoors" />
        <Reveal at={1}><Photo name="saplings" alt="Young volunteers holding saplings" /></Reveal>
        <Reveal at={2}><Photo name="volunteer-speaking" alt="A Y-VIA volunteer addressing a group" /></Reveal>
        <Reveal at={3}><Photo name="tree-planting" alt="Two volunteers tending saplings together" /></Reveal>
      </div>
      <div>
        <h1>Say it together!</h1>
        <div className="pledge">
          <Reveal at={1} as="p">Be the change!</Reveal>
          <Reveal at={2} as="p">Lead with purpose!</Reveal>
          <Reveal at={3} as="p">Serve with heart!</Reveal>
        </div>
      </div>
    </div>
  );
}

export const slideContent = {
  launch: <Cover />,
  "hands-up": <HandsUp title="Have you ever volunteered?">Exactly how many hours?</HandsUp>,
  sonam: <Story />,
  "without-vmis": <WithoutVmis />,
  "y-via": <Reach />,
  "meet-vmis": <MeetVmis />,
  slogan: (
    <div className="slide-frame slogan">
      <h1><span>Be the change.</span> <span>Lead with purpose.</span> <span>Serve with heart.</span></h1>
    </div>
  ),
  volunteers: (
    <Timeline title="Be the change" who="Volunteers" stages={[
      [Smartphone, "Find and join", "See what’s coming up and tap Participate."],
      [QrCode, "Check in, check out", "Scan the coordinator’s QR code when you arrive and when you leave."],
      [BadgeCheck, "Get your hours", "Your coordinator confirms, and the hours go to your profile."],
    ]} />
  ),
  portfolio: <Portfolio />,
  coordinators: (
    <Timeline title="Lead with purpose" who="Coordinators" stages={[
      [CalendarPlus, "Before", "Create the event, choose who can join and see who’s signed up."],
      [QrCode, "On the day", "Show the QR code. Volunteers check themselves in."],
      [FileText, "Afterwards", "Attendance is ready for the report. No more “final final”!"],
    ]}>
      <Reveal at={3} as="p" className="takeaway"><ClipboardList aria-hidden="true" />Dzongkhag coordinators can see who might need a hand</Reveal>
    </Timeline>
  ),
  ydf: <WholeCountry />,
  vimo: <Vimo />,
  thanks: <Thanks />,
  "next-year": <HandsUp title="One year from now...">Every hand stays up.</HandsUp>,
  together: <Together />,
  video: <DemoVideo />,
  "thank-you": (
    <div className="slide-frame farewell">
      <h1>Find your first event</h1>
      <Image src="/presentation/vmis-link.png" width={462} height={462} loading="eager" unoptimized alt="Scan to open VMIS" />
      <Button asChild variant="link"><a href={liveSite} target="_blank" rel="noreferrer">vmis.bhutanyouth.org <ArrowUpRight aria-hidden="true" /></a></Button>
      <PartnerMarks />
    </div>
  ),
} satisfies Record<SlideId, ReactNode>;
