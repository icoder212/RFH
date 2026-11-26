/**
 * Photos used on the site.
 *
 * All photos are from Unsplash and used under the Unsplash License
 * (https://unsplash.com/license): free for commercial use, no attribution required.
 * We credit photographers anyway on the Terms page. It's good practice.
 *
 * The people shown are models in stock photos. They are not connected to Reach For Help
 * and are not people we have helped. The Terms page says this too.
 *
 * Adding a photo: save a .webp (ideally under 200 KB) into src/assets/photos,
 * import it below, and give it a clear `alt` description for screen readers.
 */
import heroTea1200 from '../assets/photos/hero-tea-1200.webp'
import heroTea700 from '../assets/photos/hero-tea-700.webp'
import mug from '../assets/photos/mug.webp'
import students from '../assets/photos/students.webp'
import talkingSquare from '../assets/photos/talking-square.webp'
import talking from '../assets/photos/talking.webp'
import teaChat from '../assets/photos/tea-chat.webp'

export interface Photo {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
  credit: { name: string; url: string }
}

export const photos = {
  heroTea: {
    src: heroTea1200,
    srcSet: `${heroTea700} 700w, ${heroTea1200} 1200w`,
    width: 1200,
    height: 1500,
    alt: 'Two hands in a cosy knitted jumper wrapped around a warm cup of tea',
    credit: { name: 'Kelly Sikkema', url: 'https://unsplash.com/photos/mkVAGewqvqU' },
  },
  talkingSquare: {
    src: talkingSquare,
    width: 640,
    height: 640,
    alt: 'A smiling young woman chatting with a friend outdoors',
    credit: { name: 'Amari Shutters', url: 'https://unsplash.com/photos/AUYh8yWEMv4' },
  },
  talking: {
    src: talking,
    width: 1200,
    height: 1000,
    alt: 'Two friends sitting together outdoors, one smiling as they talk',
    credit: { name: 'Amari Shutters', url: 'https://unsplash.com/photos/AUYh8yWEMv4' },
  },
  students: {
    src: students,
    width: 1400,
    height: 860,
    alt: 'Three students laughing together around a table with their laptops',
    credit: { name: 'Brooke Cagle', url: 'https://unsplash.com/photos/g1Kr4Ozfoac' },
  },
  teaChat: {
    src: teaChat,
    width: 1200,
    height: 860,
    alt: 'Two people sitting side by side, chatting over glasses of tea',
    credit: { name: 'Matthew Henry', url: 'https://unsplash.com/photos/kZzYRiZcwTw' },
  },
  mug: {
    src: mug,
    width: 1200,
    height: 1000,
    alt: 'Hands holding a warm terracotta mug against a knitted jumper',
    credit: { name: 'Nataliia Hordiiuk', url: 'https://unsplash.com/photos/SMlBs_XvPo0' },
  },
} satisfies Record<string, Photo>

/** Unique photographer credits, for the Terms page. */
export const photoCredits = Object.values(photos).filter(
  (p, i, all) => all.findIndex((q) => q.credit.url === p.credit.url) === i,
)
