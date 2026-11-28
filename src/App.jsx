import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import WhatsAppButton from './components/whatsapp/WhatsAppButton'
import { extras, getAvailableCount, isAvailable, rooms } from './data/rooms'
import AboutPage from './pages/about/AboutPage'
import AdminPage from './pages/admin/AdminPage'
import ResidencesPage from './pages/residences/ResidencesPage'
import CheckoutPage from './pages/checkout/CheckoutPage'
import ContactPage from './pages/contact/ContactPage'
import ConfirmationPage from './pages/confirmation/ConfirmationPage'
import DetailsPage from './pages/details/DetailsPage'
import HomePage from './pages/home/HomePage'

function readBookingDraft() {
  try {
    return JSON.parse(sessionStorage.getItem('aria-booking-draft') || '{}')
  } catch {
    return {}
  }
}

function readBooking(reference) {
  try {
    return (
      JSON.parse(localStorage.getItem('aria-bookings') || '[]').find(
        (item) => item.reference === reference,
      ) || null
    )
  } catch {
    return null
  }
}

function viewForPath(path) {
  if (path === '/') return 'home'
  if (path === '/residences') return 'stays'
  if (path.startsWith('/residences/')) return 'details'
  if (path === '/checkout') return 'checkout'
  if (path.startsWith('/confirmation/')) return 'confirmed'
  return path.slice(1).split('/')[0] || 'home'
}

/**
 * Builds the routed app and coordinates active booking state.
 * Takes no arguments.
 * @returns {JSX.Element} Rendered React element.
 */
