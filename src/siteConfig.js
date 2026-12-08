// Gym details used across the site (Contact, Location, Footer).
// Change them here once and every section updates.
// TODO: replace the placeholder phone number and Instagram link with the
// client's real details.

const fullAddress =
  'Pink Gym, Pillar 1170, 1st Floor, Opp. Bhagwan Ganj Mandi, Modinagar, Uttar Pradesh 201204'

export const site = {
  name: 'Pink Gym',
  address: 'Pillar 1170, 1st Floor, Opp. Bhagwan Ganj Mandi, Modinagar, UP 201204',
  phoneDisplay: '+91 12345 67890',
  phoneLink: 'tel:+911234567890',
  whatsappNumber: '911234567890',
  instagram: '#',
  hours: [
    { days: 'Monday – Saturday', time: '6:00 AM – 10:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`,
}

export const whatsappLink = (message = 'Hi Pink Gym! I would like to know more about membership.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
