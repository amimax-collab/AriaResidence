import { nextDay } from '../utils/dates'

const roomPhoto = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=1200&q=85`

export const rooms = [
  {
    id: 'aria-studio',
    name: 'Aria Studio',
    type: 'Studio',
    guests: 2,
    beds: 1,
    baths: 1,
    rate: 60000,
    image: roomPhoto('1618221195710-dd6b41faaea6'),
    gallery: [
      roomPhoto('1600566753190-17f0baa2a6c3'),
      roomPhoto('1616046229478-9901c5536a45'),
      roomPhoto('1616486338812-3dadae4b4ace'),
    ],
    note: 'A calm, considered space for one or two.',
    description:
      'One open, well-organised room that brings sleeping, working and relaxing ' +
      'together. Ideal for solo travellers and couples on a short Abuja trip.',
  },
  {
    id: 'classic-one-bed',
    name: 'Classic One Bedroom',
    type: 'One bedroom',
    guests: 2,
    beds: 1,
    baths: 1,
    rate: 85000,
    image: roomPhoto('1600566753190-17f0baa2a6c3'),
    gallery: [
      roomPhoto('1600573472591-ee6b68d14c68'),
      roomPhoto('1600121848594-d8644e57abab'),
      roomPhoto('1631679706909-1844bbd07221'),
    ],
    note: 'A comfortable home base with room to settle in.',
    description:
      'A separate bedroom and living area give you space to unwind after a long ' +
      'day, with everything you need for a week or more in the city.',
  },
  {
    id: 'deluxe-one-bed',
    name: 'Deluxe One Bedroom',
    type: 'One bedroom',
    guests: 2,
    beds: 1,
    baths: 1,
    rate: 105000,
    image: roomPhoto('1600573472591-ee6b68d14c68'),
    gallery: [
      roomPhoto('1616046229478-9901c5536a45'),
      roomPhoto('1600121848594-d8644e57abab'),
      roomPhoto('1600210492486-724fe5c67fb0'),
    ],
    note: 'More room, extra light, and a little more luxury.',
    description:
      'A step up in space and finish for guests who want a little more room to ' +
      'breathe, host a quiet dinner, or work comfortably.',
  },
  {
    id: 'comfort-two-bed',
    name: 'Comfort Two Bedroom',
    type: 'Two bedroom',
    guests: 4,
    beds: 2,
    baths: 2,
    rate: 145000,
    image: roomPhoto('1616046229478-9901c5536a45'),
    gallery: [
      roomPhoto('1600607687939-ce8a6c25118c'),
      roomPhoto('1600607687920-4e2a09cf159d'),
      roomPhoto('1600566753086-00f18fb6b3ea'),
    ],
    note: 'A generous layout for families and friends.',
    description:
      'Two bedrooms and two bathrooms keep everyone comfortable and private, with ' +
      'a shared living space to come together at the end of the day.',
  },
  {
    id: 'family-two-bed',
    name: 'Family Two Bedroom',
    type: 'Two bedroom',
    guests: 5,
    beds: 2,
    baths: 2,
    rate: 165000,
    image: roomPhoto('1600121848594-d8644e57abab'),
    gallery: [
      roomPhoto('1615874694520-474822394e73'),
      roomPhoto('1541123437800-1bb1317badc2'),
      roomPhoto('1584622650111-993a426fbf0a'),
    ],
    note: 'A little extra space for the whole family.',
    description:
      'Made for families, with room for up to five guests, two bathrooms and a ' +
      'kitchen for easy meals at your own pace.',
  },
  {
    id: 'aria-penthouse',
    name: 'Aria Penthouse',
    type: 'Three bedroom',
    guests: 6,
    beds: 3,
    baths: 3,
    rate: 220000,
    image: roomPhoto('1631679706909-1844bbd07221'),
    gallery: [
      roomPhoto('1558882224-dda166733046'),
      roomPhoto('1493809842364-78817add7ffb'),
      roomPhoto('1505691938895-1758d7febf'),
    ],
    note: 'Our most spacious stay, made for special occasions.',
    description:
      'Our largest residence: three bedrooms, three bathrooms and generous living ' +
      'space for group trips, family gatherings and special occasions.',
  },
]

export const amenityGroups = [
  { title: 'Entertainment', items: ['Smart TV', 'Netflix', 'YouTube'] },
  { title: 'Comfort', items: ['Air conditioning', 'Wi-Fi', 'Dedicated workspace'] },
  { title: 'Convenience', items: ['Parking space', 'Fully equipped kitchen'] },
]

export const extras = [
  { id: 'transfer', name: 'Airport pickup', rate: 45000 },
  { id: 'breakfast', name: 'Breakfast basket', rate: 18000 },
  { id: 'late-checkout', name: 'Late check-out', rate: 25000 },
]

/**
 * Formats an amount as Nigerian naira.
 * @param {number} amount Amount in naira.
 * @returns {string} Computed result.
 */
export const formatNaira = (amount) => `\u20a6${Number(amount).toLocaleString('en-NG')}`

const getLocalRecords = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]')
  } catch {
    return []
  }
}

const activeRecords = () => [
  ...getLocalRecords('aria-bookings').filter(
    (item) => String(item.status || '').toLowerCase() !== 'cancelled',
  ),
  ...getLocalRecords('aria-blocked'),
]

/**
 * Applies the nightly overlap rule; check-out day is free for same-day turnover.
 * @param {string} roomId Residence ID.
 * @param {string} checkIn Check-in date in YYYY-MM-DD format.
 * @param {string} checkOut Check-out date in YYYY-MM-DD format.
 * @returns {boolean} Computed result.
 */
export function isAvailable(roomId, checkIn, checkOut) {
  if (!checkIn || !checkOut) return true
  return !activeRecords().some((item) => {
    const start = item.checkIn || item.from
    const end = item.checkOut || item.to
    const belongsToRoom = item.unitId === roomId || item.roomId === roomId
    return belongsToRoom && start && end && checkIn < end && checkOut > start
  })
}

// How many residences are free on a given night (YYYY-MM-DD).
/**
 * Counts available rooms for one night using isAvailable.
 * @param {string} date Night in YYYY-MM-DD format.
 * @returns {number} Computed result.
 */
export function getAvailableCount(date) {
  return rooms.filter((room) => isAvailable(room.id, date, nextDay(date))).length
}