export default function App() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [draft] = useState(readBookingDraft)
  const [room, setRoom] = useState(() => rooms.find((item) => item.id === draft.roomId) || rooms[0])
  const [checkIn, setCheckIn] = useState(draft.checkIn || '')
  const [checkOut, setCheckOut] = useState(draft.checkOut || '')
  const [guests, setGuests] = useState(draft.guests || 2)
  const [notice, setNotice] = useState('')
  const [booking, setBooking] = useState(null)
  const [contactSent, setContactSent] = useState(false)
  const [guest, setGuest] = useState({
    name: '',
    email: '',
    phone: '',
    idType: 'National ID (NIN)',
    idNumber: '',
  })
  const [idFile, setIdFile] = useState(null)
  const [selectedExtras, setSelectedExtras] = useState(draft.extras || [])
  const [today] = useState(() =>
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Africa/Lagos',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date()),
  )

  const nights = useMemo(
    () =>
      checkIn && checkOut
        ? Math.max(0, (Date.parse(checkOut) - Date.parse(checkIn)) / 86400000)
        : 0,
    [checkIn, checkOut],
  )
  const total =
    room.rate * nights +
    selectedExtras.reduce(
      (runningTotal, extraId) =>
        runningTotal + (extras.find((item) => item.id === extraId)?.rate || 0),
      0,
    )
  const detailMatch = pathname.match(/^\/residences\/([^/]+)\/?$/)
  const detailRoom = detailMatch
    ? rooms.find((item) => item.id === decodeURIComponent(detailMatch[1]))
    : null
  const activeRoom = detailRoom || room
  const confirmationMatch = pathname.match(/^\/confirmation\/([^/]+)\/?$/)
  const confirmationReference = confirmationMatch ? decodeURIComponent(confirmationMatch[1]) : ''
  const savedConfirmation = confirmationReference
    ? booking?.reference === confirmationReference
      ? booking
      : readBooking(confirmationReference)
    : null
  const currentView = viewForPath(pathname)

  useEffect(() => {
    try {
      sessionStorage.setItem(
        'aria-booking-draft',
        JSON.stringify({ roomId: room.id, checkIn, checkOut, guests, extras: selectedExtras }),
      )
    } catch {
      /* Session storage is optional. */
    }
  }, [room.id, checkIn, checkOut, guests, selectedExtras])

  function setView(nextView, target) {
    if (nextView === 'details') {
      const id = typeof target === 'string' ? target : target?.id || activeRoom.id
      navigate(`/residences/${encodeURIComponent(id)}`)
      return
    }
    if (nextView === 'confirmed') {
      const reference = target || booking?.reference
      if (reference) navigate(`/confirmation/${encodeURIComponent(reference)}`)
      return
    }
    const paths = {
      home: '/',
      stays: '/residences',
      checkout: '/checkout',
      about: '/about',
      contact: '/contact',
      admin: '/admin',
    }
    navigate(paths[nextView] || '/')
  }

  function openDetails(nextRoom) {
    setRoom(nextRoom)
    setGuests(Math.min(guests, nextRoom.guests))
    setNotice('')
    setView('details', nextRoom.id)
    window.scrollTo(0, 0)
  }

  function reserve(nextRoom = activeRoom) {
    setRoom(nextRoom)
    setGuests(Math.min(guests, nextRoom.guests))
    if (!checkIn || !checkOut || nights < 1) {
      setNotice('Choose check-in and check-out dates first.')
      setView('details', nextRoom.id)
      return
    }
    if (!isAvailable(nextRoom.id, checkIn, checkOut)) {
      setNotice('Those dates are unavailable. Please choose another range.')
      setView('details', nextRoom.id)
      return
    }
    setNotice('')
    setView('checkout')
    window.scrollTo(0, 0)
  }

  /**
   * Rechecks availability, saves the booking request, and opens confirmation.
   * @param {object} extra Optional booking fields to add or override.
   * @returns {void} No value.
   */
  function saveBooking(extra = {}) {
    if (!isAvailable(room.id, checkIn, checkOut)) {
      setNotice('Those dates were just taken. Please choose another range.')
      setView('details', room.id)
      return
    }
    const request = {
      ...guest,
      idNumber: `****${guest.idNumber.slice(-4)}`,
      roomId: room.id,
      checkIn,
      checkOut,
      guests,
      total,
      extras: selectedExtras,
      status: 'pending',
      paymentStatus: 'unpaid',
      reference: `ARIA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      ...extra,
    }
    const saved = JSON.parse(localStorage.getItem('aria-bookings') || '[]')
    localStorage.setItem('aria-bookings', JSON.stringify([...saved, request]))
    sessionStorage.removeItem('aria-booking-draft')
    setBooking(request)
    setNotice('')
    setView('confirmed', request.reference)
    window.scrollTo(0, 0)
  }

  /**
   * Validates the ID upload before saving the booking.
   * @param {SubmitEvent} event Checkout form submit event.
   * @returns {void} No value.
   */
  function submitBooking(event) {
    event.preventDefault()
    if (!idFile) {
      setNotice('Please attach your ID to continue.')
      return
    }
    saveBooking()
  }

  const availableRooms = rooms.filter(
    (item) => (!checkIn || item.guests >= guests) && isAvailable(item.id, checkIn, checkOut),
  )

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <Header view={currentView} setView={setView} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage rooms={rooms} onDetails={openDetails} onReserve={reserve} setView={setView} />
          }
        />
        <Route
          path="/residences"
          element={
            <ResidencesPage
              rooms={availableRooms}
              availableCount={getAvailableCount(checkIn || today)}
              checkIn={checkIn}
              onDetails={openDetails}
              onReserve={reserve}
              setView={setView}
            />
          }
        />
        <Route
          path="/residences/:roomId"
          element={
            detailRoom ? (
              <DetailsPage
                room={detailRoom}
                checkIn={checkIn}
                checkOut={checkOut}
                setCheckIn={setCheckIn}
                setCheckOut={setCheckOut}
                guests={guests}
                setGuests={setGuests}
                today={today}
                notice={notice}
                onReserve={() => reserve(detailRoom)}
                setView={setView}
              />
            ) : (
              <Navigate to="/residences" replace />
            )
          }
        />
        <Route
          path="/checkout"
          element={
            checkIn && checkOut ? (
              <CheckoutPage
                room={room}
                dates={{ checkIn, checkOut }}
                guests={guests}
                form={guest}
                setForm={setGuest}
                extrasSelected={selectedExtras}
                setExtrasSelected={setSelectedExtras}
                idFile={idFile}
                setIdFile={setIdFile}
                notice={notice}
                onSubmit={submitBooking}
                total={total}
                setView={setView}
              />
            ) : (
              <Navigate to="/residences" replace />
            )
          }
        />
        <Route
          path="/confirmation/:reference"
          element={
            savedConfirmation ? (
              <ConfirmationPage
                booking={savedConfirmation}
                room={rooms.find((item) => item.id === savedConfirmation.roomId) || room}
                setView={setView}
              />
            ) : (
              <main className="mx-auto min-h-[60vh] max-w-2xl px-5 py-20 text-center">
                <h1 className="font-display text-4xl">Booking not found</h1>
                <p className="mt-4 text-sm text-copy">
                  We couldn’t find that booking on this device.
                </p>
                <button
                  onClick={() => setView('home')}
                  className="mt-7 rounded-full bg-brand px-7 py-4 text-xs text-white"
                >
                  Back to Aria Residence
                </button>
              </main>
            )
          }
        />
        <Route path="/about" element={<AboutPage setView={setView} />} />
        <Route
          path="/contact"
          element={<ContactPage sent={contactSent} setSent={setContactSent} />}
        />
        <Route path="/admin" element={<AdminPage setView={setView} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer setView={setView} />
      <WhatsAppButton />
    </div>
  )
}
