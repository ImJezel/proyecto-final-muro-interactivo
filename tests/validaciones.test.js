import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  validarUsuario, validarRegistro, validarPublicacion, correoDeUsuario, usuarioDeCorreo, MAX_CARACTERES,
} from '../src/utils/validaciones.js'
import { tiempoRelativo, iniciales, colorAvatar } from '../src/utils/formato.js'

test('validarUsuario acepta usuarios validos', () => {
  for (const u of ['jezel', 'carlos.m', 'laura_g', 'Jezel2025']) assert.equal(validarUsuario(u), null, u)
})

test('validarUsuario rechaza usuarios invalidos', () => {
  for (const u of ['', 'ab', 'con espacio', '.punto', 'guion_', 'a..b', 'ñandú', 'x'.repeat(21)]) {
    assert.ok(validarUsuario(u), u)
  }
})

test('correo sintetico ida y vuelta', () => {
  assert.equal(correoDeUsuario('  Jezel '), 'jezel@muro-jezel.web')
  assert.equal(usuarioDeCorreo('jezel@muro-jezel.web'), 'jezel')
})

test('validarRegistro devuelve solo los campos con error', () => {
  const ok = { usuario: 'jezel', nombre: 'Jezel', apellido: 'Pujols', clave: 'secreta1', confirmacion: 'secreta1' }
  assert.deepEqual(validarRegistro(ok), {})
  assert.deepEqual(Object.keys(validarRegistro({ ...ok, nombre: 'J', clave: '123', confirmacion: '1234' })).sort(),
    ['clave', 'confirmacion', 'nombre'])
  assert.equal(validarRegistro({ ...ok, apellido: 'Méndez Núñez' }).apellido, undefined)
})

test('validarPublicacion respeta el limite de caracteres', () => {
  assert.ok(validarPublicacion('   '))
  assert.equal(validarPublicacion('Hola ITLA'), null)
  assert.equal(validarPublicacion('a'.repeat(MAX_CARACTERES)), null)
  assert.ok(validarPublicacion('a'.repeat(MAX_CARACTERES + 1)))
})

test('tiempoRelativo en espanol', () => {
  const ahora = Date.UTC(2026, 0, 10, 12, 0, 0)
  assert.equal(tiempoRelativo(ahora - 10_000, ahora), 'justo ahora')
  assert.equal(tiempoRelativo(ahora - 5 * 60_000, ahora), 'hace 5 min')
  assert.equal(tiempoRelativo(ahora - 86_400_000, ahora), 'ayer')
  assert.equal(tiempoRelativo(null, ahora), 'justo ahora')
})

test('iniciales y color de avatar', () => {
  assert.equal(iniciales('Jezel Pujols'), 'JP')
  assert.equal(iniciales('laura'), 'L')
  assert.equal(iniciales(''), '?')
  assert.equal(colorAvatar('jezel'), colorAvatar('jezel'))
})
