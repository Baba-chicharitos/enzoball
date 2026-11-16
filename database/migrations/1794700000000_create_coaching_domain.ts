import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.raw(`
      ALTER TABLE users ADD COLUMN role varchar(12) NOT NULL DEFAULT 'client' CHECK (role IN ('client','admin'));
      CREATE TABLE player_profiles (
        id serial PRIMARY KEY, owner_user_id integer NOT NULL UNIQUE REFERENCES users(id),
        name varchar(120) NOT NULL, position varchar(80) NOT NULL DEFAULT '', level varchar(80) NOT NULL DEFAULT '',
        goals text NOT NULL DEFAULT '', club varchar(120) NOT NULL DEFAULT '', is_minor boolean NOT NULL DEFAULT false,
        guardian_confirmed boolean NOT NULL DEFAULT false, updated_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE TABLE session_types (
        id serial PRIMARY KEY, name varchar(120) NOT NULL, description text NOT NULL,
        duration_minutes integer NOT NULL CHECK (duration_minutes BETWEEN 15 AND 240),
        price_cents integer NOT NULL CHECK (price_cents > 0), active boolean NOT NULL DEFAULT false
      );
      CREATE TABLE availability_slots (
        id serial PRIMARY KEY, starts_at timestamptz NOT NULL, ends_at timestamptz NOT NULL,
        location varchar(250) NOT NULL, blocked boolean NOT NULL DEFAULT false,
        CHECK (ends_at > starts_at), UNIQUE (starts_at)
      );
      CREATE INDEX slots_dates ON availability_slots(starts_at, ends_at);
      CREATE TABLE bookings (
        id serial PRIMARY KEY, user_id integer NOT NULL REFERENCES users(id),
        player_profile_id integer NOT NULL REFERENCES player_profiles(id),
        session_type_id integer NOT NULL REFERENCES session_types(id), slot_id integer NOT NULL REFERENCES availability_slots(id),
        title varchar(120) NOT NULL, price_cents integer NOT NULL CHECK (price_cents > 0),
        status varchar(24) NOT NULL CHECK (status IN ('pending_payment','confirmed','completed','cancelled','expired','paid_review')),
        hold_expires_at timestamptz NOT NULL, cancellation_reason text,
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE UNIQUE INDEX one_booking_per_slot ON bookings(slot_id) WHERE status IN ('pending_payment','confirmed','completed');
      CREATE INDEX bookings_owner ON bookings(user_id, created_at DESC);
      CREATE TABLE payments (
        id serial PRIMARY KEY, booking_id integer NOT NULL UNIQUE REFERENCES bookings(id),
        checkout_id varchar(255) UNIQUE, intent_id varchar(255), amount_cents integer NOT NULL CHECK (amount_cents > 0),
        currency varchar(3) NOT NULL DEFAULT 'eur', status varchar(30) NOT NULL DEFAULT 'pending'
          CHECK (status IN ('pending','paid','failed','expired','review','refund_required'))
      );
      CREATE TABLE processed_stripe_events (id varchar(255) PRIMARY KEY, type varchar(150) NOT NULL, processed_at timestamptz NOT NULL DEFAULT now());
      CREATE TABLE conversations (id serial PRIMARY KEY, client_id integer NOT NULL UNIQUE REFERENCES users(id));
      CREATE TABLE messages (
        id serial PRIMARY KEY, conversation_id integer NOT NULL REFERENCES conversations(id),
        author_id integer NOT NULL REFERENCES users(id), body text NOT NULL CHECK (length(body) BETWEEN 1 AND 4000),
        read_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX messages_conversation ON messages(conversation_id, id DESC);
      CREATE TABLE session_notes (
        id serial PRIMARY KEY, booking_id integer NOT NULL REFERENCES bookings(id), author_id integer NOT NULL REFERENCES users(id),
        body text NOT NULL, shared boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE TABLE site_contents (key varchar(100) PRIMARY KEY, body text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
      CREATE TABLE contact_requests (id serial PRIMARY KEY, name varchar(120) NOT NULL, email varchar(254) NOT NULL,
        body text NOT NULL, status varchar(20) NOT NULL DEFAULT 'new', created_at timestamptz NOT NULL DEFAULT now());
      CREATE TABLE password_reset_tokens (digest varchar(64) PRIMARY KEY, user_id integer NOT NULL REFERENCES users(id), expires_at timestamptz NOT NULL);
      CREATE INDEX reset_user ON password_reset_tokens(user_id);
      CREATE TABLE rate_limits (key varchar(64) PRIMARY KEY, hits integer NOT NULL, expires_at timestamptz NOT NULL);
      CREATE TABLE email_outbox (id serial PRIMARY KEY, recipient varchar(254) NOT NULL, subject varchar(200) NOT NULL,
        body text NOT NULL, sent_at timestamptz, created_at timestamptz NOT NULL DEFAULT now());
    `)
  }
  async down() {
    this.schema
      .raw(`DROP TABLE email_outbox, rate_limits, password_reset_tokens, contact_requests, site_contents,
      session_notes, messages, conversations, processed_stripe_events, payments, bookings, availability_slots,
      session_types, player_profiles; ALTER TABLE users DROP COLUMN role;`)
  }
}
