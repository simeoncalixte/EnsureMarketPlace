-- AIN-622 fixture: a separate Network database (plain SQL, like EnsuredNetwork/backend/migrations).
CREATE TABLE IF NOT EXISTS fixture_network_profiles (
  actor text PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('person','organization')),
  external_id text NOT NULL,
  UNIQUE (kind, external_id)
);
CREATE TABLE IF NOT EXISTS fixture_network_intros (
  id uuid PRIMARY KEY,
  sender text NOT NULL REFERENCES fixture_network_profiles(actor),
  recipient text NOT NULL REFERENCES fixture_network_profiles(actor),
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','accepted')),
  CHECK (sender <> recipient)
);
CREATE UNIQUE INDEX IF NOT EXISTS fixture_network_pending_pair
  ON fixture_network_intros (LEAST(sender, recipient), GREATEST(sender, recipient)) WHERE state = 'pending';
