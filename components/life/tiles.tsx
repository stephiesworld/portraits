"use client";
import { Face, Detail, Stat, StatRow } from "@/components/ui";
import { TileDef } from "@/components/tiles/types";
import { commas } from "@/lib/format";
import { useLife } from "./LifeContext";

// Big ticking integer (the live increment is the animation).
const Big = ({ v, unit }: { v: number; unit: string }) => (
  <span>
    <span className="mono tabular-nums">{commas(Math.floor(v))}</span>{" "}
    <span className="text-lg text-[var(--ink-dim)]">{unit}</span>
  </span>
);

// Wide numbers (millions/billions) at a smaller size so all digits fit and blur.
const WideBig = ({ v, unit }: { v: number; unit: string }) => (
  <span className="mono block text-[1.55rem] leading-none tabular-nums sm:text-[1.9rem]">
    {commas(Math.floor(v))}
    <span className="mt-1 block text-sm font-sans text-[var(--ink-dim)]">{unit}</span>
  </span>
);

const HEART = "#ff6b8b";
const BREATH = "#7fd8ff";
const SUN = "#ffd76b";
const GALAXY = "#b79bff";
const MOON = "#cfd8ff";
const SLEEP = "#8f9bd6";
const ORBIT = "#7fffd4";
const BORN = "#ffcf87";

function HeartFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={HEART}
      kicker="Your Heart"
      visual={
        <>
          <div className="pointer-events-none absolute -right-2 -top-2 select-none text-7xl opacity-90">
            <span className="heartbeat inline-block" style={{ color: HEART }}>
              ♥
            </span>
          </div>
          <svg
            viewBox="0 0 400 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-24 w-full -translate-y-1/2 opacity-40"
            fill="none"
          >
            <path
              d="M0 60 H120 l10 -38 l13 74 l11 -58 l10 22 H250 l10 -34 l12 52 l10 -18 H400"
              stroke={HEART}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              style={{ filter: `drop-shadow(0 0 5px ${HEART})` }}
            >
              <animate
                attributeName="stroke-dashoffset"
                values="1;0;0;-1"
                keyTimes="0;0.55;0.62;1"
                dur="3s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
        </>
      }
      hook="It started before you were born and hasn't paused once. About 80 times a minute, your whole life."
    >
      <Big v={stats.heartbeats} unit="beats" />
    </Face>
  );
}
function HeartDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={HEART} kicker="Your Heart" title="Every beat, so far">
      <p>
        Your heart began beating around three weeks after you were conceived and has not rested for
        a single second since. No muscle you will ever train comes close to its stamina.
      </p>
      <StatRow>
        <Stat label="Beats so far" accent={HEART} value={commas(Math.floor(stats.heartbeats))} />
        <Stat label="Per day" value={commas(Math.round(80 * 60 * 24))} />
        <Stat label="Without a break" value={`${Math.floor(stats.years)} yrs`} />
      </StatRow>
      <p>
        In the time it takes to read this sentence, it beat a few more times — you can probably feel
        it if you go looking. Roughly <strong className="text-[var(--ink)]">115,000 times a day</strong>,
        it pushes your entire blood supply around a loop of vessels that, unspooled, would wrap the
        Earth twice.
      </p>
    </Detail>
  );
}

function BreathFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={BREATH}
      kicker="Breaths"
      hook="Around 16 times a minute, mostly without a single thought. You just took another."
    >
      <WideBig v={stats.breaths} unit="breaths" />
    </Face>
  );
}
function BreathDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={BREATH} kicker="Breaths" title="Every breath you've taken">
      <p>
        You breathe about sixteen times a minute without ever deciding to. Each breath draws in
        roughly half a litre of air — and with it, atoms that were once inside dinosaurs, oceans,
        and very likely the lungs of everyone who has ever lived.
      </p>
      <StatRow>
        <Stat label="Breaths so far" accent={BREATH} value={commas(Math.floor(stats.breaths))} />
        <Stat label="Per day" value={commas(Math.round(16 * 60 * 24))} />
        <Stat label="Litres of air" value={`≈ ${commas(Math.floor(stats.breaths * 0.5))}`} />
      </StatRow>
      <p>
        Take a slow one now, on purpose. That&rsquo;s one of the very few your body handed back to
        you to control.
      </p>
    </Detail>
  );
}

function SunDistanceFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={SUN}
      kicker="Distance Around The Sun"
      hook="You have never once sat still. Earth has carried you around the Sun at 107,000 km/h your entire life."
    >
      <WideBig v={stats.kmAroundSun} unit="km" />
    </Face>
  );
}
function SunDistanceDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={SUN} kicker="Distance Around The Sun" title="How far you've traveled sitting still">
      <p>
        Right now you feel motionless. You are not. The Earth is dragging you around the Sun at about
        <strong className="text-[var(--ink)]"> 30 kilometers every second</strong> — and it has never
        stopped, not for one moment of your life.
      </p>
      <StatRow>
        <Stat label="Kilometers so far" accent={SUN} value={commas(Math.floor(stats.kmAroundSun))} />
        <Stat label="Trips around the Sun" value={stats.orbits.toFixed(1)} />
        <Stat label="Speed" value="107,000 km/h" />
      </StatRow>
      <p>
        That&rsquo;s the distance to the Moon and back, over and over — tens of thousands of times.
        You have been on the longest journey imaginable, and you never had to pack.
      </p>
    </Detail>
  );
}

function GalaxyFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={GALAXY}
      kicker="Through The Galaxy"
      hook="And the Sun itself is falling around the Milky Way at 230 km/s, carrying you with it."
    >
      <WideBig v={stats.kmThroughGalaxy} unit="km" />
    </Face>
  );
}
function GalaxyDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={GALAXY} kicker="Through The Galaxy" title="The bigger motion you can't feel">
      <p>
        The Sun is not a fixed point either. It orbits the center of the Milky Way at around{" "}
        <strong className="text-[var(--ink)]">230 kilometers per second</strong>, hauling the entire
        solar system — and you — along with it.
      </p>
      <StatRow>
        <Stat label="Kilometers so far" accent={GALAXY} value={commas(Math.floor(stats.kmThroughGalaxy))} />
        <Stat label="Speed" value="230 km/s" />
        <Stat label="A galactic year" value="~225M yrs" />
      </StatRow>
      <p>
        One full lap of the galaxy takes about 225 million years. The last time the Sun was in this
        spot, dinosaurs hadn&rsquo;t appeared yet. You&rsquo;ve nudged an unimaginable distance along
        that orbit just by being alive.
      </p>
    </Detail>
  );
}

function MoonsFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={MOON}
      kicker="Full Moons"
      hook="You've lived beneath this many full moons — about 12 and a half every year."
    >
      <Big v={stats.fullMoons} unit="full moons" />
    </Face>
  );
}
function MoonsDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={MOON} kicker="Full Moons" title="Moons you've lived under">
      <p>
        The Moon has run its cycle from new to full and back about{" "}
        <strong className="text-[var(--ink)]">{Math.floor(stats.fullMoons)}</strong> times since you
        were born. Every calendar humans have ever built started as a way to count exactly these.
      </p>
      <StatRow>
        <Stat label="Full moons" accent={MOON} value={commas(Math.floor(stats.fullMoons))} />
        <Stat label="Per year" value="12.4" />
        <Stat label="Days per cycle" value="29.5" />
      </StatRow>
      <p>
        You almost certainly only remember a handful of them. Most rose and set over a version of you
        that was asleep, or busy, or simply looking the other way.
      </p>
    </Detail>
  );
}

function SleepFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={SLEEP}
      kicker="Time Asleep"
      hook="Roughly a third of your life has been spent asleep — a whole second life, lived with your eyes closed."
    >
      <span>
        <span className="mono tabular-nums">{stats.sleepYears.toFixed(1)}</span>{" "}
        <span className="text-lg text-[var(--ink-dim)]">years</span>
      </span>
    </Face>
  );
}
function SleepDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={SLEEP} kicker="Time Asleep" title="The years you slept through">
      <p>
        If you sleep a fairly normal eight hours, about a third of your life happens with your eyes
        closed. It doesn&rsquo;t feel like a loss — it&rsquo;s where you heal, sort your memories, and
        dream.
      </p>
      <StatRow>
        <Stat label="Years asleep" accent={SLEEP} value={stats.sleepYears.toFixed(1)} />
        <Stat label="Nights" value={commas(stats.sunrises)} />
        <Stat label="Est. dreams" value={`≈ ${commas(stats.sunrises * 4)}`} />
      </StatRow>
      <p>
        You&rsquo;ve had something like four dreams a night, most forgotten by morning — thousands of
        entire stories your mind wrote and then quietly threw away.
      </p>
    </Detail>
  );
}

function OrbitsFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={ORBIT}
      kicker="Trips Around The Sun"
      hook={`You're ${stats.nextBirthdayDays} day${
        stats.nextBirthdayDays === 1 ? "" : "s"
      } from beginning your next lap.`}
    >
      <span>
        <span className="mono tabular-nums">{Math.floor(stats.orbits)}</span>{" "}
        <span className="text-lg text-[var(--ink-dim)]">complete · on lap {Math.floor(stats.orbits) + 1}</span>
      </span>
    </Face>
  );
}
function OrbitsDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={ORBIT} kicker="Trips Around The Sun" title="Laps of the Sun, completed">
      <p>
        A birthday is really an orbital marker: the Earth has returned to the same point in its path
        around the Sun that it was in when you arrived. You&rsquo;ve completed{" "}
        <strong className="text-[var(--ink)]">{Math.floor(stats.orbits)}</strong> full circuits and
        you&rsquo;re partway through the next.
      </p>
      <StatRow>
        <Stat label="Laps complete" accent={ORBIT} value={Math.floor(stats.orbits)} />
        <Stat label="Days alive" value={commas(stats.sunrises)} />
        <Stat label="Next lap in" value={`${stats.nextBirthdayDays} days`} />
      </StatRow>
      <p>
        Each lap is roughly 940 million kilometers long. You&rsquo;ve ridden every one of them without
        feeling a thing.
      </p>
    </Detail>
  );
}

function BornSinceFace() {
  const { stats } = useLife();
  return (
    <Face
      accent={BORN}
      kicker="Since You Arrived"
      hook="Humans born into the world after you did. You were never going to be alone here."
    >
      <WideBig v={stats.bornSince} unit="joined you" />
    </Face>
  );
}
function BornSinceDetail() {
  const { stats } = useLife();
  return (
    <Detail accent={BORN} kicker="Since You Arrived" title="Everyone who came after you">
      <p>
        Since the day you were born, something like{" "}
        <strong className="text-[var(--ink)]">{commas(Math.floor(stats.bornSince))}</strong> new people
        have arrived on Earth — more than four every second, and still counting as you read this.
      </p>
      <StatRow>
        <Stat label="Born after you" accent={BORN} value={commas(Math.floor(stats.bornSince))} />
        <Stat label="Per second" value="≈ 4.3" />
        <Stat label="Your days here" value={commas(stats.sunrises)} />
      </StatRow>
      <p>
        Every one of them is living their own version of this exact page — their own heartbeat count,
        their own moons, their own quiet, staggering arithmetic.
      </p>
    </Detail>
  );
}

export const LIFE_TILES: TileDef[] = [
  { id: "heart", kicker: "Your Heart", accent: HEART, span: "col-span-2 md:col-span-2 md:row-span-2", Face: HeartFace, Detail: HeartDetail },
  { id: "breath", kicker: "Breaths", accent: BREATH, span: "col-span-1", Face: BreathFace, Detail: BreathDetail },
  { id: "moons", kicker: "Full Moons", accent: MOON, span: "col-span-1", Face: MoonsFace, Detail: MoonsDetail },
  { id: "sun", kicker: "Around the Sun", accent: SUN, span: "col-span-2 md:col-span-2", Face: SunDistanceFace, Detail: SunDistanceDetail },
  { id: "sleep", kicker: "Asleep", accent: SLEEP, span: "col-span-1", Face: SleepFace, Detail: SleepDetail },
  { id: "born", kicker: "Since You Arrived", accent: BORN, span: "col-span-1", Face: BornSinceFace, Detail: BornSinceDetail },
  { id: "galaxy", kicker: "Through the Galaxy", accent: GALAXY, span: "col-span-2 md:col-span-2", Face: GalaxyFace, Detail: GalaxyDetail },
  { id: "orbits", kicker: "Trips Around the Sun", accent: ORBIT, span: "col-span-2 md:col-span-2", Face: OrbitsFace, Detail: OrbitsDetail },
];
