interface DemoTrip extends Omit<Trip, 'startsOn' | 'endsOn'> {
  startsInDays: number;
  nights: number;
}

const HOLD_MINUTES = 15;

const TRIPS: DemoTrip[] = [
  {
    id: '7b0f3a52-1c5e-4d0b-9a37-2f6c8e41d901',
    slug: 'jordan-desert-and-petra',
    name: 'Jordan: Petra and the Wadi Rum desert',
    description:
      'Walk through the narrow Siq to the Treasury in Petra, sleep in a desert camp under the cliffs of Wadi Rum, and finish with a float in the Dead Sea. Days are active, evenings are slow, and there is a free afternoon in Amman for the old town and its food.',
    startsInDays: 45,
    nights: 8,
    priceCents: 199_900,
    capacity: 12,
    seatsAvailable: 7,
    moods: { nature: 80, relax: 20, history: 90, culture: 50, party: 10 },
  },
  {
    id: '1e9a64c7-83d2-4b6f-a5c0-74d19b3e5f02',
    slug: 'iceland-northern-lights',
    name: 'Iceland: chasing the northern lights',
    description:
      'A winter loop along the south coast, with waterfalls, black sand beaches and a glacier walk by day. Each clear night we drive away from the town lights to look for the aurora, then warm up in a hot spring. Small group and flexible evenings, because the sky decides.',
    startsInDays: 60,
    nights: 7,
    priceCents: 219_900,
    capacity: 8,
    seatsAvailable: 3,
    moods: { nature: 100, relax: 50, history: 10, culture: 20, party: 10 },
  },
  {
    id: 'c45d7e18-6f0a-4e93-b821-90ab35f6c703',
    slug: 'dubai-and-abu-dhabi',
    name: 'Emirates: from Dubai to Abu Dhabi',
    description:
      'See Dubai from the top of the Burj Khalifa, then swap the skyline for the spice souk and a night in the dunes. The second half is in Abu Dhabi, with the Sheikh Zayed Grand Mosque at sunset and time left for the beach.',
    startsInDays: 75,
    nights: 7,
    priceCents: 149_900,
    capacity: 16,
    seatsAvailable: 11,
    moods: { nature: 30, relax: 60, history: 20, culture: 80, party: 70 },
  },
  {
    id: '58f2b0d6-47ce-4a1d-8e6b-13c7da920e04',
    slug: 'greece-meteora-and-the-islands',
    name: 'Greece: Meteora and the islands',
    description:
      'Start among the monasteries on the rocks of Meteora, then take the ferry from Athens to Santorini for whitewashed villages, volcanic beaches and long dinners by the sea. Easy walking, plenty of swimming, and one day with no plan at all.',
    startsInDays: 150,
    nights: 9,
    priceCents: 164_900,
    capacity: 14,
    seatsAvailable: 14,
    moods: { nature: 70, relax: 80, history: 70, culture: 60, party: 40 },
  },
  {
    id: 'a3716c9e-0b58-4f27-9d14-e85b2f40c605',
    slug: 'japan-kyoto-and-tokyo',
    name: 'Japan: Kyoto and the old roads',
    description:
      'Temples, tea houses and the red gates of Fushimi Inari in Kyoto, then two days on foot along the Nakasendo, sleeping in wooden inns. The trip ends in Tokyo, where the pace changes completely for the last two nights.',
    startsInDays: 105,
    nights: 11,
    priceCents: 289_900,
    capacity: 10,
    seatsAvailable: 2,
    moods: { nature: 60, relax: 40, history: 80, culture: 100, party: 50 },
  },
  {
    id: 'f60c8b23-9e41-4d75-a2f8-5b1d37e9a006',
    slug: 'peru-machu-picchu',
    name: 'Peru: the road to Machu Picchu',
    description:
      'Get used to the altitude in Cusco and the Sacred Valley, then hike to Machu Picchu in time for the early light. Along the way there are markets, weaving villages and a cooking class. You should be comfortable walking for a full day.',
    startsInDays: 120,
    nights: 10,
    priceCents: 244_900,
    capacity: 10,
    seatsAvailable: 6,
    moods: { nature: 90, relax: 10, history: 90, culture: 70, party: 20 },
  },
];

const addDays = (days: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

const listTrips = (): Trip[] =>
  TRIPS.map(({ startsInDays, nights, ...trip }) => ({
    ...trip,
    startsOn: addDays(startsInDays),
    endsOn: addDays(startsInDays + nights),
  })).toSorted((first, second) =>
    first.startsOn.localeCompare(second.startsOn),
  );

const fail = (statusCode: number, message: string): never => {
  throw createError({ statusCode, message });
};

type HeldBooking = Omit<Booking, 'id' | 'status'>;

/** A demo booking is stored inside its own id, because the demo has no database. */
const toId = (booking: HeldBooking): string =>
  Buffer.from(JSON.stringify(booking)).toString('base64url');

const fromId = (id: string): HeldBooking => {
  try {
    return JSON.parse(Buffer.from(id, 'base64url').toString());
  } catch {
    return fail(404, 'Booking not found');
  }
};

export const demoApi: TravelApi = {
  listTrips: async () => listTrips(),

  findTrip: async (slug) =>
    listTrips().find((trip) => trip.slug === slug) ??
    fail(404, 'Trip not found'),

  book: async ({ destinationId, seats }) => {
    const trip =
      listTrips().find(({ id }) => id === destinationId) ??
      fail(404, 'Trip not found');
    if (seats > trip.seatsAvailable) {
      fail(409, `Only ${trip.seatsAvailable} seats left`);
    }
    const booking = {
      destinationId,
      seats,
      totalCents: seats * trip.priceCents,
      expiresAt: new Date(Date.now() + HOLD_MINUTES * 60_000).toISOString(),
    };
    return { ...booking, id: toId(booking), status: 'held' };
  },

  confirm: async (id) => {
    const booking = fromId(id);
    if (new Date(booking.expiresAt) < new Date()) {
      fail(410, 'This booking has expired, please book again');
    }
    return { ...booking, id, status: 'confirmed' };
  },

  cancel: async () => undefined,
};
