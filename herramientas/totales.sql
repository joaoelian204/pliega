-- Tabla del conteo anónimo (functions/api/cuenta.ts): un total por día, acción y figura.
CREATE TABLE IF NOT EXISTS totales (
  dia TEXT NOT NULL,
  que TEXT NOT NULL,
  figura TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, que, figura)
) WITHOUT ROWID;
