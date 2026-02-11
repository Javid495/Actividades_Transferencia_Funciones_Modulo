// Sistema de cálculo académico
// Crea un programa modularizado que permita registrar el nombre y tres notas de un
// estudiante.
// Debe cumplir con las siguientes funciones:
// • Una función para calcular el promedio.
// • Una función para determinar si aprueba o reprueba.
// • Una función principal que muestre el mensaje final con nombre y resultado.
// Aplica retorno de valores y estructuras condicionales.

import PromptSync from "prompt-sync";
const prompt = PromptSync();

// Función para poder calcular el promedio
function calcularPromedio(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
}

// Función que determina si aprobo o no 
function determinarEstado(promedio) {
    if (promedio >= 3.0) {
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}

// Funcion que muestra los resultados
function mostrarResultado(nombre, promedio, estado) {
    console.log("\n--- Reporte Academico ---");
    console.log("Estudiante: " + nombre);
    console.log("Promedio obtenido: " + promedio.toFixed(2));
    console.log("Estado final: " + estado);
}

// Se solicita y almacena el nombre del estudiante
const nombreEstudiante = prompt("Ingrese el nombre del estudiante: ");

// Se solicitan las notas del estudiante
const nota1 = Number(prompt("Ingrese la nota 1: "));
const nota2 = Number(prompt("Ingrese la nota 2: "));
const nota3 = Number(prompt("Ingrese la nota 3: "));

//Verificamos si los datos son de tipo numerico 
if (typeof nota1 === ("number") && typeof nota2 === ("number") && typeof (nota3) === "number"){
    
    //Lamamos las funciones
    const promedioFinal = calcularPromedio(nota1, nota2, nota3);
    const estadoFinal = determinarEstado(promedioFinal);

    //Mostramos el resultado al usuario
    mostrarResultado(nombreEstudiante, promedioFinal, estadoFinal);

} 

else {
    console.log("Error: Todos los datos de las notas deben ser numericos.");
}