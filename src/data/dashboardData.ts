export type SeriesKey = 'f1' | 'gtwc' | 'dtm';
export type TabKey = 'calendar' | 'results' | 'drivers';
export type CalendarStatus = 'done' | 'live' | 'next' | 'upcoming';

export type F1Race = {
  round: number;
  race: string;
  circuit: string;
  quali: number | null;
  grid: number | null;
  finish: number | 'DNF';
  delta: number | null;
  points: number;
  note?: string;
};

export type CalendarEntry = {
  round: number;
  gp?: string;
  event?: string;
  circuit?: string;
  type?: string;
  date: string;
  status: CalendarStatus;
};

export type ResultLogItem = {
  round: number;
  event: string;
  result: string;
  note: string;
};

export type DriverCard = {
  name: string;
  role: string;
  points: string;
  pos: string;
};

export type CareerStat = {
  label: string;
  value: number;
};

export type SeriesConfig = {
  label: string;
  tag: string;
  calendar: CalendarEntry[];
};

export const F1_RACES: F1Race[] = [
  { round: 1, race: 'Australian GP', circuit: 'Albert Park', quali: null, grid: null, finish: 6, delta: null, points: 8, note: 'Fastest Lap' },
  { round: 2, race: 'Chinese GP', circuit: 'Shanghai International', quali: 8, grid: -1, finish: 'DNF', delta: null, points: 0, note: 'Retired' },
  { round: 3, race: 'Japanese GP', circuit: 'Suzuka Circuit', quali: 11, grid: 11, finish: 8, delta: 3, points: 4 },
  { round: 4, race: 'Miami GP', circuit: 'Miami International', quali: 2, grid: 2, finish: 5, delta: -3, points: 14 },
  { round: 5, race: 'Canadian GP', circuit: 'Gilles Villeneuve', quali: 6, grid: 6, finish: 3, delta: 3, points: 17 },
  { round: 6, race: 'Monaco GP', circuit: 'Circuit de Monaco', quali: 2, grid: 2, finish: 22, delta: -20, points: 0, note: 'Retired' },
  { round: 7, race: 'Spanish GP', circuit: 'Barcelona-Catalunya', quali: 5, grid: 5, finish: 4, delta: 1, points: 12 },
  { round: 8, race: 'Austrian GP', circuit: 'Red Bull Ring', quali: 5, grid: 5, finish: 2, delta: 3, points: 18 },
  { round: 9, race: 'British GP', circuit: 'Silverstone', quali: 7, grid: 7, finish: 20, delta: -13, points: 3, note: 'Retired' },
  { round: 10, race: 'Belgian GP', circuit: 'Spa-Francorchamps', quali: 2, grid: 2, finish: 3, delta: -1, points: 15 },
  { round: 11, race: 'Hungarian GP', circuit: 'Hungaroring', quali: 6, grid: 4, finish: 2, delta: 2, points: 18 },
];

