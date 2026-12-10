import { AsyncEither } from '../../../src/lib/ads/async-either'
import { Either } from '../../../src/lib/ads/either'
import { Brands } from '../../../src/lib/brands'
import * as runner from '../../../src/lib/sanity/runner'
import {
  brandDocumentQuery,
  faqProjection,
  fetchPreboardingSongs,
  preboardingSongsQuery,
  statsProjection,
} from '../../../src/services/marketing/marketing'

jest.mock('../../../src/lib/sanity/runner', () => ({
  ...jest.requireActual('../../../src/lib/sanity/runner'),
  run: jest.fn(),
}))

describe('faqProjection', () => {
  test('returns undefined when web-only questions should be included', () => {
    expect(faqProjection(true)).toBeUndefined()
  })

  test('filters out web_only questions when web-only should be excluded', () => {
    expect(faqProjection(false)).toEqual(['...', 'questions[!web_only]'])
  })
})

describe('statsProjection', () => {
  test('returns undefined for the musora brand', () => {
    expect(statsProjection(true)).toBeUndefined()
  })

  test('merges in musora total_student_count for non-musora brands', () => {
    const projection = statsProjection(false)

    expect(projection?.[0]).toBe('...')
    expect(projection?.[1]).toBe(
      '"total_student_count": *[_type == "stats" && brand == "musora"][0].total_student_count'
    )
  })
})

describe('brandDocumentQuery', () => {
  test('builds a filtered single-document query for the type and brand', () => {
    const built = brandDocumentQuery('faq', Brands.Drumeo).build()

    expect(built).toContain('*[_type == "faq" && brand == "drumeo"]')
    expect(built).toContain('[0]')
  })

  test('applies a projection when provided', () => {
    const built = brandDocumentQuery('faq', Brands.Drumeo, faqProjection(false)).build()

    expect(built).toContain('{ ..., questions[!web_only] }')
  })

  test('omits the projection clause when none is provided', () => {
    const built = brandDocumentQuery('stats', Brands.Musora).build()

    expect(built).not.toContain('{')
  })
})

describe('preboardingSongsQuery', () => {
  test('lists the brand songs in order with the song id and snippet url', () => {
    const built = preboardingSongsQuery('drumeo').build()

    expect(built).toContain(
      '*[_type == "preboarding-song" && brand == "drumeo" && defined(song->railcontent_id)]'
    )
    expect(built).toContain('order(order asc)')
    expect(built).toContain('"song_id": song->railcontent_id')
    expect(built).toContain('"audio_snippet_url": audio_snippet.asset->url')
    expect(built).not.toContain('[0]')
  })
})

describe('fetchPreboardingSongs', () => {
  test('returns the songs the query resolves to', async () => {
    const songs = [
      { song_id: 412345, audio_snippet_url: 'https://cdn.sanity.io/files/a.mp3' },
      { song_id: 412346, audio_snippet_url: 'https://cdn.sanity.io/files/b.mp3' },
    ]
    jest
      .mocked(runner.run)
      .mockReturnValue(
        AsyncEither.of(Promise.resolve(Either.right(songs))) as ReturnType<typeof runner.run>
      )

    await expect(fetchPreboardingSongs('drumeo')).resolves.toEqual(songs)
  })

  test('returns an empty list when the query fails', async () => {
    jest
      .mocked(runner.run)
      .mockReturnValue(
        AsyncEither.of(Promise.resolve(Either.left(new Error('down')))) as ReturnType<
          typeof runner.run
        >
      )

    await expect(fetchPreboardingSongs('drumeo')).resolves.toEqual([])
  })
})
