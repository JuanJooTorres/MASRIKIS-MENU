/* ==========================================================
   MENÚ Y PRECIOS DE MASS RIKI’S
   Este es el único archivo que editas para cambiar platos y precios.
   - "Del día": agrega aquí los platos de hoy.
   - precio: null  -> muestra el texto de TEXTO_SIN_PRECIO.
   - agotado: true -> el plato aparece como "Agotado hoy".
   ========================================================== */
const TEXTO_SIN_PRECIO = "Precio por definir";
const MENU = [
  /* Lo que cambia cada día: agrega aquí los platos de hoy, por ejemplo
     { nombre: "Sopa de pasta", desc: "Con papa", precio: 4000 }
     Si no sabes el precio todavía, deja precio: null */
  { categoria: "Del día", items: [] },
  { categoria: "Proteínas", items: [
    { nombre: "Pechuga", precio: null },
    { nombre: "Carne asada", precio: null },
    { nombre: "Pollo dorado", precio: null }
  ]},
  { categoria: "Acompañantes", items: [
    { nombre: "Pasta", precio: null },
    { nombre: "Huevo", precio: null },
    { nombre: "Tajadas de plátano", precio: null },
    { nombre: "Patacón", precio: null },
    { nombre: "Papas francesas", precio: null }
  ]},
  { categoria: "Postres", items: [
    { nombre: "Postre personal", precio: 4500 }
  ]},
  { categoria: "Entradas", items: [
    { nombre: "Chorizo antioqueño", precio: 7000 },
    { nombre: "Chicharrón tradicional", precio: 11000 },
    { nombre: "Chicharrón BBQ", precio: 12500 },
    { nombre: "Coctel de chicharrón con zumo de limón", precio: 13500 },
    { nombre: "Patacones con hogao", precio: 7000 },
    { nombre: "Patacones al gratín", precio: 9000 },
    { nombre: "Patacón mixto", precio: 10000 },
    { nombre: "Camarones al ajillo", precio: 15000 },
    { nombre: "Empanada antioqueña", precio: 3500 },
    { nombre: "Combo paisa", precio: 10000 }
  ]},
  { categoria: "Pollo", nota: "Cada plato viene con 3 acompañamientos.", items: [
    { nombre: "Arroz con pollo", precio: 31700 },
    { nombre: "Pechuga de pollo a la plancha", precio: 34000 },
    { nombre: "Pechuga de pollo en salsa de piña y champiñones", precio: 37500 },
    { nombre: "Cordon bleu", precio: 41200 },
    { nombre: "Pollo al ajillo", precio: 35300 },
    { nombre: "Pollo a la parmesana", precio: 35300 },
    { nombre: "Suprema de pollo en salsa miel mostaza", precio: 37700 }
  ]},
  { categoria: "Carnes", nota: "Cada plato viene con 3 acompañamientos.", items: [
    { nombre: "Lomo de res a la plancha", precio: 42400 },
    { nombre: "Lomo de res gratinado", precio: 44700 },
    { nombre: "Lomo en bistec", precio: 44700 },
    { nombre: "Bistec a caballo", precio: 47000 },
    { nombre: "Medallones de lomo a la plancha", precio: 44700 },
    { nombre: "Medallones de lomo en salsa de vino tinto", precio: 47000 },
    { nombre: "Medallones al gratín", precio: 45900 },
    { nombre: "Churrasco", precio: 45900 },
    { nombre: "Churrasco al gratín", precio: 47000 },
    { nombre: "Parrilla mixta", precio: 42400 },
    { nombre: "Filet mignon", precio: 49500 },
    { nombre: "Sobrebarriga a la plancha", precio: 40000 },
    { nombre: "Sobrebarriga en salsa", precio: 42400 },
    { nombre: "Lomo de cerdo a la plancha", precio: 40000 }
  ]},
  { categoria: "Pescados y mariscos", nota: "Cada plato viene con 3 acompañamientos.", items: [
    { nombre: "Filete de róbalo a la plancha", precio: 41400 },
    { nombre: "Filete de róbalo a la crema con camarones", precio: 45900 },
    { nombre: "Filete de róbalo en salsa de maracuyá", precio: 42400 },
    { nombre: "Cazuela de mariscos", precio: 44900 },
    { nombre: "Salmón en salsa especial", precio: 49900 },
    { nombre: "Bagre a la plancha", precio: 33900 },
    { nombre: "Bagre en salsa", precio: 35500 },
    { nombre: "Mojarra frita", precio: 37900 },
    { nombre: "Mojarra en salsa", precio: 38900 }
  ]},
  /* Solo se muestra sábados y domingos de 8:00 a 11:00. Para probarlo otro día, borra la línea "horario". */
  { categoria: "Desayunos", nota: "Sábados y domingos de 8:00 a. m. a 11:00 a. m.", horario: { dias: [0, 6], desde: 8, hasta: 11 }, items: [
    { nombre: "Caldo de costilla con arepa", precio: 10500 },
    { nombre: "Consomé de pollo con alitas", precio: 10500 },
    { nombre: "Desayuno criollo", desc: "Huevos, arepa, chocolate, aguapanela o café y jugo", precio: 15500 },
    { nombre: "Desayuno Mass Riki's", desc: "Calentado de frijoles, aguapanela, huevo, chorizo, chicharrón, tajadas y arepa", precio: 19500 },
    { nombre: "Omelette ranchero", desc: "Maíz, cebolla, tomate, tocineta, queso, salchicha, jamón", precio: 11500 },
    { nombre: "Omelette al gusto", desc: "3 ingredientes", precio: 10000 },
    { nombre: "Chocolate con arepa y queso", precio: 9500 },
    { nombre: "Aguapanela con arepa y queso", precio: 7500 },
    { nombre: "Huevos al gusto", precio: 5000 },
    { nombre: "Combo #1", desc: "Caldo de carne + huevos al gusto + arepa antioqueña con queso + bebida caliente", precio: 21000 },
    { nombre: "Combo #2", desc: "Caldo de papa + carne en bistec + patacón + arroz + bebida fría", precio: 21000 }
  ]}
];
/* Bebidas fijas: casi nunca las cambias. */
const AZ = [{ etiqueta: "con azúcar" }, { etiqueta: "sin azúcar" }];
const GAS = [{ etiqueta: "Coca-Cola" }, { etiqueta: "Coca-Cola Zero" }];
const BEBIDAS = { categoria: "Bebidas", items: [
  { nombre: "Mazamorra antioqueña", precio: 5000 },
  { nombre: "Limonada natural pequeña", precio: 2500, variantes: AZ },
  { nombre: "Limonada natural grande", precio: 3500, variantes: AZ },
  { nombre: "Jugo natural pequeño", desc: "Sabor del día", precio: 2500, variantes: AZ },
  { nombre: "Jugo natural grande", desc: "Sabor del día", precio: 3500, variantes: AZ },
  { nombre: "Avena pequeña", precio: 2500, variantes: AZ },
  { nombre: "Avena grande", precio: 3500, variantes: AZ },
  { nombre: "Gaseosa pequeña", precio: 3000, variantes: GAS },
  { nombre: "Gaseosa grande", precio: 4000, variantes: GAS },
  { nombre: "Cerveza nacional", precio: 5000 },
  { nombre: "Cerveza importada", precio: 8000 },
  { nombre: "Aguardiente antioqueño media", precio: 49000 },
  { nombre: "Aguardiente antioqueño botella", precio: 79000 },
  { nombre: "Refajo andino", precio: 4000 }
]};
