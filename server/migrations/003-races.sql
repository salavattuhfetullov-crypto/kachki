CREATE TABLE races (
  wid TEXT NOT NULL REFERENCES worlds(id), uid TEXT NOT NULL, slot INTEGER NOT NULL,
  stage INTEGER NOT NULL CHECK(stage BETWEEN 0 AND 8),
  seconds REAL NOT NULL, trace TEXT NOT NULL CHECK(json_valid(trace)),
  recorded INTEGER NOT NULL, PRIMARY KEY(wid,uid,slot,stage),
  FOREIGN KEY(uid,slot) REFERENCES profiles(uid,slot)
) STRICT;
CREATE INDEX races_by_time ON races(wid,stage,seconds);
