import { useState } from 'react';
import { COLOR_TEXT, COLOR_ACCENT, COLOR_BUTTON, COLOR_SECONDARY, COLOR_PRIMARY } from '../constants'
import ArrowLeftIcon from '../components/ArrowLeftIcon';
import Card from '../components/Card';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Input from '../components/Input';
import MenuIcon from '../components/MenuIcon';
import UserIcon from '../components/UserIcon';
import Tarta from '../icons/tarta.jpg';
import Pollo from '../icons/polloensalada.jpg';
import Fideos from '../icons/fideos.jpg';
import Caesar from '../icons/caesar.jpg';
import Risoto from '../icons/risoto.jpg';
import Wok from '../icons/wok.jpg';
import Peceto from '../icons/peceto.jpg';
import Wrap from '../icons/wrap.jpg';
import Sanguchito from '../icons/sangbondiola.jpg';
import Tacos from '../icons/tacos.jpg';


const RecipesScreen = ({ setPage, setSelectedRecipe }) => {
  const [recipes, setRecipes] = useState(MOCK_RECIPES);

  // Nueva función para manejar el clic en una receta
  const handleRecipeClick = (recipe) => {
    // Almacenamos la receta seleccionada en el estado del componente App
    setSelectedRecipe(recipe); 
    // Navegamos a la pantalla de detalle
    setPage('recipeDetail'); 
  };

  return (
    <div className="flex-grow p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold title mb-6 text-center">Recetas Disponibles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {recipes.map((recipe) => (
          // El cursor es 'cursor-pointer' y se añade el onClick para simular la acción.
          <Card 
            key={recipe.id} 
            className="flex items-center p-4 cursor-pointer" 
            onClick={() => handleRecipeClick(recipe)} // Pasamos el objeto de la receta completa
          >
            <span className="text-4xl mr-4">{recipe.image}</span>
            <span className="text-lg font-semibold">{recipe.name}</span>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center">
        <p className={`${COLOR_ACCENT} text-lg font-medium`}>Ingredientes reemplazables y opcionales</p>
        <button onClick={() => setPage('home')} className={`mt-4 py-2 px-6 rounded-full ${COLOR_BUTTON}`}>Volver a Inicio</button>
      </div>
    </div>
  );
};

export default RecipesScreen;

const MOCK_RECIPES = [
  { 
    id: 1, 
    name: 'Tarta', 
    image: '🥧',
    img: Tarta,
    ingredients: [
      '1 taza de harina de trigo o premezcla (Sin Tacc) ',
      '1/2 taza de leche descremada o agua',
      '4 huevos grandes',
      '1 cucharada de aceite de oliva o de girasol',
      'Sal, pimienta y nuez moscada',
      'Relleno de vegetales a elección (espinaca, calabaza, acelga, brócoli)',
      'Queso rallado bajo en grasa',
    ],
    steps: [
      'Preparar la masa: mezclar la harina, la leche (o agua), el aceite, una pizca de sal y pimienta. Amasar ligeramente y dejar reposar 30 minutos.',
      'Cocinar el relleno: saltear los vegetales elegidos hasta que estén tiernos. Dejar enfriar.',
      'Preparar el ligue: en un bol, batir los dos huevos con sal, pimienta y nuez moscada. Añadir los vegetales cocidos y el queso rallado si se utiliza.',
      'Armado: Estirar la masa y colocarla en un molde para tarta. Verter la mezcla de ligue y relleno sobre la masa.',
      'Horneado: Llevar a horno precalentado a 180°C durante 30-40 minutos o hasta que la masa esté dorada.',
    ]
  },

  { id: 2, 
    name: 'Wok', 
    image: '🍜', 
    img: Wok,
    ingredients: [
      '2 zanahorias', 
      '1 brocoli', 
      '1 pimieto rojo',
      '1 pimineto verde',
      '1/4 de repollo',
      '200g de brotes de soja',
      '20cc de salsa de soja',
      '1/2 de semillas de sésamo',
      '1 berenjena',
      '2 cdas de provenzal',
      '2 cdas de aceite de girasol',
      'sal y pimienta' 
    ], 
    steps: [
      'Lavar los vegetales y pelar las zanahorias.', 
      'Cortar las verduras en tiras finas.', 
      'En un wok con aceite cocinar los vegetales a fuego fuerte durante 10 minutos, no olvidar revolver los vegetales para que no se peguen ni quemen',
      'Agregar la salsa de soja, salpimentar y cocinar por 5 minutos más.',
      'Servir y espolvorear con semillas de sésamo.',
    ], 
  },
    
  { id: 3, 
    name: 'Pollo con Ensalada', 
    image: '🍗🥗', 
    img: Pollo,
    ingredients: [
      'Pechuga de pollo',
      'Lechuga',
      'Tomate',
      'Sal',
      'Aceite de girasol',
      'Pimiento rojo',
      'Cebolla', 
      'Vinagre de manzana (opcional)',
      'Orégano'
    ],
    steps: [
      'Trozear el pollo',
      'Cortar el pimiento rojo y la cebolla en cubitos',
      'Colocarlo en la cacerola con aceite',
      'Mezclarlo, agregarle sal y dejarlo cocinar', 
      'Una vez listo el pollo, lavar y cortar las verduras',
      'Por último, armar la ensalada y colocarle sal, orégano y vinagre de manzana o aceite si desea'
    ]
  },
  
  { id: 4, 
    name: 'Peceto con Verduras', 
    image: '🥩🥦', 
    img: Peceto,
    ingredients: [
      'Peceto',
      'Cebolla',
      'Diente de ajo',
      'Zanahoria',
      'Morrón',
      '2 cucharadas soperas de mostaza'
    ],
    steps: [
      'Lava, pela y corta las verduras para ponerlas dentro de papel aluminio sobre una asadera apta para horno, forma un colchón sobre el que cocinaras la carne', 
      'Unta la carne con mostaza y hacele cortes para agregar los dientes de ajo y saltear la carne',
      'Cerra el aluminio y hornea a 200°C por una hora',
      'Corta la zanahoria en tiras, la cebolla y el morrón para crear la guarnición (ensalada)'
    ]
  },
  
  { id: 5, 
    name: 'Fideos con salsa', 
    image: '🍝', 
    img: Fideos,
    ingredients: [
      'Harina o premezcla (Sin Tacc)',
      'Sal',
      'Agua',
      'Cebolla',
      'Yemas',
      'Pimiento rojo',
      'Tomate',
      'Condimentos',
      'Queso rallado'
    ],
    steps: [
      'Formar un volcán con la harina o premezcla sobre la mesada, en el centro colocar las yemas, el agua, sal y aceite',
      'Comenzar a integrar los ingredientes en el centro de la harina o premezcla hasta formar una masa', 
      'Amasar por al menos 10 minutos hasta obtener una masa ligera y suave', 
      'Formar un bollo, envolver con papel film y llevar a la heladera por una hora',
      'Dividir la masa en 3 partes iguales y estirarlas con un palo de amasar', 
      'Cortar tiras de ½ de ancho, espolvorear con harina o premezcla y cocinar en agua hirviendo entre 2 y 4 minutos. No exceder ese tiempo',
      'Luego preparamos la salsa: En una cacerola con un poco de aceite, rehogar la cebolla picada a fuego bajo durante 5 minutos', 
      'Sumar el pimiento picado y sal',
      'Revolver y cocinar por 25 minutos a fuego medio', 
      'Esparcir la salsa sobre los fideos'
    ]
  },
  
  { id: 6, 
    name: 'Ensalada Caesar', 
    image: '🥗', 
    img: Caesar,
    ingredients: [
      'Lechuga', 
      '1 pechuga de pollo',
      '5 o 6 anchoas', 
      'Queso parmesano',
      'Pan rallado',
      '1 huevo',
      'Trocitos de pan frito o tostado',
      '60 ml de aceite de oliva virgen extra',
      '1 huevo mediano',
      '1 cucharadita de vinagre de manzana',
      '1 cucharadita de salsa Perrins',
      '1 cucharadita de mostaza de Dijon',
      'Zumo de limón',
      'Medio diente de ajo',
      '60 gramos de queso parmesano rallado',
      'Pimienta negra'
    ],
    steps: [
      'Para comenzar haremos la salsa. Comenzamos haciendo una mayonesa con el huevo, el diente de ajo y el aceite. Emulsionamos y montamos la mayonesa.',
      'Seguidamente agregamos el resto de ingredientes que he indicado para la salsa césar. Batimos muy bien y reservamos.',
      'Por otra parte vamos empanando el pollo. A mi me gusta que quede crujiente pero podéis poner pollo a la plancha o simplemente el típico pollo asado que ha sobrado del día anterior.',
      'Partimos la pechuga en trozos, salpimentamos y pasamos por huevo y pan rallado.',
      'Freímos muy bien en aceite de oliva y pasamos a un papel absorbente.',
      'Montamos la ensalada césar con todos los ingredientes. Yo le suelo poner también currusquitos de pan fritos pero como en este caso ya incluí el frito del pollo.'
    ]
  },
  
  { id: 7, 
    name: 'Risoto', 
    image: '🍚', 
    img: Risoto,
    ingredients: [
      '5 hongos portobello grandes',
      '1 cebolla',
      '1/2 vaso de vino',
      '100g. manteca',
      '1 chorro aceite',
      '1 taza de arroz', 
      'Caldo cant. nec.',
      'Cebolla de verdeo'
    ],
    steps: [
      'La base de todo buen risotto es sin dudas el caldo. Así que lo primero que tenemos que tener listo es el caldo. Es muy importante mantener el caldo cerca y a fuego mínimo.', 
      'Ahora vamos a cortar los vegetales: picar bien pequeña la cebolla, cortar los hongos en rodajas y picar la cebolla de verdeo.',
      'En una olla vamos a colocar la manteca y el aceite, y vamos a cocinar la cebolla a fuego suave hasta que esté transparente, le ponemos un poco de sal para que largue líquido y quede bien cocida.',
      'Vamos a agregar los hongos, revolver y tapar. Lo dejamos apenas unos minutos para que se dore sin que se cocine de más. Subir bien fuerte el fuego y colocar vaso de vino. Dejar hasta que se evapore el alcohol (es decir, cuando ya no haya olor a alcohol)',
      'Ahora si agregamos el arroz y movemos bien hasta que quede brillante y bien embebido en manteca, aceite y vino, sin tostarse',
      'A continuación vamos a repetir los siguientes 3 pasos hasta que el arroz esté al dente: Agregar caldo (mas o menos un cucharón mediano), revolver un poco, y esperar a que se absorba. El arroz del risotto siempre tiene que estar húmedo, con líquido pero no hundido en caldo, ni seco del todo.',
      'Cuando el arroz esté al dente, lo sacamos, le agregamos un poco de manteca, y batimos enérgicamente para integrar todo. Eso va a ser que nuestro risotto quede muchísimo más cremoso.'
    ]
  },
  
  { id: 8, 
    name: 'Wrap', 
    image: '🌯', 
    img: Wrap,
    ingredients: [
      '1 pechuga de pollo',
      '1 pimiento rojo',
      '1 pimiento verde',
      '1 pimiento amarillo',
      'Brotes de lechuga',
      'Col morada',
      'Pan de wrap',
      'Aceite de oliva virgen extra',
      'Pimienta negra', 
      'Sal'
    ],
    steps: [
      'La cebolla la cortamos en juliana. Utilizamos la cebolla morada porque es un poco más intensa que la cebolla normal o la dulce',
      'Las pechugas de pollo las limpiamos con ayuda del cuchillo de restos de grasa y las troceamos en tiras. Las reservamos',
      'Ponemos una sartén al fuego medio-alto y salteamos los pimientos junto con la cebolla morada con un chorrito de aceite de oliva virgen extra.',
      'Del mismo modo salpimentamos las tiras de pollo que previamente habíamos reservado y las salteamos durante unos minutos hasta que se doren con un poco de aceite de oliva virgen extra. Reservamos para montar el wrap.',
      'En un plato o tabla ponemos un pan de wrap. En el medio colocamos un poco de brotes verdes y col morada junto con el salteado de pimientos y cebolla.',
      'Sobre la cama de verduras ponemos unas tiras de pollo. Podemos añadirle al gusto unas cucharadas de salsa mahonesa o de yogur.',
      'Lo cerramos como si fuera un paquete y le ponemos un palillo para que no se abra. Podemos darle unas vueltas en la sartén para tostarlo ligeramente.',
      'Para servirlo podemos cortarlo a la mitad. Su interior queda muy vistoso y apetecible. Se puede acompañar de salsa extra en un bol por si acaso apetece añadirle un poco más al wrap.'
    ]
  },
  
  { id: 9, 
    name: 'Sanguchito de bondiola', 
    image: '🥪', 
    img: Sanguchito,
    ingredients: [
      '1,50 kg Bondiola de cerdo',
      '5 cdas Condimento para preparar chimichurri ALICANTE',
      '1 cucharadita Perejil deshidratado ALICANTE',
      '1 cucharadita Condimento para empanadas y rellenos ALICANTE',
      '2 cdas Sal fina',
      '2 tazas Agua',
      '2 Mix Italiano ALICANTE',
      '2 cdas Cebolla deshidratada ALICANTE',
      '½ taza Aceite',
      '2 u Cebollas',
      '1 u Apio',
      '1 u Zanahoria',
      '1 u Puerro',
      '8 u Pancitos para sandwich',
      '½ taza mayonesa'
    ],
    steps: [
      'Calentar en una cacerolita el agua con el Condimento para preparar Chimichurri, el condimento para empanadas, el Perejil deshidratado y la sal hasta que rompa el hervor.',
      'Dejar enfriar este adobo y reservar.',
      'Cortar todos los vegetales en cubos medianos y reservarlos.',
      'Aceitar una placa de horno profunda y colocar los vegetales en la base. Sobre los vegetales, disponer la bondiola y rociarla con el adobo de chimichurri y perejil',
      'Tapar con papel aluminio y cocinar en horno suave (140°C) durante 2 horas. Importante: cocinar la bondiola a fuego lento para lograr que la carne quede suave y untuosa.',
      'Retirar el papel aluminio y subir el horno a temperatura máxima.',
      'Cocinar por 20 minutos más, hasta que la bondiola quede bien dorada.',
      'Fuera del horno y con la bondiola aún caliente, comenzar a desmenuzarla: para este paso, lo mejor es usar 2 tenedores para desmechar la carne. Hacerlo en la misma placa de horno, para que absorba los jugos y el fondo de cocción de los vegetales.',
      'Para la salsa unimos en un bowl: mayonesa, una parte del líquido de cocción de la bondiola y cebolla deshidratada',
      'Para el armado Dorar panes de hamburguesas.',
      'Untar los panes con la salsa rápida de mayonesa saborizada y agregar la bondiola desmenuzada.',
      'Cerrar presionando suavemente.'
    ]
  },
  
  { id: 10, 
    name: 'Tacos', 
    image: '🌮', 
    img: Tacos,
    ingredients: [
      '2 pechugas de pollo o un pedazo de carne',
      '1 cucharada de aceite de oliva',
      '1 cucharadita de comino en polvo',
      '1 cucharadita de chile en polvo',
      '1/2 cucharadita de ajo en polvo',
      '1/2 cucharadita de cebolla en polvo',
      'Sal y pimienta al gusto',
      '8 tortillas de maíz o harina',
      '1 taza de lechuga picada',
      '1 tomate grande, picado',
      '1/2 cebolla roja, picada',
      '1/4 taza de cilantro fresco, picado',
      '1 limón, cortado en cuartos',
      'Salsa al gusto (puede ser salsa roja, verde, guacamole, etc.)'
    ],
    steps: [
      'Cocina las pechugas de pollo o carne en una sartén grande con el aceite de oliva a fuego medio-alto hasta que estén bien cocidas, unos 7-10 minutos por cada lado.',
      'Una vez cocidas, retira el pollo o carne de la sartén y déjalas enfriar un poco. Luego, desmenúzalas con dos tenedores.',
      'En un bol grande, mezcla el pollo o carne desmenuzada con el comino, chile en polvo, ajo en polvo, cebolla en polvo, sal y pimienta. Asegúrate de que estén bien cubiertos con las especias.',
      'Calienta las tortillas en una sartén o en el microondas hasta que estén suaves y flexibles.',
      'Para armar los tacos, coloca una porción de pollo o carne sazonado en el centro de cada tortilla.',
      'Añade la lechuga picada, el tomate, la cebolla y el cilantro por encima del pollo o carne.',
      'Exprime un cuarto de limón sobre los ingredientes y agrega salsa al gusto.',
      'Sirve inmediatamente y disfruta de tus tacos caseros.'
    ] 
  },
];