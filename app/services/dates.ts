import { DateTime } from 'luxon'
import DomainError from '#services/domain_error'

/** Local date + explicit offset: rejects nonexistent and ambiguous Paris times. */
export function parisToUtc(local: string, offset?: number) {
  const date = DateTime.fromISO(local, { zone: 'Europe/Paris' })
  if (!date.isValid || date.toFormat("yyyy-MM-dd'T'HH:mm") !== local) {
    throw new DomainError('Cet horaire n’existe pas dans le fuseau Europe/Paris.')
  }
  const options = date.getPossibleOffsets()
  if (options.length > 1 && offset === undefined)
    throw new DomainError('Horaire ambigu au changement d’heure : choisissez un autre horaire.')
  const chosen = offset === undefined ? date : options.find((item) => item.offset === offset)
  if (!chosen) throw new DomainError('Décalage horaire invalide.')
  return chosen.toUTC().toJSDate()
}
