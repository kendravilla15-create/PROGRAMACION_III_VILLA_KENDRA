const numeros:number[] = [1,2,3,4,5];
console.log("Arreglo de números:", numeros);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log("Arreglo de nombres:", nombres);

const booleanos:boolean[] = [true, false, true];
console.log("Arreglo de booleanos:", booleanos);

//acediendo a un elemento del arreglo
console.log("Primer número del arreglo:", numeros[0]);
console.log("Segundo nombre del arreglo:", nombres[1]);
console.log("Primer valor booleano del arreglo:", booleanos[0]);

//modificando un elemento del arreglo
numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);

//incluir un nuevo elemento al arreglo
nombres.push("Ana");
console.log("Arreglo de nombres modificado:", nombres);

//eliminar un elemento del arreglo
booleanos.pop();
console.log("Arreglo de booleanos modificado:", booleanos);

//longitud del arreglo
console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de nombres:", nombres.length);
console.log("Longitud del arreglo de booleanos:", booleanos.length);

type producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

const producto1:producto = {
    id: 1,
    nombre: "Laptop",
    precio: 1000,
    disponible: true
};
console.log("Producto 1:", producto1);

const producto2:producto = {
    id: 2,
    nombre: "Mouse",
    precio: 50,
    disponible: false
};
console.log("Producto 2:", producto2);

const producto3:producto = {
    id: 3,
    nombre: "Teclado",
    precio: 100,
    disponible: true
};
console.log("Producto 3:", producto3);

const productos:producto[] = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);

const catalogo:producto[] = [
    { id: 1, nombre: "Laptop", precio: 1000, disponible: true },
    { id: 2, nombre: "Mouse", precio: 50, disponible: false },
    { id: 3, nombre: "Teclado", precio: 100, disponible: true }
];
console.log("Catálogo de productos:", catalogo); 

if (catalogo.length > 0) {
    console.log("primer prodcuto del catalogo:", catalogo[0]);
    console.log("nombre del segundo producto:", catalogo[1].nombre);
    console.log("precio del tercer producto:", catalogo[2].precio);
} else {
    console.log("El catálogo de productos está vacío.");
}


//filtrando productos disponibles
const productosDisponibles = productos.filter(producto => producto.disponible);
console.log("Productos disponibles:", productosDisponibles);

//mapeando los nombres de los productos
const nombresProductos = productos.map(producto => producto.nombre);
console.log("Nombres de los productos:", nombresProductos);
