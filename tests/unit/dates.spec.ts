import { test } from '@japa/runner'
import { parisToUtc } from '#services/dates'

test.group('Dates Europe/Paris', () => {
  test('convertit hiver et été en UTC', ({ assert }) => {
    assert.equal(parisToUtc('2027-01-10T10:00').toISOString(), '2027-01-10T09:00:00.000Z')
    assert.equal(parisToUtc('2027-07-10T10:00').toISOString(), '2027-07-10T08:00:00.000Z')
  })
  test('refuse les heures inexistantes et ambiguës', ({ assert }) => {
    assert.throws(() => parisToUtc('2027-03-28T02:30'))
    assert.throws(() => parisToUtc('2027-10-31T02:30'))
    assert.equal(parisToUtc('2027-10-31T02:30', 60).toISOString(), '2027-10-31T01:30:00.000Z')
  })
})
