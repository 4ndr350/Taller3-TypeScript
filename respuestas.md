# Respuestas - Taller 3 TypeScript

## 1. ¿Qué ventaja tiene usar la clase Serie en lugar de objetos genéricos (any)?

Al definir la clase `Serie` con tipos específicos, TypeScript sabe exactamente qué propiedades tiene cada objeto y de qué tipo son. Esto permite detectar errores antes de ejecutar el programa. Por ejemplo, si se escribe mal el nombre de una propiedad como `serie.seasson`, el compilador avisa ahi mismo en lugar de fallar sin aviso en el navegador. Con `any`, esa protección desaparece.

------------------------------------------------

## 2. ¿Por qué usar `let` para el acumulador y `const` para el arreglo?

`const` se usa cuando el valor no va a cambiar. El arreglo de series solo se lee, nunca se reemplaza, entonces `const` es lo correcto. El acumulador de la suma sí cambia en cada vuelta del ciclo, por eso necesita `let`. Usar `const` ahí causaría un error de compilación.

------------------------------------------------

## 3. ¿Qué pasaría si se asigna `"cinco"` al atributo `seasons`?

`seasons` está definido como `number`. Si se pasa el texto `"cinco"` en `data.ts`, TypeScript mostraría un error de compilación:

```
Argument of type 'string' is not assignable to parameter of type 'number'.
```
.
