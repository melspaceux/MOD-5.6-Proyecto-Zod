const { z } = window.Zod;

const numeroSchema = z.number().positive();
console.log(numeroSchema.safeParse(10));
console.log(numeroSchema.safeParse(-5));

const productoSchema = z.object({
    id: z.number().int(),
    nombre: z.string(),
    precio: z.number().min(0.01),
    categoria: z.enum(["comida", "limpieza", "hogar"])
});

const prodValido = {
    id: 1,
    nombre: "Manzana",
    precio: 0.50,
    categoria: "comida"
};

console.log("Producto:", productoSchema.safeParse(prodValido));

const tagsSchema = z.array(z.string()).min(1);
console.log("Tags:", tagsSchema.safeParse(["nuevo", "oferta"]));
