/**
 * Calcula el descuento mayorista de un pedido.
 *
 * La regla de negocio aplica un 10 % desde las 10 unidades inclusive.
 */
export function calcularDescuento(cantidad: number): number {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new RangeError('La cantidad debe ser un entero positivo');
  }

  return cantidad >= 10 ? 0.1 : 0;
}
