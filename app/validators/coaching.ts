import vine from '@vinejs/vine'

export const profileValidator = vine.create({
  name: vine.string().trim().minLength(2).maxLength(120),
  position: vine.string().trim().maxLength(80).optional(),
  level: vine.string().trim().maxLength(80).optional(),
  goals: vine.string().trim().maxLength(2000).optional(),
  club: vine.string().trim().maxLength(120).optional(),
  is_minor: vine.boolean(),
  guardian_confirmed: vine.boolean(),
})
export const contactValidator = vine.create({
  name: vine.string().trim().minLength(2).maxLength(120),
  email: vine.string().email().normalizeEmail().maxLength(254),
  body: vine.string().trim().minLength(10).maxLength(4000),
  website: vine.string().optional(),
})
export const messageValidator = vine.create({
  body: vine.string().trim().minLength(1).maxLength(4000),
})
export const bookingValidator = vine.create({
  slot_id: vine.number().positive().withoutDecimals(),
  session_type_id: vine.number().positive().withoutDecimals(),
  profile_id: vine.number().positive().withoutDecimals(),
  accept_terms: vine.accepted(),
})
export const typeValidator = vine.create({
  name: vine.string().trim().minLength(2).maxLength(120),
  description: vine.string().trim().minLength(10).maxLength(3000),
  duration_minutes: vine.number().withoutDecimals().min(15).max(240),
  price_cents: vine.number().withoutDecimals().min(1).max(1000000),
  active: vine.boolean(),
})
export const slotValidator = vine.create({
  starts_at: vine.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/),
  ends_at: vine.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/),
  location: vine.string().trim().minLength(3).maxLength(250),
  blocked: vine.boolean(),
})
export const noteValidator = vine.create({
  body: vine.string().trim().minLength(1).maxLength(6000),
  shared: vine.boolean(),
})
export const contentValidator = vine.create({
  key: vine
    .string()
    .in([
      'hero_subtitle',
      'bio',
      'method',
      'faq',
      'mentions-legales',
      'confidentialite',
      'cgv',
      'location',
      'contact',
      'cancellation_policy',
      'photo_path',
    ]),
  body: vine.string().trim().minLength(1).maxLength(20000),
})
