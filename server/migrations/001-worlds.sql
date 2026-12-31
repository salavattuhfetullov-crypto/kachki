-- All timestamps in this database are Unix milliseconds. No credentials in profiles.
CREATE TABLE users (
  id TEXT PRIMARY KEY, login TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
  salt BLOB NOT NULL, digest BLOB NOT NULL, created INTEGER NOT NULL,
  last_slot INTEGER NOT NULL DEFAULT 0 CHECK(last_slot IN (0,1))
) STRICT;
CREATE TABLE sessions (
  sid TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(id),
  slot INTEGER NOT NULL CHECK(slot IN (0,1)), expires INTEGER NOT NULL
) STRICT;
CREATE INDEX sessions_expire ON sessions(expires);
CREATE TABLE profiles (
  uid TEXT NOT NULL REFERENCES users(id), slot INTEGER NOT NULL CHECK(slot IN (0,1)),
  version INTEGER NOT NULL DEFAULT 0 CHECK(version >= 0),
  body TEXT NOT NULL CHECK(json_valid(body)), updated INTEGER NOT NULL,
  training_credit REAL NOT NULL DEFAULT 30, last_training INTEGER NOT NULL,
  PRIMARY KEY(uid,slot)
) STRICT;
CREATE TABLE imports (
  uid TEXT PRIMARY KEY REFERENCES users(id), imported_at INTEGER NOT NULL,
  backup TEXT NOT NULL CHECK(json_valid(backup))
) STRICT;
CREATE TABLE worlds (
  id TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES users(id),
  name TEXT NOT NULL, code TEXT NOT NULL UNIQUE, privacy TEXT NOT NULL CHECK(privacy IN ('invite','private')),
  version INTEGER NOT NULL, created INTEGER NOT NULL,
  hall TEXT NOT NULL CHECK(json_valid(hall)), boss TEXT NOT NULL CHECK(json_valid(boss)),
  relay TEXT NOT NULL CHECK(json_valid(relay))
) STRICT;
CREATE TABLE members (
  wid TEXT NOT NULL REFERENCES worlds(id), uid TEXT NOT NULL REFERENCES users(id),
  seat INTEGER NOT NULL CHECK(seat BETWEEN 0 AND 2),
  slot INTEGER NOT NULL, joined INTEGER NOT NULL, visited INTEGER NOT NULL,
  PRIMARY KEY(wid,uid), UNIQUE(wid,seat), FOREIGN KEY(uid,slot) REFERENCES profiles(uid,slot)
) STRICT;
CREATE INDEX memberships ON members(uid,visited DESC);
CREATE TABLE checkpoints (
  wid TEXT NOT NULL REFERENCES worlds(id), uid TEXT NOT NULL, slot INTEGER NOT NULL,
  stage INTEGER NOT NULL DEFAULT 0, flag INTEGER NOT NULL DEFAULT 0,
  best REAL NOT NULL DEFAULT 0, trace TEXT NOT NULL DEFAULT '[]' CHECK(json_valid(trace)),
  PRIMARY KEY(wid,uid,slot), FOREIGN KEY(uid,slot) REFERENCES profiles(uid,slot)
) STRICT;
CREATE TABLE journal (
  seq INTEGER PRIMARY KEY, wid TEXT NOT NULL REFERENCES worlds(id),
  uid TEXT NOT NULL REFERENCES users(id), at INTEGER NOT NULL, text TEXT NOT NULL
) STRICT;
CREATE INDEX journal_recent ON journal(wid,seq DESC);
-- Store a small stable operation reference rather than a second full save every frame.
CREATE TABLE operations (
  uid TEXT NOT NULL REFERENCES users(id), op TEXT NOT NULL, action TEXT NOT NULL,
  fingerprint TEXT NOT NULL, result TEXT NOT NULL CHECK(json_valid(result)), created INTEGER NOT NULL,
  PRIMARY KEY(uid,op)
) STRICT;
CREATE TABLE rewards (
  uid TEXT NOT NULL, slot INTEGER NOT NULL, source TEXT NOT NULL,
  value INTEGER NOT NULL, at INTEGER NOT NULL,
  PRIMARY KEY(uid,slot,source), FOREIGN KEY(uid,slot) REFERENCES profiles(uid,slot)
) STRICT;
