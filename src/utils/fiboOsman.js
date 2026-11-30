//funcion del codigo fibonacci

export function fibonacci(num) {
  const fib = [0, 1]

  for (let i = 2; i <= num; i++) {
    fib[i] = fib[i - 1] + fib[i - 2]
  }

  return fib[num]
}

// devuelve el valor de la posicion del codigo fibonacci

//console.log(fibonacci(10)) -> 55