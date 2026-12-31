-- Retired IDs remain in the ledger. A consumed or given copy cannot be reimported by saving old state.
CREATE TABLE copies (
  id TEXT PRIMARY KEY, uid TEXT NOT NULL, slot INTEGER NOT NULL, created INTEGER NOT NULL,
  species INTEGER NOT NULL CHECK(species BETWEEN 1 AND 48),
  shiny INTEGER NOT NULL CHECK(shiny IN (0,1)),
  level INTEGER NOT NULL CHECK(level BETWEEN 1 AND 100),
  locked INTEGER NOT NULL CHECK(locked IN (0,1)),
  retired INTEGER NOT NULL DEFAULT 0 CHECK(retired IN (0,1)),
  FOREIGN KEY(uid,slot) REFERENCES profiles(uid,slot)
) STRICT;
CREATE INDEX copies_by_player ON copies(uid,slot,retired);
CREATE TABLE gifts (
  id TEXT PRIMARY KEY, receipt TEXT NOT NULL UNIQUE, wid TEXT NOT NULL REFERENCES worlds(id),
  pet_id TEXT NOT NULL REFERENCES copies(id), pet TEXT NOT NULL CHECK(json_valid(pet)),
  sender TEXT NOT NULL, sender_slot INTEGER NOT NULL,
  recipient TEXT NOT NULL, recipient_slot INTEGER NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('pending','accepted','declined','cancelled','expired')),
  created INTEGER NOT NULL, expires INTEGER NOT NULL, closed INTEGER,
  FOREIGN KEY(sender,sender_slot) REFERENCES profiles(uid,slot),
  FOREIGN KEY(recipient,recipient_slot) REFERENCES profiles(uid,slot),
  CHECK(sender != recipient),
  CHECK((status='pending' AND closed IS NULL) OR (status!='pending' AND closed IS NOT NULL))
) STRICT;
-- A partial unique index makes reservation exclusive, even across concurrent sessions.
CREATE UNIQUE INDEX one_offer_per_copy ON gifts(pet_id) WHERE status='pending';
CREATE INDEX gift_sender ON gifts(sender,created DESC);
CREATE INDEX gift_recipient ON gifts(recipient,created DESC);
CREATE INDEX gift_expiry ON gifts(expires) WHERE status='pending';
