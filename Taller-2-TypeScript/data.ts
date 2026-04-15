export class serie{
    id:number;
    nombre:string;
    canal:string;
    temporadas:number;
    detalle:string;
    img:string;
    static idconstante= 0;
    

    constructor(nombre:string, canal:string, temporadas:number, img:string, detalle:string){
        this.id = serie.idconstante;
        serie.idconstante++;
        this.nombre = nombre;
        this.canal = canal;
        this.temporadas = temporadas;
        this.img = img;
        this.detalle = detalle;
    }
}

export const series = [
    new serie('El increible mundo de gumball', 'Cartoon Network', 2, './gumball.jpg', 'El Increíble Mundo de Gumball es una serie animada de Cartoon Network (2011) que destaca por su humor caótico, surrealista y meta-referencial. Sigue las desaventuras de Gumball Watterson, un gato azul de 12 años, y su hermano adoptivo Darwin, un pez con patas, en la ciudad de Elmore. La serie es famosa por mezclar animación 2D, 3D, stop-motion y fondos de acción real'),
    new serie('Avatar la leyenda de Aang', 'Nickelodeon', 1,'./avatar.webp', 'Avatar: La Leyenda de Aang (2005-2008) es una aclamada serie animada de fantasía épica ambientada en un mundo asiático desgarrado por la guerra. Sigue a Aang, un niño de 12 años (112 cronológicos) y último Maestro Aire, quien debe dominar los cuatro elementos (agua, tierra, fuego, aire) para traer paz y derrotar a la Nación del Fuego.'),
    new serie('Attack on titan', 'Mappa', 5, './shingeki.webp','Desde que 100 años atrás los titanes apareciesen de la nada y llevasen a la humanidad al borde de la extinción, la población vive encerrada en ciudades rodeadas de enormes muros llamados Maria, Rose y Sina, con el fin de protegerse de la aparición de nuevos titanes. Ese es el día a día de Eren Jaeger, un joven que sueña con el poder estar fuera de los muros, fastidiado del conformismo con el que la humanidad vive encerrada como si fuese ganado.'),
    new serie('Kick Buttowsky', 'Disney', 3, './kick.jpg', 'Kick Buttowski es un niño de 10 a 12 años, intrépido y de baja estatura, protagonista de la serie Kick Buttowski: Suburban Daredevil. Su objetivo es convertirse en el doble de riesgo más extremo del mundo. Reconocible por su casco blanco con raya roja y traje blanco, Kick adora el peligro, el skate y la adrenalina, enfrentando retos sin miedo junto a su amigo Gunther')
]




