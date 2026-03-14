export type PlanDay = {
  date: string;       // 'YYYY-MM-DD'
  week: number;       // 1–7
  dayOfWeek: string;  // 'Mon', 'Tue', etc.
  type: 'run' | 'rest' | 'long' | 'race';
  workout: string;
  km: number;
  pace: string;
  motivation: string;
  notes: string;
};

export function buildPlan(raceKm: 30 | 34): PlanDay[] {
  const isJonel = raceKm === 34;

  return [
    // ─── Week 1: Foundation ───────────────────────────────────────────────
    // Run days: Tue, Thu, Sat (long), Sun (recovery)
    {
      date: '2026-02-17', week: 1, dayOfWeek: 'Tue', type: 'run',
      workout: 'Easy Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: "Day 1. Don't think about Week 6. Just run today.",
      notes: 'Zone 2 — conversation pace. If breathing hard, slow down.',
    },
    {
      date: '2026-02-18', week: 1, dayOfWeek: 'Wed', type: 'rest',
      workout: 'Rest + Mobility', km: 0, pace: '—',
      motivation: isJonel
        ? 'Your body is a system. Rest is maintenance, not laziness.'
        : 'Rest is where adaptation happens.',
      notes: '10–15 min stretching: hip flexors, hamstrings, calves. Foam roll. Hydrate.',
    },
    {
      date: '2026-02-19', week: 1, dayOfWeek: 'Thu', type: 'run',
      workout: 'Easy Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: 'Two runs in three days. A pattern is forming.',
      notes: 'Same easy effort. Breathing: 3 steps in, 3 out. Shoulders dropped.',
    },
    {
      date: '2026-02-20', week: 1, dayOfWeek: 'Fri', type: 'rest',
      workout: 'Rest + Stretch', km: 0, pace: '—',
      motivation: isJonel
        ? 'Your body is a system. Rest is maintenance, not laziness.'
        : 'Discipline is doing the boring things consistently.',
      notes: '15 min yoga or dynamic stretching. Hip openers.',
    },
    {
      date: '2026-02-21', week: 1, dayOfWeek: 'Sat', type: 'long',
      workout: 'Long Run', km: isJonel ? 9 : 7, pace: isJonel ? '7:30–8:00/km' : '7:00–7:30/km',
      motivation: 'First long run. Slow is smooth, smooth is fast.',
      notes: 'SLOWER than easy runs. Walk breaks every 2km. Bring water.',
    },
    {
      date: '2026-02-22', week: 1, dayOfWeek: 'Sun', type: 'run',
      workout: 'Easy Recovery', km: 3, pace: isJonel ? '8:00–8:30/km' : '7:00–7:30/km',
      motivation: 'Long run done. Keep the legs moving.',
      notes: 'Very easy. 3km is enough. Walk if needed. No pace target.',
    },
    {
      date: '2026-02-23', week: 1, dayOfWeek: 'Mon', type: 'rest',
      workout: 'Full Rest', km: 0, pace: '—',
      motivation: 'Week 1. Done. Foundation laid.',
      notes: 'Complete rest. Eat well — protein and carbs for recovery.',
    },

    // ─── Week 2: Building ─────────────────────────────────────────────────
    // Run days: Tue, Thu (tempo), Sat (long), Sun (recovery)
    {
      date: '2026-02-24', week: 2, dayOfWeek: 'Tue', type: 'run',
      workout: 'Easy Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: 'Tuesday is your anchor. Show up Tuesday, the week follows.',
      notes: 'Same easy pace. Body should feel slightly more comfortable — adaptation.',
    },
    {
      date: '2026-02-25', week: 2, dayOfWeek: 'Wed', type: 'rest',
      workout: 'Rest + Mobility', km: 0, pace: '—',
      motivation: isJonel
        ? 'Your body is a system. Rest is maintenance, not laziness.'
        : 'People who finish hard things still rest on Wednesdays.',
      notes: 'Hip mobility: 90/90 stretches, pigeon pose, leg swings. 10–15 min.',
    },
    {
      date: '2026-02-26', week: 2, dayOfWeek: 'Thu', type: 'run',
      workout: 'Tempo Run', km: 6, pace: isJonel ? '7:00–7:30/km' : '5:45–6:15/km',
      motivation: 'First tempo. Practice being uncomfortable.',
      notes: '1km warm-up, 3–4km comfortably hard, 1km cool-down. Builds threshold.',
    },
    {
      date: '2026-02-27', week: 2, dayOfWeek: 'Fri', type: 'rest',
      workout: 'Rest + Stretch', km: 0, pace: '—',
      motivation: 'Yesterday you pushed. Today you recover. Both take discipline.',
      notes: 'Gentle stretching. Focus on calves and Achilles.',
    },
    {
      date: '2026-02-28', week: 2, dayOfWeek: 'Sat', type: 'long',
      workout: 'Long Run', km: isJonel ? 11 : 10, pace: isJonel ? '7:30–8:00/km' : '7:00–7:30/km',
      motivation: isJonel
        ? '11km. Most people never run this far.'
        : 'Double digits. Most people never run this far.',
      notes: isJonel
        ? 'SLOW. 11km is real distance. Walk breaks every 3km. Bring water.'
        : 'SLOW. 10km is real distance. Walk breaks every 3km. Bring water.',
    },
    {
      date: '2026-03-01', week: 2, dayOfWeek: 'Sun', type: 'run',
      workout: 'Easy Recovery', km: isJonel ? 4 : 3, pace: isJonel ? '8:00–8:30/km' : '7:00–7:30/km',
      motivation: 'Long run done. Short and easy today.',
      notes: 'Blood flow and rhythm. No pace pressure. Walk if needed.',
    },
    {
      date: '2026-03-02', week: 2, dayOfWeek: 'Mon', type: 'rest',
      workout: 'Full Rest', km: 0, pace: '—',
      motivation: "Week 2. Done. You're a distance runner now.",
      notes: 'Full recovery. Protein-rich meal. Your body believes this is who you are.',
    },

    // ─── Week 3: Climbing ─────────────────────────────────────────────────
    // Run days: Tue, Thu (tempo), Sat (long), Sun (recovery)
    {
      date: '2026-03-03', week: 3, dayOfWeek: 'Tue', type: 'run',
      workout: 'Easy Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:20–6:50/km',
      motivation: "Past the 'new routine' phase. This is just what you do.",
      notes: 'This pace feels easier than Week 1. Your heart is literally stronger.',
    },
    {
      date: '2026-03-04', week: 3, dayOfWeek: 'Wed', type: 'rest',
      workout: 'Rest + Core', km: 0, pace: '—',
      motivation: 'Your core holds you together past km 20.',
      notes: 'Planks 3×30s, dead bugs 3×10, bird dogs 3×10, side planks 2×20s.',
    },
    {
      date: '2026-03-05', week: 3, dayOfWeek: 'Thu', type: 'run',
      workout: 'Tempo Run', km: 6, pace: isJonel ? '7:00–7:30/km' : '5:40–6:10/km',
      motivation: isJonel
        ? "An engineer tests under load. That's what a tempo is."
        : "The tempo teaches one thing: discomfort doesn't mean stop.",
      notes: '1km warm-up, 4km at 7/10 effort, 1km cool-down. Even splits.',
    },
    {
      date: '2026-03-06', week: 3, dayOfWeek: 'Fri', type: 'rest',
      workout: 'Rest + Walk', km: 0, pace: '—',
      motivation: 'Big Saturday ahead. Rest now.',
      notes: '20–30 min easy walk. Active recovery.',
    },
    {
      date: '2026-03-07', week: 3, dayOfWeek: 'Sat', type: 'long',
      workout: 'Long Run', km: 14, pace: isJonel ? '7:30–8:00/km' : '7:00–7:30/km',
      motivation: '14km. Farthest yet. Walk breaks are strategy.',
      notes: 'Start SLOWER than you think. Walk 60s every 3–4km. Fuel at km 10+.',
    },
    {
      date: '2026-03-08', week: 3, dayOfWeek: 'Sun', type: 'run',
      workout: 'Easy Recovery', km: 5, pace: isJonel ? '8:00–8:30/km' : '7:00–7:30/km',
      motivation: '14km yesterday. Easy today. Legs earn the rest.',
      notes: 'Very easy pace. If heavy, cut to 3km. No targets.',
    },
    {
      date: '2026-03-09', week: 3, dayOfWeek: 'Mon', type: 'rest',
      workout: 'Full Rest', km: 0, pace: '—',
      motivation: "Three weeks of consistency. The old pattern hasn't won.",
      notes: '48+ hours recovery. Eat well, sleep extra. Ice anything sore.',
    },

    // ─── Week 4: Peak ─────────────────────────────────────────────────────
    // Run days: Tue, Thu (tempo), Sat (long), Sun (recovery)
    {
      date: '2026-03-10', week: 4, dayOfWeek: 'Tue', type: 'run',
      workout: 'Easy Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:20–6:50/km',
      motivation: 'A month of running. Where were you four weeks ago? Evidence.',
      notes: 'Comfortable effort. If flat, start slow and warm up over 2km.',
    },
    {
      date: '2026-03-11', week: 4, dayOfWeek: 'Wed', type: 'rest',
      workout: 'Rest + Mobility', km: 0, pace: '—',
      motivation: 'The invisible work. Champions are built in recovery.',
      notes: 'Foam roll everything: quads, hamstrings, IT bands, calves, glutes. 15 min.',
    },
    {
      date: '2026-03-12', week: 4, dayOfWeek: 'Thu', type: 'run',
      workout: 'Tempo Run', km: 7, pace: isJonel ? '7:00–7:30/km' : '5:35–6:05/km',
      motivation: 'Longest tempo. Your body is learning race pace.',
      notes: '1.5km warm-up, 5km tempo, 1km cool-down. Form when tired: upright, arms forward.',
    },
    {
      date: '2026-03-13', week: 4, dayOfWeek: 'Fri', type: 'rest',
      workout: 'Rest + Stretch', km: 0, pace: '—',
      motivation: 'One week until proof run. Rest well.',
      notes: 'Gentle stretching. Knees and ankles — if anything feels off, extra care.',
    },
    {
      date: '2026-03-14', week: 4, dayOfWeek: 'Sat', type: 'long',
      workout: 'Long Run', km: 17, pace: isJonel ? '7:30–8:00/km' : '7:00–7:45/km',
      motivation: isJonel
        ? "17km. Your body is a machine you're upgrading. This is the stress test."
        : '17km. Distances most people never attempt.',
      notes: 'Start SLOW. Walk 60–90s every 3km. Fuel at km 10, 15. Last 5km is mental.',
    },
    {
      date: '2026-03-15', week: 4, dayOfWeek: 'Sun', type: 'run',
      workout: 'Easy Recovery', km: 5, pace: isJonel ? '8:00–8:30/km' : '7:00–7:30/km',
      motivation: '17km yesterday. Easy today. The work is done.',
      notes: 'Easy jog. If legs are heavy, walk portions. No distance pressure.',
    },
    {
      date: '2026-03-16', week: 4, dayOfWeek: 'Mon', type: 'rest',
      workout: 'Full Rest', km: 0, pace: '—',
      motivation: 'Four consecutive weeks. The old pattern is on notice.',
      notes: 'Major recovery. Elevate legs, protein, sleep 8+. No running 48hrs.',
    },

    // ─── Week 5: Proof (DANGER) ───────────────────────────────────────────
    // Run days: Tue, Thu (easy), Sat (proof run), Sun (recovery)
    {
      date: '2026-03-17', week: 5, dayOfWeek: 'Tue', type: 'run',
      workout: 'Easy Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: isJonel
        ? 'Week 5. The pattern is just data. Override it with discipline.'
        : "Week 5. Your pattern says this is where it ends. Your data says otherwise.",
      notes: 'Light. Everything serves Saturday. Show up easy.',
    },
    {
      date: '2026-03-18', week: 5, dayOfWeek: 'Wed', type: 'rest',
      workout: 'Rest + Mobility', km: 0, pace: '—',
      motivation: "Five weeks. Think about how many things you've quit before this point.",
      notes: 'Gentle mobility. Protect the legs. Hydrate.',
    },
    {
      date: '2026-03-19', week: 5, dayOfWeek: 'Thu', type: 'run',
      workout: 'Easy Run', km: 4, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: 'Short. Proof run is two days away.',
      notes: 'Very controlled. If tight, cut to 2km. Saturday matters.',
    },
    {
      date: '2026-03-20', week: 5, dayOfWeek: 'Fri', type: 'rest',
      workout: 'Rest', km: 0, pace: '—',
      motivation: 'Tomorrow changes everything. Rest well.',
      notes: 'Full rest. Carb-load. Lay out gear tonight.',
    },
    {
      date: '2026-03-21', week: 5, dayOfWeek: 'Sat', type: 'long',
      workout: 'PROOF RUN', km: isJonel ? 22 : 23, pace: isJonel ? '7:30–8:00/km' : '7:00–7:45/km',
      motivation: isJonel
        ? '22km. The field test before deployment. If the system holds here, it holds on race day.'
        : '23km. If you can do this on tired legs, you can do 30km fresh. Walk every 3km. Go slow. Finish.',
      notes: isJonel
        ? "Start 7:30/km. Walk 90s every 3km. Two gels (km 8, 14). Water always. Last 5km is mental. Don't stop."
        : "Start 7:30/km. Walk 90s every 3km. Two gels (km 8, 16). Water always. Last 5km is mental. Don't stop.",
    },
    {
      date: '2026-03-22', week: 5, dayOfWeek: 'Sun', type: 'run',
      workout: 'Easy Recovery', km: 4, pace: isJonel ? '8:00–8:30/km' : '7:00–7:30/km',
      motivation: isJonel
        ? '22km done. Move easy. Honour the work.'
        : '23km done. Move easy. Honour the work.',
      notes: 'Very short and slow. Walk portions if needed. Blood flow only.',
    },
    {
      date: '2026-03-23', week: 5, dayOfWeek: 'Mon', type: 'rest',
      workout: 'Full Rest', km: 0, pace: '—',
      motivation: isJonel
        ? 'Proved. Taper begins.'
        : 'Proved. Taper begins.',
      notes: 'Absolute rest. Ice bath if available. Eat everything. Sleep.',
    },

    // ─── Week 6: Taper (DANGER) ───────────────────────────────────────────
    // Run days: Tue, Thu, Sat (final run), Sun (shakeout)
    {
      date: '2026-03-24', week: 6, dayOfWeek: 'Tue', type: 'run',
      workout: 'Easy Run', km: 4, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: isJonel
        ? "Taper isn't weakness. It's strategic recovery. Trust the engineering."
        : 'Week 6. Less running, more doubt. The fitness is in you already.',
      notes: 'Light jog. Legs might feel great or terrible — both normal.',
    },
    {
      date: '2026-03-25', week: 6, dayOfWeek: 'Wed', type: 'rest',
      workout: 'Rest', km: 0, pace: '—',
      motivation: "Six weeks. You've never sustained this. Uncharted territory.",
      notes: 'Recovery. Taper is about arriving fresh.',
    },
    {
      date: '2026-03-26', week: 6, dayOfWeek: 'Thu', type: 'run',
      workout: 'Easy Run', km: 4, pace: isJonel ? '7:30–8:00/km' : '6:20–6:50/km',
      motivation: 'Restless energy is the taper working. Save it for April 1.',
      notes: "Comfortable 4km. Don't chase pace.",
    },
    {
      date: '2026-03-27', week: 6, dayOfWeek: 'Fri', type: 'rest',
      workout: 'Rest + Visualise', km: 0, pace: '—',
      motivation: isJonel
        ? 'Five days out. See km 28. See km 31. See the finish.'
        : 'Five days out. See km 25. See km 28. See the finish.',
      notes: 'Plan April 1: route, start, nutrition, clothing, water.',
    },
    {
      date: '2026-03-28', week: 6, dayOfWeek: 'Sat', type: 'run',
      workout: 'Final Run', km: 5, pace: isJonel ? '7:30–8:00/km' : '6:30–7:00/km',
      motivation: 'Last real run. Every kilometre in the last six weeks led here.',
      notes: 'Easy pace. Lay out race gear tonight.',
    },
    {
      date: '2026-03-29', week: 6, dayOfWeek: 'Sun', type: 'run',
      workout: 'Shakeout', km: 3, pace: isJonel ? '7:30/km' : '6:30/km',
      motivation: 'Quick. Legs should feel springy. Three days to race day.',
      notes: 'Short and crisp. Blood flow only.',
    },
    {
      date: '2026-03-30', week: 6, dayOfWeek: 'Mon', type: 'rest',
      workout: 'Full Rest', km: 0, pace: '—',
      motivation: 'Tomorrow: rest. Day after: history.',
      notes: 'No running. Carb-load. Early to bed.',
    },

    // ─── Week 7: Race ──────────────────────────────────────────────────────
    {
      date: '2026-03-31', week: 7, dayOfWeek: 'Tue', type: 'rest',
      workout: 'Pre-Race', km: 0, pace: '—',
      motivation: isJonel
        ? "Tomorrow you turn 34 and run 34km. The voice that said 'you'll quit' was wrong."
        : "Tomorrow you turn 30 and run 30km. The voice that said 'you'll quit' was wrong.",
      notes: 'Eat well. Sleep well. Visualise. Lay out everything.',
    },
    {
      date: '2026-04-01', week: 7, dayOfWeek: 'Wed', type: 'race',
      workout: 'RACE DAY', km: raceKm, pace: isJonel ? '7:30–7:45/km' : '7:00–7:30/km',
      motivation: isJonel
        ? 'Happy 34th. 34 kilometres. You trained six weeks. You broke the pattern. Finish it.'
        : 'Happy 30th. 30 kilometres. You trained six weeks. You broke the pattern. Finish it.',
      notes: isJonel
        ? "Start 7:30–7:45/km. Walk every 4km. Fuel at km 10, 20, 28. The wall at km 22–25: you've been past it. Legs are fresh. One km at a time. You built the capacity. Now execute the plan."
        : "Start 7:30–7:45/km. Walk every 4km. Fuel at km 10, 20. The wall at km 22–25: you've been past it. Legs are fresh. One km at a time.",
    },
  ];
}
