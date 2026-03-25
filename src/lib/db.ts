import Database from '@tauri-apps/plugin-sql'

let _db: Database | null = null

export async function getDb(): Promise<Database> {
    if (_db) return _db
    _db = await Database.load('sqlite:modelo130.db')
    await migrate(_db)
    return _db
}

async function migrate(db: Database): Promise<void> {
    await db.execute(`
        CREATE TABLE IF NOT EXISTS settings (
            key   TEXT PRIMARY KEY,
            value TEXT
        )
    `)

    await db.execute(`
        CREATE TABLE IF NOT EXISTS modelos_130 (
            id                      INTEGER PRIMARY KEY AUTOINCREMENT,
            year                    INTEGER NOT NULL,
            trimestre               INTEGER NOT NULL CHECK(trimestre IN (1,2,3,4)),
            -- Apartado I (acumulados desde 1 enero)
            c01                     REAL NOT NULL DEFAULT 0,
            c02                     REAL NOT NULL DEFAULT 0,
            c06                     REAL NOT NULL DEFAULT 0,
            -- Apartado II (solo del trimestre)
            c08                     REAL NOT NULL DEFAULT 0,
            c10                     REAL NOT NULL DEFAULT 0,
            -- Apartado III (manual)
            c13                     REAL NOT NULL DEFAULT 0,
            c15                     REAL NOT NULL DEFAULT 0,
            c16                     REAL NOT NULL DEFAULT 0,
            c18                     REAL NOT NULL DEFAULT 0,
            -- Opciones
            ceuta_melilla           INTEGER NOT NULL DEFAULT 0,
            complementaria          INTEGER NOT NULL DEFAULT 0,
            num_justificante_anterior TEXT,
            -- Metadatos
            created_at              TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at              TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(year, trimestre)
        )
    `)
}

// ─── Settings ────────────────────────────────────────────────────────────────

export async function getSetting(key: string): Promise<string | null> {
    const db = await getDb()
    const rows = await db.select<{ value: string }[]>(
        'SELECT value FROM settings WHERE key = ?',
        [key]
    )
    return rows.length > 0 ? rows[0].value : null
}

export async function setSetting(key: string, value: string): Promise<void> {
    const db = await getDb()
    await db.execute(
        'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
        [key, value]
    )
}

export async function getAllSettings(): Promise<Record<string, string>> {
    const db = await getDb()
    const rows = await db.select<{ key: string; value: string }[]>(
        'SELECT key, value FROM settings'
    )
    return Object.fromEntries(rows.map((r) => [r.key, r.value]))
}

// ─── Modelos 130 ─────────────────────────────────────────────────────────────

export interface Modelo130Row {
    id: number
    year: number
    trimestre: 1 | 2 | 3 | 4
    c01: number
    c02: number
    c06: number
    c08: number
    c10: number
    c13: number
    c15: number
    c16: number
    c18: number
    ceuta_melilla: number
    complementaria: number
    num_justificante_anterior: string | null
    created_at: string
    updated_at: string
}

export async function getAllModelos(): Promise<Modelo130Row[]> {
    const db = await getDb()
    return db.select<Modelo130Row[]>(
        'SELECT * FROM modelos_130 ORDER BY year DESC, trimestre DESC'
    )
}

export async function getModelo(id: number): Promise<Modelo130Row | null> {
    const db = await getDb()
    const rows = await db.select<Modelo130Row[]>(
        'SELECT * FROM modelos_130 WHERE id = ?',
        [id]
    )
    return rows.length > 0 ? rows[0] : null
}

export async function getModeloByPeriod(
    year: number,
    trimestre: number
): Promise<Modelo130Row | null> {
    const db = await getDb()
    const rows = await db.select<Modelo130Row[]>(
        'SELECT * FROM modelos_130 WHERE year = ? AND trimestre = ?',
        [year, trimestre]
    )
    return rows.length > 0 ? rows[0] : null
}

/** Returns all prior trimesters of the same year (trimestre < given) */
export async function getPriorTrimestresDelAnio(
    year: number,
    trimestre: number
): Promise<Modelo130Row[]> {
    const db = await getDb()
    return db.select<Modelo130Row[]>(
        'SELECT * FROM modelos_130 WHERE year = ? AND trimestre < ? ORDER BY trimestre ASC',
        [year, trimestre]
    )
}

export type Modelo130Input = Omit<
    Modelo130Row,
    'id' | 'created_at' | 'updated_at'
>

export async function createModelo(data: Modelo130Input): Promise<number> {
    const db = await getDb()
    const result = await db.execute(
        `INSERT INTO modelos_130
            (year, trimestre, c01, c02, c06, c08, c10, c13, c15, c16, c18,
             ceuta_melilla, complementaria, num_justificante_anterior)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            data.year,
            data.trimestre,
            data.c01,
            data.c02,
            data.c06,
            data.c08,
            data.c10,
            data.c13,
            data.c15,
            data.c16,
            data.c18,
            data.ceuta_melilla,
            data.complementaria,
            data.num_justificante_anterior ?? null
        ]
    )
    return result.lastInsertId as number
}

export async function updateModelo(
    id: number,
    data: Modelo130Input
): Promise<void> {
    const db = await getDb()
    await db.execute(
        `UPDATE modelos_130 SET
            year = ?, trimestre = ?,
            c01 = ?, c02 = ?, c06 = ?,
            c08 = ?, c10 = ?,
            c13 = ?, c15 = ?, c16 = ?, c18 = ?,
            ceuta_melilla = ?, complementaria = ?,
            num_justificante_anterior = ?,
            updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
            data.year,
            data.trimestre,
            data.c01,
            data.c02,
            data.c06,
            data.c08,
            data.c10,
            data.c13,
            data.c15,
            data.c16,
            data.c18,
            data.ceuta_melilla,
            data.complementaria,
            data.num_justificante_anterior ?? null,
            id
        ]
    )
}

export async function deleteModelo(id: number): Promise<void> {
    const db = await getDb()
    await db.execute('DELETE FROM modelos_130 WHERE id = ?', [id])
}