export const F1_CALENDAR: CalendarEntry[] = [
  { round: 1, gp: 'Australian GP', circuit: 'Albert Park', date: '6–8 Mar', status: 'done' },
  { round: 2, gp: 'Chinese GP', circuit: 'Shanghai Int\'l', date: '13–15 Mar', status: 'done' },
  { round: 3, gp: 'Japanese GP', circuit: 'Suzuka', date: '27–29 Mar', status: 'done' },
  { round: 4, gp: 'Miami GP', circuit: 'Miami Int\'l', date: '1–3 May', status: 'done' },
  { round: 5, gp: 'Canadian GP', circuit: 'Gilles Villeneuve', date: '—', status: 'done' },
  { round: 6, gp: 'Monaco GP', circuit: 'Monaco', date: '—', status: 'done' },
  { round: 7, gp: 'Spanish GP', circuit: 'Barcelona-Catalunya', date: '—', status: 'done' },
  { round: 8, gp: 'Austrian GP', circuit: 'Red Bull Ring', date: '—', status: 'done' },
  { round: 9, gp: 'British GP', circuit: 'Silverstone', date: '—', status: 'done' },
  { round: 10, gp: 'Belgian GP', circuit: 'Spa-Francorchamps', date: '—', status: 'done' },
  { round: 11, gp: 'Hungarian GP', circuit: 'Hungaroring', date: '24–26 Jul', status: 'done' },
  { round: 12, gp: 'Dutch GP', circuit: 'Zandvoort', date: '21–23 Aug', status: 'next' },
  { round: 13, gp: 'Italian GP', circuit: 'Monza', date: '4–6 Sep', status: 'upcoming' },
  { round: 14, gp: 'Spanish GP', circuit: 'Madrid (MADRING)', date: '11–13 Sep', status: 'upcoming' },
  { round: 15, gp: 'Azerbaijan GP', circuit: 'Baku', date: '25–27 Sep', status: 'upcoming' },
  { round: 16, gp: 'Singapore GP', circuit: 'Marina Bay', date: '9–11 Oct', status: 'upcoming' },
  { round: 17, gp: 'United States GP', circuit: 'COTA, Austin', date: '23–25 Oct', status: 'upcoming' },
  { round: 18, gp: 'Mexico City GP', circuit: 'Hermanos Rodríguez', date: '30 Oct–1 Nov', status: 'upcoming' },
  { round: 19, gp: 'Brazilian GP', circuit: 'Interlagos', date: '6–8 Nov', status: 'upcoming' },
  { round: 20, gp: 'Las Vegas GP', circuit: 'Las Vegas Strip', date: '19–21 Nov', status: 'upcoming' },
  { round: 21, gp: 'Qatar GP', circuit: 'Lusail', date: '27–29 Nov', status: 'upcoming' },
  { round: 22, gp: 'Abu Dhabi GP', circuit: 'Yas Marina', date: 'Dec (finale)', status: 'upcoming' },
];

export const F1_DRIVER = { name: 'Max Verstappen', number: 1, team: 'Oracle Red Bull Racing', seat: 'Race Driver' };

export const GTWC_CALENDAR: CalendarEntry[] = [
  { round: 1, event: '6 Hours of Paul Ricard', circuit: 'Circuit Paul Ricard', type: 'Endurance', date: '10–12 Apr', status: 'done' },
  { round: 2, event: 'Brands Hatch', circuit: 'Brands Hatch', type: 'Sprint', date: '2–3 May', status: 'done' },
  { round: 3, event: '3 Hours of Monza', circuit: 'Autodromo Nazionale Monza', type: 'Endurance', date: '29–31 May', status: 'done' },
  { round: 4, event: 'CrowdStrike 24 Hours of Spa', circuit: 'Spa-Francorchamps', type: 'Endurance', date: '24–28 Jun', status: 'done' },
  { round: 5, event: 'Misano', circuit: 'Misano World Circuit', type: 'Sprint', date: '17–19 Jul', status: 'done' },
  { round: 6, event: 'Magny-Cours', circuit: 'Nevers Magny-Cours', type: 'Sprint', date: '31 Jul–2 Aug', status: 'done' },
  { round: 7, event: '3 Hours of Nürburgring', circuit: 'Nürburgring', type: 'Endurance', date: '28–30 Aug', status: 'next' },
  { round: 8, event: 'Zandvoort', circuit: 'Circuit Zandvoort', type: 'Sprint', date: '18–20 Sep', status: 'upcoming' },
  { round: 9, event: 'Barcelona', circuit: 'Barcelona-Catalunya', type: 'Sprint', date: '2–4 Oct', status: 'upcoming' },
  { round: 10, event: '3 Hours of Portimão', circuit: 'Algarve Int\'l', type: 'Endurance', date: '16–18 Oct', status: 'upcoming' },
];

export const GTWC_RESULTS_LOG: ResultLogItem[] = [
  { round: 5, event: 'Misano — Race 1', result: 'Qualifying pole (Gounon)', note: 'Q1 benchmark for the #3 Mercedes-AMG' },
  { round: 5, event: 'Misano — Race 2', result: 'P2', note: 'Juncadella/Gounon runner-up to Team WRT' },
  { round: 6, event: 'Magny-Cours — Race 1', result: 'WIN', note: 'Verstappen Racing\'s maiden GTWC Europe victory — Gounon pole, Juncadella held off Leclerc' },
  { round: 6, event: 'Magny-Cours — Race 2', result: 'P2', note: 'Gounon pole again; Team WRT\'s pit stop moved ahead late' },
];

