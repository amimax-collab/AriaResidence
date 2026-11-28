import { useState } from 'react'

/**
 * Displays a residence photo set with thumbnail and previous/next navigation.
 * @param {object} props Residence data, including its main image and gallery images.
 * @returns {JSX.Element} Rendered residence photo gallery.
 */
export default function RoomGallery({ room }) {
  const images = [room.image, ...(room.gallery || [])]
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const activeImage = images[activeImageIndex]

  function showPreviousImage() {
    setActiveImageIndex((currentIndex) => (currentIndex - 1 + images.length) % images.length)
  }

  function showNextImage() {
    setActiveImageIndex((currentIndex) => (currentIndex + 1) % images.length)
  }

  return (
    <section
      aria-label={`${room.name} photo gallery`}
      className="grid gap-3 sm:grid-cols-[1.5fr_.7fr]"
    >
      <div className="relative h-[300px] overflow-hidden bg-stone sm:h-[490px]">
        <img
          src={activeImage}
          alt={`${room.name}, photo ${activeImageIndex + 1}`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-night/75 to-transparent px-4 pb-4 pt-12 text-white">
          <span className="text-xs tabular-nums">
            {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={showPreviousImage}
              aria-label="Show previous room photo"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/60 bg-night/30 transition hover:bg-brand"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={showNextImage}
              aria-label="Show next room photo"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/60 bg-night/30 transition hover:bg-brand"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-1 sm:grid-rows-3">
        {images.slice(1).map((image, galleryIndex) => {
          const imageIndex = galleryIndex + 1
          const isSelected = activeImageIndex === imageIndex

          return (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImageIndex(imageIndex)}
              aria-label={`Show room photo ${imageIndex + 1}`}
              aria-pressed={isSelected}
              className={`overflow-hidden border-2 transition ${isSelected ? 'border-accent' : 'border-transparent hover:border-accent/60'}`}
            >
              <img
                src={image}
                alt=""
                loading="lazy"
                className="h-24 w-full object-cover sm:h-full"
              />
            </button>
          )
        })}
      </div>
    </section>
  )
}
