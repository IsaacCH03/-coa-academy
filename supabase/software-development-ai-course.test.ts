import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const sql = readFileSync(join(process.cwd(), 'supabase/migrations/20261127000000_add_software_development_with_ai_course.sql'), 'utf8')

describe('migración del curso Desarrollo de Software con IA', () => {
  it('registra un curso publicado de grupos en vivo con slug estable', () => {
    expect(sql).toContain("'desarrollo-de-software-con-ia'")
    expect(sql).toMatch(/'published',\s*'live_group'/)
  })

  it('es idempotente y no crea tablas ni modifica seguridad', () => {
    expect(sql).toMatch(/on conflict \(slug\) do update/i)
    expect(sql).not.toMatch(/create table|drop table|create policy|drop policy|alter table|storage\./i)
  })
})