export const GTWC_DRIVERS: DriverCard[] = [
  { name: 'Jules Gounon', role: 'Endurance Cup + Sprint Cup', points: '32.5 pts', pos: 'P6 (Sprint Cup, solo total)' },
  { name: 'Daniel Juncadella', role: 'Sprint Cup + Endurance Cup', points: '44.5 pts', pos: 'P3 (Sprint Cup Drivers\')' },
  { name: 'Chris Lulham', role: 'Endurance Cup', points: '12 pts', pos: 'P24 (Sprint Cup Drivers\')' },
];

export const GTWC_STANDINGS = {
  series: 'Sprint Cup Drivers\' (car #3)',
  note: 'Juncadella P3 · 44.5 pts — 2.5 behind the championship lead, with Zandvoort and Barcelona left',
  team: 'Car entered as Mercedes-AMG Team Verstappen Racing, run by 2 Seas Motorsport',
};

export const DTM_CALENDAR: CalendarEntry[] = [
  { round: 1, event: 'Red Bull Ring', date: '23–26 Apr', status: 'done' },
  { round: 2, event: 'Circuit Zandvoort', date: '22–24 May', status: 'done' },
  { round: 3, event: 'Lausitzring', date: '19–21 Jun', status: 'done' },
  { round: 4, event: 'Norisring', date: '3–5 Jul', status: 'done' },
  { round: 5, event: 'Oschersleben', date: '24–26 Jul', status: 'done' },
  { round: 6, event: 'Nürburgring', date: '14–16 Aug', status: 'live' },
  { round: 7, event: 'Sachsenring', date: '11–13 Sep', status: 'upcoming' },
  { round: 8, event: 'Hockenheimring', date: '9–11 Oct', status: 'upcoming' },
];

export const DTM_RESULTS_LOG: ResultLogItem[] = [
  { round: 3, event: 'Lausitzring', result: 'P9 · 46 pts', note: 'Held ninth in the championship after round 3' },
  { round: 5, event: 'Oschersleben', result: 'P9 · 75 pts', note: '9th in Race 1, 15th in Race 2 — retained ninth overall' },
  { round: 6, event: 'Nürburgring', result: 'In progress', note: 'Round 6 of 8 is underway this weekend' },
];

export const DTM_DRIVERS: DriverCard[] = [
  { name: 'Thierry Vermeulen', role: 'Emil Frey Racing — Ferrari 296 GT3 Evo #69', points: '75 pts', pos: 'P9 (through Round 5)' },
];

export const DTM_STANDINGS = {
  series: 'DTM Drivers\'',
  note: 'P9 · 75 pts through Round 5 of 8 — Round 6 at the Nürburgring underway',
  team: 'Ferrari 296 GT3 Evo run by Emil Frey Racing, in Verstappen Racing colours',
};

export const CAREER: CareerStat[] = [
  { label: 'World Championships', value: 4 },
  { label: 'Career Race Wins', value: 71 },
  { label: 'Career Podiums', value: 131 },
  { label: 'Pole Positions', value: 48 },
];

export const SERIES: Record<SeriesKey, SeriesConfig> = {
  f1: {
    label: 'Formula 1',
    tag: 'Oracle Red Bull Racing · #1',
    calendar: F1_CALENDAR,
  },
  gtwc: {
    label: 'GT World Challenge Europe',
    tag: 'Verstappen Racing · Mercedes-AMG GT3 EVO #3',
    calendar: GTWC_CALENDAR,
  },
  dtm: {
    label: 'DTM',
    tag: 'Verstappen Racing supports Thierry Vermeulen · Ferrari 296 GT3 Evo #69',
    calendar: DTM_CALENDAR,
  },
};
