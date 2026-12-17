const inventarioLibros = [
{Titulo:"La odisea", Categoria:"Épico", Disponible:true, Autor:"Homero"},
{Titulo:"La Divina Comedia", Categoria:"Épico", Disponible:true, Autor:"Homero"},
{Titulo:"Las 48 Leyes del poder", Categoria:"Psicología", Disponible:false, Autor:"Robert Greene"}
];

inventarioLibros.push() = {Titulo:"La Biblia", Categoria:"Histórico", Disponible:true, Autor:"Varios"};

const librosDisponibles = inventarioLibros.filter(libro => libro.Disponible);
const [{ Titulo, Autor}] = librosDisponibles;
console.log(`¡Te recomendamos: ${Titulo} por ${Autor}`);