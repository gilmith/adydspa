import { Observable } from 'rxjs';

/**
 * Crea una nueva Observable desde un valor y una función de error.
 * @param value - El valor a emitir.
 * @param onError - Función opcional que recibe el error.
 */
export function createObservable<T>(value: T, onError?: (error: Error) => void): Observable<T> {
  return new Observable<T>((observer) => {
    try {
      observer.next(value);
      observer.complete();
    } catch (error) {
      if (onError) {
        onError(error as Error);
      }
      observer.error(error as Error);
    }
  });
}

/**
 * Limpia un string eliminando espacios en blanco al inicio y al final.
 * @param str - El string a limpiar.
 */
export function trimString(str: string): string {
  return str.trim();
}

/**
 * Valida que un número sea finito.
 * @param num - El número a validar.
 */
export function isFiniteNumber(num: number): boolean {
  return Number.isFinite(num);
}

/**
 * Valida que un objeto tenga una propiedad específica.
 * @param obj - El objeto a validar.
 * @param key - La propiedad que debe existir.
 */
export function hasProperty<T extends object>(obj: T, key: PropertyKey): boolean {
  return key in obj;
}

/**
 * Convierte una fecha en string (o undefined) a objeto Date.
 * Si la fecha es undefined o vacía, retorna la fecha actual.
 * @param lastUpdate - La fecha en formato string ISO.
 */
export function getLastUpdate(lastUpdate: string | undefined): Date {
  if (lastUpdate) {
    return new Date(lastUpdate);
  }
  return new Date();
}
