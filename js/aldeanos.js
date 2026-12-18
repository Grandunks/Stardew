(() => {
    const ALDEANOS_DATA = [
        {
            nombre: 'Abigail',
            imagen: 'Abigail.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 13,
            casable: true,
            hogar: 'Tienda local Pierre\'s (Pueblo Pelícano)',
            familia: 'Pierre (padre), Caroline (madre)',
            amigos: 'Sebastian, Sam',
            chequeo: 'Primavera 4 (Clínica de Harvey)',
            cita: 'Abigail vive en la Tienda local Pierre\'s con sus padres, Pierre y Caroline. Suele discutir con su madre, a quien le preocupa su estilo alternativo, su cabello teñido y su afición por el ocultismo. Es amiga cercana de Sam y Sebastian (y baterista de su banda), y disfruta de los videojuegos, la aventura, pasear sola por el cementerio o buscar ranas bajo la lluvia.',
            curiosidades: [
                'Tiene una cobaya llamada "David" en la tienda de Pierre; al casarse, suma una segunda cobaya llamada "David Jr." en la granja.',
                'Su padre le prohíbe tener un gato porque es alérgico a casi todo.',
                'Cuando le regalas algo que le gusta, comenta que se lo va a comer, incluso si es una Amatista o un Diamante.',
                'Aunque le encanta la Tarta de moras, no le gustan las moras como fruta.',
                'Tiene un póster de Crono (Chrono Trigger) sobre su televisor y una consola similar a una Super Nintendo.',
                'Su color de pelo natural es castaño claro, igual que el de su abuela, y aunque dice que la playa se vuelve aburrida rápido, suele visitar el Balneario de la Isla Jengibre.',
            ],
            horariosEstacion: {
                primavera: [
                    {
                        titulo: 'Primavera 4 (Clínica)',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '12:30 PM', lugar: 'Sale de su habitación para ir a la clínica para su chequeo anual.' },
                            { hora: '1:30 PM', lugar: 'Sale de la sala de espera y entra en la sala de examinación de la Clínica.' },
                            { hora: '4:00 PM', lugar: 'Sale de la clínica y vuelve a su habitación.' },
                            { hora: '8:00 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Lunes, Martes, Jueves y Sábado',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '10:30 AM', lugar: 'Sale de la cocina para quedarse en la tienda de Pierre.' },
                            { hora: '1:00 PM', lugar: 'Sale de la casa para ir a situarse en el puente cerca de MercaJoja.' },
                            { hora: '1:30 PM', lugar: 'De pie en el puente cerca de MercaJoja.' },
                            { hora: '4:30 PM', lugar: 'Vuelve a casa.' },
                            { hora: '5:20 PM', lugar: 'En su habitación, jugando videojuegos.' },
                            { hora: '7:30 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Miércoles',
                        pasos: [
                            { hora: '10:30 AM', lugar: 'Sale de casa para ir al Museo.' },
                            { hora: '12:00 PM', lugar: 'Dentro de la biblioteca del museo mirando libros.' },
                            { hora: '6:00 PM', lugar: 'Camina hacia el Cementerio.' },
                            { hora: '7:00 PM', lugar: 'De pie frente a la tumba de Mona.' },
                            { hora: '10:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Viernes',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '11:00 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '3:00 PM', lugar: 'Sale de casa para ir al Salón Fruta Estelar.' },
                            { hora: '3:50 PM', lugar: 'En el Salón Fruta Estelar, sentada en un sofá de las máquinas recreativas.' },
                            { hora: '9:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '9:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Domingo',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '10:30 AM', lugar: 'Sale de su habitación para ir a la de Caroline y Pierre.' },
                            { hora: '1:00 PM', lugar: 'Sale de casa para ir a la Torre del Mago.' },
                            { hora: '4:00 PM', lugar: 'Cerca de la Torre del Mago en el Bosque Tizón.' },
                            { hora: '8:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:30 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                ],
                verano: [
                    {
                        titulo: 'Lunes, Martes, Jueves y Sábado',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '11:00 AM', lugar: 'Deja su casa, camina hacia el Andén del Tren.' },
                            { hora: '1:00 PM', lugar: 'Esperando frente al andén del tren.' },
                            { hora: '2:00 PM', lugar: 'Camina hacia el lago al este de la Carpintería.' },
                            { hora: '3:00 PM', lugar: 'Junto al lago de La Montaña, al este de la Carpintería.' },
                            { hora: '5:30 PM', lugar: 'Se dirige a casa.' },
                            { hora: '7:30 PM', lugar: 'Llega a casa.' },
                            { hora: '8:00 PM', lugar: 'Juega videojuegos.' },
                            { hora: '8:10 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Miércoles',
                        pasos: [
                            { hora: '10:30 AM', lugar: 'Sale de casa para ir al Museo.' },
                            { hora: '12:00 PM', lugar: 'Dentro de la biblioteca del museo mirando libros.' },
                            { hora: '6:00 PM', lugar: 'Camina hacia el Cementerio.' },
                            { hora: '7:00 PM', lugar: 'De pie frente a la tumba de Mona.' },
                            { hora: '10:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Viernes',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '11:00 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '3:00 PM', lugar: 'Sale de casa para ir al Salón Fruta Estelar.' },
                            { hora: '3:50 PM', lugar: 'En el Salón Fruta Estelar, sentada en un sofá de las máquinas recreativas.' },
                            { hora: '9:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '9:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Domingo',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '10:30 AM', lugar: 'Sale de su habitación para ir a la de Caroline y Pierre.' },
                            { hora: '1:00 PM', lugar: 'Sale de casa para ir a la Torre del Mago.' },
                            { hora: '4:00 PM', lugar: 'Cerca de la Torre del Mago en el Bosque Tizón.' },
                            { hora: '8:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:30 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                ],
                otono: [
                    {
                        titulo: 'Lunes',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '11:00 AM', lugar: 'Deja su casa para ir a La Playa.' },
                            { hora: '1:00 PM', lugar: 'De pie al final del muelle largo a la izquierda de la Tienda de Pesca.' },
                            { hora: '6:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '7:30 PM', lugar: 'Llega a casa y va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Martes, Jueves y Sábado',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '10:30 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '1:00 PM', lugar: 'Sale de casa para ir a situarse en la Parada de autobús.' },
                            { hora: '2:20 PM', lugar: 'De pie en la parada de autobús.' },
                            { hora: '5:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '6:30 PM', lugar: 'En su habitación, jugando videojuegos.' },
                            { hora: '7:30 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Miércoles',
                        pasos: [
                            { hora: '10:30 AM', lugar: 'Sale de casa para ir al Museo.' },
                            { hora: '12:00 PM', lugar: 'Dentro de la biblioteca del museo mirando libros.' },
                            { hora: '6:00 PM', lugar: 'Camina hacia el Cementerio.' },
                            { hora: '7:00 PM', lugar: 'De pie frente a la tumba de Mona.' },
                            { hora: '10:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Viernes',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '11:00 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '3:00 PM', lugar: 'Sale de casa para ir al Salón Fruta Estelar.' },
                            { hora: '3:50 PM', lugar: 'En el Salón Fruta Estelar, sentada en un sofá de las máquinas recreativas.' },
                            { hora: '9:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '9:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Domingo',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '10:30 AM', lugar: 'Sale de su habitación para ir a la de Caroline y Pierre.' },
                            { hora: '1:00 PM', lugar: 'Sale de casa para ir a la Torre del Mago.' },
                            { hora: '4:00 PM', lugar: 'Cerca de la Torre del Mago en el Bosque Tizón.' },
                            { hora: '8:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:30 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                ],
                invierno: [
                    {
                        titulo: 'Invierno 15 (Mercado nocturno)',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '10:30 AM', lugar: 'Camina hacia la Carpintería. Se queda de pie junto al mostrador.' },
                            { hora: '2:30 PM', lugar: 'Se dirige a la playa para el Mercado nocturno.' },
                            { hora: '12:00 AM', lugar: 'De vuelta en casa.' },
                        ],
                    },
                    {
                        titulo: 'Lunes, Martes, Jueves y Sábado',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '10:30 AM', lugar: 'Camina hacia la Carpintería. Se queda de pie junto al mostrador.' },
                            { hora: '2:30 PM', lugar: 'Vuelve a casa y juega a videojuegos.' },
                            { hora: '7:30 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Miércoles',
                        pasos: [
                            { hora: '10:30 AM', lugar: 'Sale de casa para ir al Museo.' },
                            { hora: '12:00 PM', lugar: 'Dentro de la biblioteca del museo mirando libros.' },
                            { hora: '6:00 PM', lugar: 'Camina hacia el Cementerio.' },
                            { hora: '7:00 PM', lugar: 'De pie frente a la tumba de Mona.' },
                            { hora: '10:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Viernes',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '11:00 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '3:00 PM', lugar: 'Sale de casa para ir al Salón Fruta Estelar.' },
                            { hora: '3:50 PM', lugar: 'En el Salón Fruta Estelar, sentada en un sofá de las máquinas recreativas.' },
                            { hora: '9:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '9:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Domingo',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '10:30 AM', lugar: 'Sale de su habitación para ir a la de Caroline y Pierre.' },
                            { hora: '1:00 PM', lugar: 'Sale de casa para ir a la Torre del Mago.' },
                            { hora: '4:00 PM', lugar: 'Cerca de la Torre del Mago en el Bosque Tizón.' },
                            { hora: '8:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:30 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                ],
                especiales: [
                    {
                        titulo: 'Día lluvioso (Opción 1)',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su habitación.' },
                            { hora: '11:00 AM', lugar: 'Sale de la habitación para pararse en la Tienda local Pierre\'s.' },
                            { hora: '1:00 PM', lugar: 'Va a la cocina.' },
                            { hora: '3:00 PM', lugar: 'Vuelve a su habitación.' },
                            { hora: '10:00 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Día lluvioso (Opción 2)',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '11:00 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '2:00 PM', lugar: 'Sale de casa para ir al Salón Fruta Estelar.' },
                            { hora: '2:50 PM', lugar: 'En el Salón Fruta Estelar, sentada en un sofá de las máquinas recreativas.' },
                            { hora: '9:00 PM', lugar: 'Se dirige a casa.' },
                            { hora: '10:00 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Día 6 o 16 de cualquier Estación',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '10:30 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '3:00 PM', lugar: 'Se dirige a La Montaña, de pie en el lado oeste del lago, tocando la flauta.' },
                            { hora: '8:00 PM', lugar: 'Se dirige a su hogar para irse a la cama.' },
                            { hora: '9:40 PM', lugar: 'Llega a casa.' },
                        ],
                    },
                    {
                        titulo: 'Día 11 y 25 (Menos de 6 corazones con Sebastian, excepto Invierno)',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'En su cama.' },
                            { hora: '10:00 AM', lugar: 'Deja su hogar para ir a la habitación de Sebastian.' },
                            { hora: '12:10 PM', lugar: 'En la habitación de Sebastian.' },
                            { hora: '5:00 PM', lugar: 'Se dirige a su casa para irse a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Día 11 y 25 (Más de 6 corazones con Sebastian)',
                        pasos: [
                            { hora: '9:00 AM', lugar: 'Sale de su habitación para ir a la cocina.' },
                            { hora: '10:30 AM', lugar: 'Sale de la cocina para pararse en la Tienda local Pierre\'s.' },
                            { hora: '1:00 PM', lugar: 'Sale de la casa para ir a situarse en el puente cerca de MercaJoja.' },
                            { hora: '1:30 PM', lugar: 'De pie en el puente cerca de MercaJoja.' },
                            { hora: '4:30 PM', lugar: 'Se dirige a casa.' },
                            { hora: '5:20 PM', lugar: 'En su habitación, jugando videojuegos.' },
                            { hora: '7:30 PM', lugar: 'Va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Isla Jengibre y Festivales',
                        pasos: [
                            { hora: 'Balneario', lugar: 'Puede pasar el día de forma aleatoria; tras abandonar la isla a las 6:00 PM va directo a dormir.' },
                            { hora: 'Festivales', lugar: 'Nunca visita el Balneario en días de Festival ni en su chequeo médico (Primavera 4).' },
                        ],
                    },
                ],
                matrimonio: [
                    {
                        titulo: 'Lunes',
                        pasos: [
                            { hora: '6:00 AM', lugar: 'En la Casa de campo, en la cocina.' },
                            { hora: '8:30 AM', lugar: 'Deja la casa para ir a la Tienda local Pierre\'s.' },
                            { hora: '9:30 AM', lugar: 'Llega a Tienda local Pierre\'s, se queda junto al mostrador cerca de Pierre.' },
                            { hora: '1:00 PM', lugar: 'Deja la Tienda local Pierre\'s, va al cementerio.' },
                            { hora: '1:40 PM', lugar: 'De pie frente a la tumba de Mona.' },
                            { hora: '5:00 PM', lugar: 'Deja el cementerio, se dirige al Salón Fruta Estelar.' },
                            { hora: '5:30 PM', lugar: 'Llega al Salón Fruta Estelar, va a la sala de máquinas recreativas.' },
                            { hora: '5:40 PM', lugar: 'Empieza a jugar el Viaje del Rey de la Pradera.' },
                            { hora: '8:30 PM', lugar: 'Deja de jugar el Viaje del Rey de la Pradera, se dirige a casa.' },
                            { hora: '10:00 PM', lugar: 'Llega a casa y va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Viernes',
                        pasos: [
                            { hora: '6:00 AM', lugar: 'En casa.' },
                            { hora: '8:30 AM', lugar: 'Va a la Tienda local Pierre\'s y permanece en la cocina.' },
                            { hora: '11:00 AM', lugar: 'Camina a La Montaña.' },
                            { hora: '11:40 AM', lugar: 'En el lado oeste del lago de la montaña.' },
                            { hora: '3:00 PM', lugar: 'Camina al Salón Fruta Estelar.' },
                            { hora: '5:30 PM', lugar: 'En el Salón Fruta Estelar, sentada en un sofá de las máquinas recreativas.' },
                            { hora: '8:30 PM', lugar: 'Se dirige a la casa de campo.' },
                            { hora: '10:00 PM', lugar: 'Llega a casa y va a la cama.' },
                        ],
                    },
                    {
                        titulo: 'Vida en la granja y regalos',
                        pasos: [
                            { hora: 'Granja', lugar: 'Añade su habitación (con David Jr.) y una zona detrás de la granja para tocar la flauta. Puede regar cultivos, alimentar animales y rellenar el bebedero de tu mascota.' },
                            { hora: 'Días lluviosos', lugar: 'Puede darte Esencia solar, Ala de murciélago, Esencia sombría, Amatista o Cuarzo de fuego. Por la noche: Sopa de chirivía, Sopa Tom Kha, Sopa de trucha, Crema de almeja o Crema de langosta.' },
                            { hora: 'Días de interior', lugar: 'Si se queda dentro todo el día puede darte Minibomba, Bomba, Setas salteadas o Tortas de cangrejo para las minas.' },
                        ],
                    },
                ],
            },
            eventos: [
                {
                    corazones: 2,
                    activacion: 'Entrar a la Tienda local Pierre\'s cuando Abigail se encuentre allí (cualquier día excepto Sábado).',
                    detalle: 'Entras en su habitación y ves cómo se frustra con el videojuego "Viaje del Rey de la Pradera". Te pide ayuda y ambos juegan juntos en consola (Abigail controla a un segundo personaje que te ayuda). Si pasas el primer nivel te lo agradecerá; si fallas, igual agradecerá que lo hayas intentado.',
                    extra: 'No se ganan ni se pierden puntos de amistad en este evento.',
                },
                {
                    corazones: 4,
                    activacion: 'Visita La Montaña entre las 12:00 PM y las 7:00 PM en un día lluvioso (cualquier estación menos Invierno).',
                    detalle: 'La encuentras tocando la flauta bajo un árbol junto al lago. Te pregunta qué haces bajo la lluvia y luego sacas un arpa para tocar a dúo mientras la cámara se desplaza sobre el lago.',
                    opciones: [
                        '"Trabajar un poco." (0 pts)',
                        '"Disfrutar del clima." (+50 pts)',
                        '"Yo podría preguntarte lo mismo." (+10 pts)',
                    ],
                },
                {
                    corazones: 6,
                    activacion: 'Entra a Pueblo Pelícano entre las 9:00 PM y las 12:00 AM en un día sin lluvia.',
                    detalle: 'Abigail está practicando con su espada en el cementerio porque quiere ir de aventuras. Pierre llega a interrumpir para que ayude a hacer la cena; ella se enfada y huye contigo para esconderse detrás de unos arbustos.',
                    opciones: [
                        '"¡Sí, y es muy emocionante!" (+10 pts)',
                        '"Sí, pero solo en defensa propia." (+10 pts)',
                        '"Sí, pero es peligroso. Deberías mantenerte a salvo." (-100 pts)',
                        '"No." (0 pts)',
                    ],
                },
                {
                    corazones: 8,
                    activacion: 'Tras recibir su carta (firmada "Abby"), entra a la Tienda local Pierre\'s entre las 8:00 PM y las 10:00 PM cuando ella esté allí.',
                    detalle: 'Abigail te enseña su tablero espiritual (ouija) en su habitación. Aparece un mensaje indicando que empieza a sentir algo por ti; se avergüenza y te saca rápido del cuarto. Al día siguiente te visita por la mañana para disculparse.',
                },
                {
                    corazones: 10,
                    activacion: 'Después de darle un Ramo de flores, entra a Las Minas o la Mina de cantera entre las 5:00 PM y medianoche (antes de darle el Colgante de sirena).',
                    detalle: 'Al intentar bajar la escalera de la mina, cientos de murciélagos vuelan hacia ella y corre asustada a un rincón. Vas a consolarla, admite que no es tan fuerte como creía y te confiesa que le gustas más que como amigo antes de besarse.',
                    opciones: [
                        '"¿Qué ha pasado?" (+20 pts) / "¿Estás bien?" (+40 pts)',
                        '"Conmigo estás a salvo." (+20 pts) / "A mí también me dan miedo." (+40 pts) / "Deja de llorar como un bebé. Basta." (-50 pts)',
                    ],
                    extra: 'Después de este evento (en modo un jugador), aparecerá en el piso 20 de Las Minas en días lluviosos (15% tocando flauta, 85% caminando).',
                },
                {
                    corazones: 10,
                    etiqueta: '10 corazones (Evento grupal — Ramo a todas)',
                    activacion: 'Alcanzar 10 corazones con todas las candidatas solteras (Abigail, Emily, Haley, Leah, Maru, Penny) habiéndoles dado un Ramo de flores y entrar a la casa de Haley y Emily.',
                    detalle: 'Todas las solteras te confrontan al descubrir que salías con todas al mismo tiempo. Si llevas un Pie de conejo en el inventario, terminan jugando al billar sin enfadarse; si no, se enfadan y te ignoran durante una semana antes de perdonarte.',
                },
                {
                    corazones: 14,
                    activacion: 'Estando casados, entra al Bosque trasero entre las 6:10 AM y las 5:00 PM.',
                    detalle: 'Mientras recolectas entre los arbustos, un monstruo te ataca y te derriba. Abigail aparece, derrota al monstruo para salvarte y reflexiona sobre haber quitado una vida. Luego entierra al monstruo y marca la tumba con el símbolo de Yoba.',
                    opciones: [
                        '"Es triste, pero no quedaba otra opción." (0 pts)',
                        '"¡Los monstruos no se merecen nuestra compasión!" (0 pts)',
                        '"Es un mundo cruel, niña." (0 pts)',
                    ],
                    extra: 'Si hablas con ella en casa ese mismo día te dirá: "¡Menos mal que hoy me he traído mi espada!".',
                },
            ],
            cine: {
                peliculas: {
                    aman: ['Aúlla bajo la lluvia', 'Misterium'],
                    gustan: ['El valiente arbolito', 'El Viaje del Rey de la Pradera: La Película', 'Maravillas naturales: explorando nuestro exhuberante mundo', 'Wumbus'],
                    noGustan: ['El Expreso a Ciudad Zuzu', 'El milagro en rancho Estrellafría'],
                },
                snacks: {
                    aman: ['Piruleta', 'Sorbete de fruta estelar'],
                    gustan: ['Todo lo demás'],
                    noGustan: ['Batido de col rizada', 'Bolsa de aperitivos de hummus', 'Ensalada Panzanella', 'Joja Cola', 'Maíz de Joja', 'Regaliz negro', 'Té de jazmín'],
                },
            },
            regalos: {
                aman: ['Todos los Universalmente Amados', 'Amatista', 'Anguila picante', 'Calabaza', 'Compendio de monstruos', 'Pastel de chocolate', 'Pez globo', 'Pudín de plátano', 'Tarta de moras'],
                gustan: ['Universalmente Agradables (excepto Vegetales)', 'Cuarzo', 'Espada antigua', 'Garra de basilisco', 'Flauta de hueso', 'Trimestral de Combate'],
                neutrales: ['Universalmente Neutrales', 'Leches', 'Chantarela', 'Seta común', 'Narciso', 'Diente de león', 'Jengibre', 'Avellana', 'Puerro', 'Seta magmática', 'Colmenilla', 'Seta lila', 'Ñame nival', 'Raíz invernal'],
                noGustan: ['Universalmente Desagradables (excepciones)', 'Azúcar', 'Rábano silvestre', 'Huevos (mayoría)', 'Frutas (excepto árboles frutales)', 'Vegetales (excepto Hojas de té, Lúpulo, Trigo y Calabaza)'],
                odian: ['Universalmente Odiados (excepto Azúcar)', 'Arcilla', 'Acebo'],
            },
            nota: 'Después del evento de 10 corazones, en días lluviosos aparecerá en el nivel 20 de Las Minas (solo en un jugador).',
        },
        {
            nombre: 'Alex',
            imagen: 'Alex.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 13,
            casable: true,
            hogar: 'Calle del Río, 1',
            familia: 'Evelyn (abuela), George (abuelo)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'Sale de Calle del Río, 1 y levanta pesas frente a su casa' },
                    { hora: '1:00 PM', lugar: 'Bajo el árbol junto a la perrera de Dusty' },
                    { hora: '4:00 PM', lugar: 'Pasea frente a la casa de Evelyn y George' },
                    { hora: '6:30 PM', lugar: 'Entra a su habitación en Calle del Río, 1 hasta dormir (10:00 PM)' },
                ],
                verano: [
                    { hora: '7:50 AM', lugar: 'Camina hacia la Playa (muelle) a entrenar por la mañana' },
                    { hora: '12:00 PM', lugar: 'Atiende el puesto de helados al este de la plaza (junto al Museo)' },
                    { hora: '5:00 PM', lugar: 'Cierra el puesto y vuelve a Calle del Río, 1' },
                    { hora: '7:00 PM', lugar: 'En su habitación entrenando hasta dormir' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'Levantando pesas frente a Calle del Río, 1' },
                    { hora: '1:00 PM', lugar: 'Junto a la perrera de Dusty o frente a la casa de Haley (Miércoles)' },
                    { hora: '6:00 PM', lugar: 'En su habitación de Calle del Río, 1' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'En su habitación haciendo ejercicio en Calle del Río, 1' },
                    { hora: '3:00 PM', lugar: 'Camina hacia el vestuario masculino del Spa (Montaña)' },
                    { hora: '7:30 PM', lugar: 'Regresa a Calle del Río, 1' },
                ],
                especiales: [
                    { dia: 'Miércoles', detalle: 'Visita a Haley en Calle del Sauce, 2 por la tarde (salvo Verano)' },
                    { dia: 'Lluvia', detalle: 'Permanece en su habitación de Calle del Río, 1 o va al Spa por la tarde' },
                ],
            },
            eventos: [
                '2 corazones: En la playa en verano hablando sobre su futuro deportivo.',
                '4 corazones: Cerca de la perrera de Dusty contando su pasado familiar.',
                '6 corazones: En su habitación pidiendo disculpas.',
                '8 corazones: En la playa recordando a su madre.',
            ],
            regalos: {
                aman: ['Banquete de salmón', 'Desayuno inglés'],
                gustan: ['Huevos (todos menos vacío)', 'Café', 'Frutas de árbol'],
                noGustan: ['Verduras sin cocinar', 'Flores silvestres'],
                odian: ['Cuarzo', 'Acebo', 'Arcilla', 'Recolección silvestre común'],
            },
            nota: 'En verano es facilísimo encontrarlo desde el mediodía en el puesto de helados junto al Museo.',
        },
        {
            nombre: 'Elliott',
            imagen: 'Elliott.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 5,
            casable: true,
            hogar: 'Cabaña de la playa',
            familia: 'Vive solo en la playa',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'Dentro de su cabaña en la playa escribiendo' },
                    { hora: '12:00 PM', lugar: 'Sale al puente al norte de la playa o río del pueblo' },
                    { hora: '1:30 PM', lugar: 'Lee en la Biblioteca / Museo' },
                    { hora: '5:00 PM', lugar: 'En el muelle de la playa mirando el mar; 7:00 PM entra a su cabaña' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'Dentro de su cabaña en la playa' },
                    { hora: '11:30 AM', lugar: 'Pasea por el puente norte hacia la plaza o tienda de Pierre (Jueves)' },
                    { hora: '3:00 PM', lugar: 'Junto al puente de la playa o en los muelles' },
                    { hora: '7:00 PM', lugar: 'Dentro de su cabaña hasta dormir (11:30 PM)' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'En su cabaña de la playa' },
                    { hora: '12:00 PM', lugar: 'Camina hacia el Museo / Biblioteca' },
                    { hora: '5:30 PM', lugar: 'Regresa al muelle de la playa y entra a su cabaña a las 7:00 PM' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'Dentro de su cabaña de la playa' },
                    { hora: '1:00 PM', lugar: 'En la Biblioteca / Museo leyendo libros' },
                    { hora: '5:00 PM', lugar: 'Regresa a su cabaña de la playa' },
                ],
                especiales: [
                    { dia: 'Jueves', detalle: '11:30 AM – 4:00 PM comprando en la tienda de Pierre' },
                    { dia: 'Viernes y Domingo', detalle: '5:00 PM – 11:40 PM en el Salón Fruta Estelar' },
                    { dia: 'Lluvia', detalle: 'Permanece dentro de su cabaña en la playa todo el día' },
                ],
            },
            eventos: [
                '2 corazones: En su cabaña hablando de su novela (eliges el género).',
                '4 corazones: En el Salón Fruta Estelar brindando contigo.',
                '6 corazones: En su cabaña tocando el piano.',
                '8 corazones: En el Museo leyendo su libro publicado.',
            ],
            regalos: {
                aman: ['Granada', 'Langosta', 'Pluma de pato', 'Sopa Tom Kha', 'Tinta de calamar', 'Tortas de cangrejo'],
                gustan: ['Pulpo', 'Calamar', 'Frutas de árbol', 'Vino'],
                noGustan: ['Leche', 'Huevos', 'Flores silvestres'],
                odian: ['Amaranto', 'Pizza', 'Pepino de mar', 'Superpepino', 'Cuarzo'],
            },
            nota: 'Si llueve no sale de su cabaña (requiere 2 corazones para entrar).',
        },
        {
            nombre: 'Emily',
            imagen: 'Emily.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 27,
            casable: true,
            hogar: 'Calle del Sauce, 2',
            familia: 'Haley (hermana)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM', lugar: 'En su casa en Calle del Sauce, 2 (cocina o taller de costura)' },
                    { hora: '12:00 PM', lugar: 'Sale a la plaza central o frente a la casa de Pierre' },
                    { hora: '3:30 PM', lugar: 'Camina hacia el Salón Fruta Estelar' },
                    { hora: '4:00 PM – 12:30 AM', lugar: 'Trabajando detrás de la barra del Salón Fruta Estelar' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 2' },
                    { hora: '12:00 PM', lugar: 'Pasea por el parque o visita la tienda de Pierre' },
                    { hora: '4:00 PM – 12:30 AM', lugar: 'Trabajando en el Salón Fruta Estelar' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 2' },
                    { hora: '3:30 PM', lugar: 'Sale directo al Salón Fruta Estelar hasta las 12:30 AM' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 2' },
                    { hora: '4:00 PM – 12:30 AM', lugar: 'Trabajando en el Salón Fruta Estelar' },
                ],
                especiales: [
                    { dia: 'Martes', detalle: '1:00 PM – 4:00 PM clase de aeróbic en la tienda de Pierre; luego va al Salón' },
                    { dia: '15 de Otoño', detalle: 'Visita a Sandy en el Oasis (Desierto Calico) todo el día por su cumpleaños' },
                    { dia: 'Lluvia', detalle: 'Se queda en casa hasta las 3:30 PM y luego trabaja en el Salón' },
                ],
            },
            eventos: [
                '2 corazones: En su casa teniendo un sueño espiritual.',
                '4 corazones: Fuera de su casa rescatando a un loro herido.',
                '6 corazones: En su habitación bailando una danza especial.',
                '8 corazones: En la casa del Alcalde organizando terapia de ropa.',
            ],
            regalos: {
                aman: ['Aguamarina', 'Amatista', 'Esmeralda', 'Jade', 'Rubí', 'Topacio', 'Lana', 'Tela', 'Hamburguesa'],
                gustan: ['Cuarzo', 'Miel', 'Flores cultivadas', 'Narciso'],
                noGustan: ['Pescados comunes', 'Vegetales crudos'],
                odian: ['Salmón', 'Makis', 'Tacos de pescado', 'Sashimi', 'Acebo'],
            },
            nota: 'Todas las tardes desde las 4:00 PM está trabajando en el Salón Fruta Estelar.',
        },
        {
            nombre: 'Haley',
            imagen: 'Haley.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 14,
            casable: true,
            hogar: 'Calle del Sauce, 2',
            familia: 'Emily (hermana)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM', lugar: 'En su habitación o cocina en Calle del Sauce, 2' },
                    { hora: '11:00 AM', lugar: 'Camina hacia la fuente central del pueblo' },
                    { hora: '12:20 PM', lugar: 'Junto a la fuente o sacando fotos cerca del río' },
                    { hora: '4:30 PM', lugar: 'Regresa a Calle del Sauce, 2 hasta dormir (10:30 PM)' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 2' },
                    { hora: '10:30 AM', lugar: 'Camina hacia la Playa (esquina noroeste)' },
                    { hora: '1:30 PM', lugar: 'Puesto de helados junto a Alex o en la Playa' },
                    { hora: '4:30 PM', lugar: 'Regresa a Calle del Sauce, 2' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 2' },
                    { hora: '11:00 AM', lugar: 'En la fuente del pueblo o puente del Bosque Tizón' },
                    { hora: '4:30 PM', lugar: 'De vuelta en su casa' },
                ],
                invierno: [
                    { hora: '10:30 AM', lugar: 'Pasa la mañana y gran parte del día dentro de Calle del Sauce, 2' },
                    { hora: '12:00 PM', lugar: 'Visita brevemente la fuente si hace sol; vuelve a las 4:00 PM' },
                ],
                especiales: [
                    { dia: 'Lluvia', detalle: 'Permanece dentro de Calle del Sauce, 2 todo el día' },
                ],
            },
            eventos: [
                '2 corazones: En su casa discutiendo con Emily sobre limpiar los cojines.',
                '4 corazones: En su cocina intentando abrir un tarro.',
                '6 corazones: En la playa buscando la pulsera perdida de su bisabuela.',
                '8 corazones: En el Rancho de Marnie sacando fotos junto a las vacas.',
            ],
            regalos: {
                aman: ['Coco', 'Girasol', 'Macedonia', 'Pastel rosa'],
                gustan: ['Narciso', 'Guisante dulce', 'Azafrán', 'Flores en general'],
                noGustan: ['Verduras', 'Frutas comunes', 'Café'],
                odian: ['Esquirla prismática', 'Arcilla', 'Pescados', 'Minerales y geodas'],
            },
            nota: 'Es la única aldeana que ODIA la Esquirla prismática. El Narciso en Primavera es gratis y le gusta.',
        },
        {
            nombre: 'Harvey',
            imagen: 'Harvey.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 14,
            casable: true,
            hogar: 'Clínica de Harvey',
            familia: 'Vive solo encima de la clínica',
            horariosEstacion: {
                primavera: [
                    { hora: '6:00 AM', lugar: 'En su apartamento encima de la Clínica' },
                    { hora: '9:00 AM', lugar: 'Atendiendo el mostrador de la Clínica de Harvey' },
                    { hora: '12:30 PM', lugar: 'Pasea por el parque o plaza central' },
                    { hora: '5:30 PM', lugar: 'Vuelve a su apartamento encima de la Clínica hasta dormir (10:00 PM)' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'En la Clínica de Harvey' },
                    { hora: '12:30 PM', lugar: 'Pasea por la plaza o junto al río' },
                    { hora: '5:30 PM', lugar: 'En su apartamento encima de la Clínica' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'En la Clínica de Harvey' },
                    { hora: '1:00 PM', lugar: 'Cerca de los árboles de la plaza central' },
                    { hora: '5:30 PM', lugar: 'En su apartamento' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'En la Clínica de Harvey' },
                    { hora: '1:00 PM', lugar: 'Visita brevemente el Salón o tienda de Pierre' },
                    { hora: '5:30 PM', lugar: 'En su apartamento encima de la Clínica' },
                ],
                especiales: [
                    { dia: 'Martes y Jueves', detalle: '9:00 AM – 4:00 PM dentro de la Clínica realizando chequeos médicos a vecinos' },
                    { dia: 'Viernes', detalle: '5:30 PM – 10:00 PM en el Salón Fruta Estelar' },
                    { dia: 'Lluvia', detalle: 'Permanece todo el día en la Clínica y su apartamento' },
                ],
            },
            eventos: [
                '2 corazones: En casa de George y Evelyn haciéndole un chequeo médico a George.',
                '4 corazones: En su clínica ofreciéndote un chequeo médico personal.',
                '6 corazones: En la tienda de Pierre haciendo aeróbic en secreto.',
                '8 corazones: En su apartamento con su radio de piloto.',
            ],
            regalos: {
                aman: ['Aceite de trufa', 'Café', 'Encurtidos', 'Súper comida', 'Vino'],
                gustan: ['Frutas', 'Vegetales cultivados', 'Té verde', 'Leche de cabra'],
                noGustan: ['Queso', 'Pan', 'Tortitas', 'Pastel de jengibre'],
                odian: ['Coral', 'Nautilo', 'Concha arcoíris', 'Erizo de mar', 'Arcilla'],
            },
            nota: 'El Café del Salón ($300) es su regalo favorito más rápido y barato.',
        },
        {
            nombre: 'Leah',
            imagen: 'Leah.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 23,
            casable: true,
            hogar: 'Cabaña de Leah (Bosque)',
            familia: 'Vive sola al sur de tu granja',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM', lugar: 'Dentro de su cabaña esculpiendo madera' },
                    { hora: '12:00 PM', lugar: 'Dibuja junto al estanque del Bosque Tizón' },
                    { hora: '4:00 PM', lugar: 'Camina al puente de la playa o regresa a su cabaña' },
                    { hora: '11:30 PM', lugar: 'Se acuesta a dormir en su cabaña' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'En su cabaña del Bosque Tizón' },
                    { hora: '12:00 PM', lugar: 'En el muelle del río al oeste de la Playa o junto al estanque del bosque' },
                    { hora: '5:00 PM', lugar: 'Vuelve a su cabaña' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'En su cabaña esculpiendo' },
                    { hora: '12:00 PM', lugar: 'Junto al río cerca de la entrada sur del pueblo' },
                    { hora: '5:00 PM', lugar: 'Regresa a su cabaña' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'En su cabaña del Bosque Tizón todo el día hasta las 4:00 PM' },
                    { hora: '4:00 PM', lugar: 'Camina al Salón Fruta Estelar (en días de semana/fines de semana)' },
                ],
                especiales: [
                    { dia: 'Lunes', detalle: '11:00 AM – 4:00 PM comprando en la tienda de Pierre' },
                    { dia: 'Viernes y Sábado', detalle: '4:00 PM – 11:40 PM en el Salón Fruta Estelar' },
                    { dia: 'Lluvia', detalle: 'En su cabaña hasta las 4:00 PM; luego va al Salón Fruta Estelar' },
                ],
            },
            eventos: [
                '2 corazones: En su cabaña hablando sobre su escultura y exposiciones.',
                '4 corazones: En su cabaña discutiendo por teléfono con su ex.',
                '6 corazones: En tu granja regalándote una escultura tallada a mano.',
                '8 corazones: En la plaza del pueblo exponiendo sus obras (si elegiste exposición).',
            ],
            regalos: {
                aman: ['Ensalada', 'Queso de cabra', 'Sopa de alcachofa', 'Salteado', 'Trufa', 'Vino', 'Muffin de amapola'],
                gustan: ['Madera noble', 'Frutas y setas silvestres', 'Huevos', 'Leche'],
                noGustan: ['Gemas', 'Minerales', 'Cerveza'],
                odian: ['Pan', 'Huevo frito', 'Pizza', 'Tortitas', 'Bollo extraño'],
            },
            nota: 'La Ensalada del Salón ($220) le encanta todo el año.',
        },
        {
            nombre: 'Maru',
            imagen: 'Maru.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 10,
            casable: true,
            hogar: 'Calle de la Montaña, 24',
            familia: 'Robin (madre), Demetrius (padre), Sebastian (hermanastro)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'En su laboratorio en Calle de la Montaña, 24' },
                    { hora: '1:30 PM', lugar: 'Se sienta en el banco junto al Centro Cívico o la fuente' },
                    { hora: '5:00 PM', lugar: 'Regresa a Calle de la Montaña, 24' },
                    { hora: '7:30 PM', lugar: 'Observando el cielo con su telescopio fuera de casa' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'En su laboratorio' },
                    { hora: '1:30 PM', lugar: 'Junto al lago de la montaña o plaza del pueblo' },
                    { hora: '7:30 PM', lugar: 'Con su telescopio fuera de casa hasta dormir (12:00 AM)' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'En su laboratorio' },
                    { hora: '1:30 PM', lugar: 'Banco junto al Centro Cívico' },
                    { hora: '5:00 PM', lugar: 'Vuelve a casa en la montaña' },
                ],
                invierno: [
                    { hora: '8:00 AM', lugar: 'En su habitación/laboratorio' },
                    { hora: '1:30 PM', lugar: 'Pasea por el Centro Cívico o vuelve temprano por el frío' },
                ],
                especiales: [
                    { dia: 'Martes y Jueves', detalle: '7:30 AM sale de casa; 9:00 AM – 4:00 PM trabaja en el mostrador de la Clínica de Harvey' },
                    { dia: 'Lluvia', detalle: 'En su laboratorio todo el día (salvo martes/jueves en la Clínica)' },
                ],
            },
            eventos: [
                '2 corazones: En el laboratorio de Demetrius analizando muestras.',
                '4 corazones: En la Clínica dejando caer un frasco médico.',
                '6 corazones: Por la noche fuera de su casa mirando las estrellas por su telescopio.',
                '8 corazones: En su cuarto presentándote a su robot MarILDA.',
            ],
            regalos: {
                aman: ['Batería', 'Coliflor', 'Diamante', 'Fresa', 'Lingote de iridio', 'Pimiento rojo', 'Sopa de calabaza', 'Tarta de ruibarbo'],
                gustan: ['Cuarzo', 'Lingotes de cobre/hierro/oro', 'Miel', 'Café'],
                noGustan: ['Setas comunes', 'Flores silvestres'],
                odian: ['Trufa', 'Jarabe de arce', 'Miel silvestre', 'Acebo', 'Pepinillos'],
            },
            nota: 'Muy fácil de encontrar los martes y jueves en la Clínica de Harvey.',
        },
        {
            nombre: 'Penny',
            imagen: 'Penny.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 2,
            casable: true,
            hogar: 'Caravana',
            familia: 'Pam (madre)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'En la caravana o leyendo junto al puente del cementerio' },
                    { hora: '12:30 PM', lugar: 'Sentada en el banco frente al Salón o bajo el árbol junto al río' },
                    { hora: '4:00 PM', lugar: 'Camina de vuelta hacia su caravana' },
                    { hora: '6:30 PM', lugar: 'Dentro de la caravana hasta dormir (9:00 PM)' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'En su caravana' },
                    { hora: '12:00 PM', lugar: 'Bajo los árboles junto al río o puente de la playa' },
                    { hora: '4:00 PM', lugar: 'Regresa a la caravana' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'En la caravana' },
                    { hora: '12:30 PM', lugar: 'Leyendo junto al Cementerio o banco de la plaza' },
                    { hora: '4:00 PM', lugar: 'Vuelve a la caravana' },
                ],
                invierno: [
                    { hora: '8:00 AM', lugar: 'En la caravana' },
                    { hora: '12:00 PM', lugar: 'Pasa la tarde leyendo en el Museo / Biblioteca' },
                    { hora: '5:00 PM', lugar: 'Regresa a la caravana' },
                ],
                especiales: [
                    { dia: 'Martes, Miércoles y Viernes', detalle: '9:00 AM recoge a Jas y Vincent; 10:00 AM – 2:00 PM da clases en el Museo; 2:00 PM – 5:50 PM los acompaña a casa' },
                    { dia: 'Lluvia', detalle: 'En la caravana o dentro del Museo por la tarde' },
                ],
            },
            eventos: [
                '2 corazones: Junto a la casa de George ayudándolo a recoger el correo.',
                '4 corazones: En su caravana limpiando el desorden de Pam.',
                '6 corazones: En su caravana probando su plato experimental.',
                '8 corazones: En el Bosque Tizón de excursión escolar con Jas y Vincent.',
            ],
            regalos: {
                aman: ['Melón', 'Esmeralda', 'Diamante', 'Amapola', 'Lenguado', 'Plato rojo', 'Tarta de raíces'],
                gustan: ['Diente de león', 'Puerro', 'Leche', 'Libros'],
                noGustan: ['Pescados comunes', 'Huevos de pato'],
                odian: ['Cerveza', 'Vino', 'Hidromiel', 'Cerveza pálida', 'Pluma de pato', 'Lana', 'Arcilla'],
            },
            nota: 'Odia todo tipo de alcohol. El Melón y la Amapola en Verano le encantan.',
        },
        {
            nombre: 'Sam',
            imagen: 'Sam.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 17,
            casable: true,
            hogar: 'Calle del Sauce, 1',
            familia: 'Jodi (madre), Kent (padre), Vincent (hermano)',
            horariosEstacion: {
                primavera: [
                    { hora: '10:40 AM', lugar: 'En su habitación practicando guitarra o frente a su casa' },
                    { hora: '1:30 PM', lugar: 'Patina frente a la casa de Emily y Haley en Calle del Sauce' },
                    { hora: '5:00 PM', lugar: 'Pasea junto al puente norte o vuelve a Calle del Sauce, 1' },
                    { hora: '7:30 PM', lugar: 'En su habitación hasta dormir (11:00 PM)' },
                ],
                verano: [
                    { hora: '10:40 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '1:00 PM', lugar: 'En la Playa mirando el mar o patinando en Calle del Sauce' },
                    { hora: '5:00 PM', lugar: 'Vuelve a Calle del Sauce, 1' },
                ],
                otono: [
                    { hora: '10:40 AM', lugar: 'En su habitación' },
                    { hora: '1:30 PM', lugar: 'Patinando fuera de su casa o junto al río del pueblo' },
                    { hora: '5:00 PM', lugar: 'Regresa a Calle del Sauce, 1' },
                ],
                invierno: [
                    { hora: '10:40 AM', lugar: 'En su habitación tocando música' },
                    { hora: '2:00 PM', lugar: 'En casa de Sebastian (si es sábado) o en su sala' },
                ],
                especiales: [
                    { dia: 'Lunes y Miércoles', detalle: '12:50 PM – 5:00 PM trabajando en MercaJoja (si cerró Joja, trabaja en el Museo)' },
                    { dia: 'Viernes', detalle: '3:00 PM – 9:30 PM jugando al billar con Sebastian en el Salón Fruta Estelar' },
                    { dia: 'Lluvia', detalle: 'En su casa todo el día (salvo viernes por la tarde que va al Salón)' },
                ],
            },
            eventos: [
                '2 corazones: En su casa improvisando con su banda junto a Sebastian.',
                '3 corazones (Año 1): En la playa con Vincent hablando de su padre Kent.',
                '4 corazones: En su casa rompiendo huevos delante de Jodi.',
                '6 corazones: En la plaza haciendo trucos con el monopatín.',
                '8 corazones: En la parada del autobús yendo al concierto en Ciudad Zuzu.',
            ],
            regalos: {
                aman: ['Bollito de arce', 'Higo chumbo', 'Ojo de tigre', 'Pizza'],
                gustan: ['Joja-Cola', 'Huevos', 'Café'],
                noGustan: ['Verduras sin cocinar', 'Flores'],
                odian: ['Mayonesa', 'Pepinillos', 'Carbón', 'Lingotes de metal', 'Leña'],
            },
            nota: 'La Pizza del Salón ($600) y la Joja-Cola de la máquina ($75) son sus regalos más prácticos.',
        },
        {
            nombre: 'Sebastian',
            imagen: 'Sebastian.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 10,
            casable: true,
            hogar: 'Calle de la Montaña, 24',
            familia: 'Robin (madre), Demetrius (padrastro), Maru (hermanastra)',
            horariosEstacion: {
                primavera: [
                    { hora: '10:30 AM', lugar: 'En su sótano frente al ordenador (requiere 2 corazones para entrar)' },
                    { hora: '3:00 PM', lugar: 'Sube a la cocina de su casa a por comida' },
                    { hora: '3:30 PM', lugar: 'Baja de nuevo a su sótano' },
                    { hora: '6:30 PM', lugar: 'Sale a fumar junto al lago de la montaña' },
                    { hora: '9:30 PM', lugar: 'Regresa a su sótano hasta dormir (12:00 AM)' },
                ],
                verano: [
                    { hora: '10:30 AM', lugar: 'En su sótano' },
                    { hora: '3:00 PM', lugar: 'Cocina de su casa' },
                    { hora: '6:30 PM', lugar: 'Junto al lago de la montaña' },
                ],
                otono: [
                    { hora: '10:30 AM', lugar: 'En su sótano' },
                    { hora: '3:00 PM', lugar: 'Cocina de Calle de la Montaña, 24' },
                    { hora: '6:30 PM', lugar: 'Lago de la montaña' },
                ],
                invierno: [
                    { hora: '10:30 AM', lugar: 'En su sótano' },
                    { hora: '3:00 PM', lugar: 'Cocina de su casa' },
                    { hora: '6:30 PM', lugar: 'Junto al lago de la montaña' },
                ],
                especiales: [
                    { dia: 'Viernes', detalle: '3:00 PM – 9:30 PM jugando al billar con Sam en el Salón Fruta Estelar' },
                    { dia: 'Sábado', detalle: '12:30 PM – 5:30 PM visita la habitación de Sam en Calle del Sauce, 1' },
                    { dia: 'Lluvia', detalle: '10:30 AM – 5:00 PM en la Playa al final del muelle o en el Salón por la tarde' },
                ],
            },
            eventos: [
                '2 corazones: En su sótano hablando de su trabajo de programación.',
                '4 corazones: En el garaje reparando su motocicleta.',
                '6 corazones: En su sótano jugando rol de mesa con Sam.',
                '8 corazones: En el muelle de la playa bajo la lluvia compartiendo su paraguas.',
            ],
            regalos: {
                aman: ['Huevo de rana', 'Huevo sombrío', 'Lágrima helada', 'Obsidiana', 'Sashimi', 'Sopa de calabaza'],
                gustan: ['Cuarzo', 'Café', 'Pescado (en Sashimi)'],
                noGustan: ['Flores', 'Frutas comunes'],
                odian: ['Arcilla', 'Desayuno inglés', 'Tortilla', 'Leche', 'Cerveza'],
            },
            nota: 'Antes de tener 2 corazones, espéralo a las 3:00 PM en la cocina, a las 6:30 PM en el lago o los viernes en el Salón.',
        },
        {
            nombre: 'Shane',
            imagen: 'Shane.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 20,
            casable: true,
            hogar: 'Rancho de Marnie',
            familia: 'Marnie (tía), Jas (ahijada)',
            horariosEstacion: {
                primavera: [
                    { hora: '7:00 AM', lugar: 'Sale del Rancho de Marnie caminando hacia el pueblo' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Trabajando en MercaJoja (reponiendo estanterías)' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                    { hora: '11:30 PM', lugar: 'Regresa al Rancho de Marnie a dormir' },
                ],
                verano: [
                    { hora: '7:00 AM', lugar: 'Sale del Rancho de Marnie' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Trabajando en MercaJoja' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                otono: [
                    { hora: '7:00 AM', lugar: 'Sale del Rancho de Marnie' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Trabajando en MercaJoja' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                invierno: [
                    { hora: '7:00 AM', lugar: 'Sale del Rancho de Marnie' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Trabajando en MercaJoja' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                especiales: [
                    { dia: 'Si MercaJoja cerró', detalle: '9:00 AM – 1:00 PM en el Rancho de Marnie; 1:30 PM en la tienda de Pierre; 5:00 PM en el Salón' },
                    { dia: 'Sábado y Domingo', detalle: '9:00 AM – 5:00 PM en el Rancho de Marnie o tienda de Pierre; noches en el Salón' },
                ],
            },
            eventos: [
                '2 corazones: En el muelle del Bosque Tizón por la noche (8:00 PM – 12:00 AM).',
                '4 corazones: En el Rancho de Marnie encontrándolo inconsciente.',
                '6 corazones: En el Bosque Tizón durante una tormenta o lluvia.',
                '8 corazones: En el Rancho de Marnie enseñándote sus gallinas azules.',
            ],
            regalos: {
                aman: ['Bocaditos de pimiento', 'Cerveza', 'Chile', 'Pizza'],
                gustan: ['Huevos', 'Frutas en general', 'Café'],
                noGustan: ['Flores', 'Gemas comunes'],
                odian: ['Encurtidos', 'Cuarzo', 'Algas', 'Basura'],
            },
            nota: 'Todas las noches sin excepción va al Salón Fruta Estelar desde las 5:30 PM.',
        },

        // --- OTROS VECINOS DEL PUEBLO ---
        {
            nombre: 'Caroline',
            imagen: 'Caroline.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 7,
            casable: false,
            hogar: 'Tienda de Pierre',
            familia: 'Pierre (esposo), Abigail (hija)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'En la cocina de la tienda de Pierre o en su invernadero de té' },
                    { hora: '1:30 PM', lugar: 'Plaza central charlando con Jodi' },
                    { hora: '4:00 PM', lugar: 'Jardín central o regresa a la tienda' },
                    { hora: '6:00 PM', lugar: 'En su sala de estar en la tienda de Pierre hasta dormir (9:00 PM)' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'En su cocina o invernadero de té' },
                    { hora: '1:30 PM', lugar: 'Plaza central junto a la fuente' },
                    { hora: '6:00 PM', lugar: 'En la tienda de Pierre' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'Cocina de la tienda de Pierre' },
                    { hora: '1:30 PM', lugar: 'Plaza central con Jodi' },
                    { hora: '6:00 PM', lugar: 'En la tienda de Pierre' },
                ],
                invierno: [
                    { hora: '8:00 AM', lugar: 'En la tienda de Pierre o Museo por la tarde' },
                    { hora: '6:00 PM', lugar: 'En la tienda de Pierre' },
                ],
                especiales: [
                    { dia: 'Martes', detalle: '1:00 PM – 4:00 PM organiza la clase de aeróbic en su sala de estar' },
                    { dia: 'Miércoles', detalle: '12:00 PM – 5:00 PM pasea junto a la fuente del pueblo' },
                    { dia: 'Lluvia', detalle: 'Permanece dentro de la tienda de Pierre todo el día' },
                ],
            },
            eventos: [
                '2 corazones: Entra por la puerta trasera de su cocina (9:00 AM – 5:00 PM) para recibir el Brotado de té.',
                '6 corazones: En la tienda de Pierre discutiendo con Abigail.',
            ],
            regalos: {
                aman: ['Té verde', 'Taco de pescado', 'Lentejuela de verano', 'Curry tropical'],
                gustan: ['Narciso', 'Hojas de té', 'Flores cultivadas'],
                noGustan: ['Huevos', 'Leche', 'Pescado crudo'],
                odian: ['Cuarzo', 'Mayonesa', 'Acebo', 'Amaranto'],
            },
            nota: 'Al llegar a 2 corazones, visita su invernadero trasero para conseguir la receta del Brotado de té.',
        },
        {
            nombre: 'Clint',
            imagen: 'Clint.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 26,
            casable: false,
            hogar: 'Herrería',
            familia: 'Vive solo en la herrería',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'Detrás del mostrador de la Herrería atendiendo pedidos' },
                    { hora: '4:00 PM – 7:00 PM', lugar: 'Cierra el mostrador y trabaja en el yunque de la Herrería' },
                    { hora: '7:00 PM – 12:00 AM', lugar: 'En el Salón Fruta Estelar cenando' },
                ],
                verano: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'En la Herrería' },
                    { hora: '7:00 PM – 12:00 AM', lugar: 'En el Salón Fruta Estelar' },
                ],
                otono: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'En la Herrería' },
                    { hora: '7:00 PM – 12:00 AM', lugar: 'En el Salón Fruta Estelar' },
                ],
                invierno: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'En la Herrería' },
                    { hora: '7:00 PM – 12:00 AM', lugar: 'En el Salón Fruta Estelar' },
                ],
                especiales: [
                    { dia: 'Viernes (Centro Cívico completo)', detalle: '9:00 AM – 4:00 PM pasa el día en la sala de calderas del Centro Cívico' },
                ],
            },
            eventos: [
                '3 corazones: En el Salón Fruta Estelar pidiéndote consejo sobre Emily.',
                '6 corazones: Fuera de su herrería intentando invitar a salir a Emily.',
            ],
            regalos: {
                aman: ['Amatista', 'Aguamarina', 'Esmeralda', 'Jade', 'Rubí', 'Topacio', 'Lingote de oro', 'Lingote de iridio', 'Omnigeoda', 'Risotto de helecho'],
                gustan: ['Lingote de cobre', 'Lingote de hierro'],
                noGustan: ['Flores', 'Frutas', 'Vegetales'],
                odian: ['Acebo', 'Arcilla', 'Cuarzo', 'Flores silvestres'],
            },
            nota: 'Si está mejorando tu herramienta no atiende pedidos, pero igualmente acepta regalos.',
        },
        {
            nombre: 'Demetrius',
            imagen: 'Demetrius.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 19,
            casable: false,
            hogar: 'Calle de la Montaña, 24',
            familia: 'Robin (esposa), Maru (hija), Sebastian (hijastro)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'En su laboratorio en Calle de la Montaña, 24' },
                    { hora: '11:00 AM', lugar: 'Sale fuera de casa a observar el acantilado/plantas' },
                    { hora: '2:00 PM', lugar: 'Junto al lago de la montaña tomando muestras' },
                    { hora: '7:00 PM', lugar: 'Regresa a casa con Robin hasta dormir (10:30 PM)' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'En su laboratorio' },
                    { hora: '11:30 AM', lugar: 'Junto a la fuente de Pueblo Pelícano o lago de la montaña' },
                    { hora: '7:00 PM', lugar: 'Regresa a Calle de la Montaña, 24' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'En su laboratorio' },
                    { hora: '2:00 PM', lugar: 'Junto al lago de la montaña' },
                    { hora: '7:00 PM', lugar: 'En su casa' },
                ],
                invierno: [
                    { hora: '8:00 AM – 7:00 PM', lugar: 'Permanece en su laboratorio investigando casi todo el día' },
                ],
                especiales: [
                    { dia: 'Viernes', detalle: '5:00 PM – 11:00 PM bailando con Robin en el Salón Fruta Estelar' },
                    { dia: 'Lluvia', detalle: 'En su laboratorio todo el día' },
                ],
            },
            eventos: [
                '6 corazones: En su casa discutiendo con Robin sobre si el tomate es fruta o verdura.',
            ],
            regalos: {
                aman: ['Fresa', 'Arroz con leche', 'Estofado de judías', 'Helado'],
                gustan: ['Frutas de árbol', 'Huevos', 'Setas lila'],
                noGustan: ['Gemas', 'Pescado'],
                odian: ['Acebo', 'Arcilla', 'Cuarzo'],
            },
            nota: 'Al alcanzar 25,000g de ganancias totales, te visita para instalar la cueva de murciélagos o setas.',
        },
        {
            nombre: 'Enano',
            imagen: 'Dwarf.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 22,
            casable: false,
            hogar: 'Minas (entrada derecha)',
            familia: 'Desconocida',
            horariosEstacion: {
                primavera: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Dentro de la cueva a la derecha de la entrada de las Minas' }],
                verano: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Dentro de la cueva a la derecha de la entrada de las Minas' }],
                otono: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Dentro de la cueva a la derecha de la entrada de las Minas' }],
                invierno: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Dentro de la cueva a la derecha de la entrada de las Minas' }],
                especiales: [{ dia: 'Todos los días', detalle: 'Nunca sale de la cueva; requiere pico de acero o bomba para abrir el paso' }],
            },
            eventos: [
                'Al entregar los 4 Rollos Enanos al Museo, desbloqueas su idioma y puedes comprarle bombas y elixires.',
            ],
            regalos: {
                aman: ['Amatista', 'Aguamarina', 'Esmeralda', 'Jade', 'Rubí', 'Topacio', 'Limonita', 'Omnigeoda', 'Anguila de lava'],
                gustan: ['Cuarzo', 'Rollos enanos (I-IV)', 'Artefactos'],
                noGustan: ['Comida de la superficie', 'Flores'],
                odian: ['Arcilla', 'Acebo', 'Madera', 'Pescado común'],
            },
            nota: 'Necesitas entregar los 4 Rollos Enanos al Museo para entenderlo y subir amistad.',
        },
        {
            nombre: 'Evelyn',
            imagen: 'Evelyn.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 20,
            casable: false,
            hogar: 'Calle del Río, 1',
            familia: 'George (esposo), Alex (nieto)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'Cocinando en Calle del Río, 1' },
                    { hora: '10:30 AM', lugar: 'Regando los maceteros de flores de Pueblo Pelícano' },
                    { hora: '1:00 PM', lugar: 'Sentada en la plaza central' },
                    { hora: '4:30 PM', lugar: 'Vuelve a Calle del Río, 1 a preparar la cena (duerme 9:30 PM)' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'En Calle del Río, 1' },
                    { hora: '10:30 AM', lugar: 'Jardines y maceteros de la plaza' },
                    { hora: '4:30 PM', lugar: 'De vuelta en Calle del Río, 1' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'En Calle del Río, 1' },
                    { hora: '10:30 AM', lugar: 'Cuidando flores de la plaza' },
                    { hora: '4:30 PM', lugar: 'En Calle del Río, 1' },
                ],
                invierno: [
                    { hora: '8:00 AM – 9:30 PM', lugar: 'Permanece en Calle del Río, 1 (salvo días de clínica)' },
                ],
                especiales: [
                    { dia: 'Días 2 y 23 de cada estación', detalle: '10:30 AM – 4:00 PM visita la Clínica de Harvey para chequeo médico' },
                    { dia: 'Lluvia', detalle: 'Permanece dentro de Calle del Río, 1 todo el día' },
                ],
            },
            eventos: [
                '4 corazones: En su cocina te enseña la receta de las Galletas.',
            ],
            regalos: {
                aman: ['Diamante', 'Pastel de chocolate', 'Relleno', 'Remolacha', 'Rosa hada', 'Tulipán'],
                gustan: ['Narciso', 'Leche', 'Flores cultivadas'],
                noGustan: ['Pescado', 'Verduras crudas'],
                odian: ['Ajo', 'Almeja', 'Acebo', 'Sashimi', 'Makis'],
            },
            nota: 'Los Tulipanes en Primavera y la Rosa hada en Otoño le encantan.',
        },
        {
            nombre: 'George',
            imagen: 'George.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 24,
            casable: false,
            hogar: 'Calle del Río, 1',
            familia: 'Evelyn (esposa), Alex (nieto)',
            horariosEstacion: {
                primavera: [
                    { hora: '6:30 AM', lugar: 'En la sala de Calle del Río, 1 viendo la televisión' },
                    { hora: '12:00 PM', lugar: 'Sale fuera de su casa bajo el árbol' },
                    { hora: '3:00 PM', lugar: 'Vuelve dentro de la casa frente al televisor (duerme 10:00 PM)' },
                ],
                verano: [
                    { hora: '6:30 AM', lugar: 'En Calle del Río, 1' },
                    { hora: '12:00 PM', lugar: 'Fuera de su casa bajo el árbol' },
                    { hora: '3:00 PM', lugar: 'En la sala frente al televisor' },
                ],
                otono: [
                    { hora: '6:30 AM', lugar: 'En Calle del Río, 1' },
                    { hora: '12:00 PM', lugar: 'Fuera de su casa bajo el árbol' },
                    { hora: '3:00 PM', lugar: 'En la sala de su casa' },
                ],
                invierno: [
                    { hora: '6:30 AM – 10:00 PM', lugar: 'Dentro de Calle del Río, 1 todo el día por el frío' },
                ],
                especiales: [
                    { dia: 'Día 23 de cada estación', detalle: '10:30 AM – 4:00 PM en la Clínica de Harvey junto a Evelyn' },
                    { dia: 'Domingos', detalle: 'Va al altar de Yoba en la tienda de Pierre por la mañana' },
                ],
            },
            eventos: [
                '6 corazones: En su sala hablando sobre su accidente en las minas.',
            ],
            regalos: {
                aman: ['Puerro', 'Setas salteadas'],
                gustan: ['Narciso', 'Café', 'Frutas'],
                noGustan: ['Flores silvestres', 'Huevos'],
                odian: ['Arcilla', 'Cuarzo', 'Diente de león', 'Acebo'],
            },
            nota: 'El Puerro en Primavera es el regalo más fácil y gratis para él.',
        },
        {
            nombre: 'Gus',
            imagen: 'Gus.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 8,
            casable: false,
            hogar: 'Salón Fruta Estelar',
            familia: 'Vive en el Salón',
            horariosEstacion: {
                primavera: [
                    { hora: '8:30 AM', lugar: 'En su habitación o cocina del Salón Fruta Estelar' },
                    { hora: '12:00 PM – 12:00 AM', lugar: 'Detrás de la barra del Salón Fruta Estelar' },
                ],
                verano: [
                    { hora: '8:30 AM', lugar: 'En el Salón Fruta Estelar' },
                    { hora: '12:00 PM – 12:00 AM', lugar: 'Atendiendo la barra del Salón' },
                ],
                otono: [
                    { hora: '8:30 AM', lugar: 'En el Salón Fruta Estelar' },
                    { hora: '12:00 PM – 12:00 AM', lugar: 'Atendiendo la barra del Salón' },
                ],
                invierno: [
                    { hora: '8:30 AM', lugar: 'En el Salón Fruta Estelar' },
                    { hora: '12:00 PM – 12:00 AM', lugar: 'Atendiendo la barra del Salón' },
                ],
                especiales: [
                    { dia: 'Lunes y Martes (mañana)', detalle: '10:00 AM – 11:30 AM comprando en la tienda de Pierre' },
                    { dia: '4 de Otoño', detalle: '10:30 AM – 4:00 PM chequeo médico en la Clínica de Harvey' },
                ],
            },
            eventos: [
                '4 corazones: En el Salón ayudándolo con Linus o las cuentas del bar.',
                '5 corazones: Te envía por correo la receta de la Mini-rocola.',
            ],
            regalos: {
                aman: ['Diamante', 'Naranja', 'Taco de pescado', 'Curry tropical', 'Escargot'],
                gustan: ['Café', 'Frutas de árbol'],
                noGustan: ['Pescado crudo', 'Gemas comunes'],
                odian: ['Ensalada de col', 'Acebo', 'Cuarzo', 'Arcilla'],
            },
            nota: 'Siempre está disponible de 12:00 PM a 12:00 AM detrás de la barra del Salón.',
        },
        {
            nombre: 'Jas',
            imagen: 'Jas.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 4,
            casable: false,
            hogar: 'Rancho de Marnie',
            familia: 'Marnie (tía), Shane (padrino)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM', lugar: 'Dentro del Rancho de Marnie' },
                    { hora: '11:00 AM', lugar: 'Saltando a la comba bajo el árbol al norte del Rancho' },
                    { hora: '3:00 PM – 9:00 PM', lugar: 'Dentro del Rancho de Marnie hasta dormir' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'En el Rancho de Marnie' },
                    { hora: '11:00 AM', lugar: 'Bajo el árbol al norte del Rancho (o en la Playa los sábados)' },
                    { hora: '3:00 PM', lugar: 'Dentro del Rancho de Marnie' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'En el Rancho de Marnie' },
                    { hora: '11:00 AM', lugar: 'Saltando a la comba fuera del Rancho' },
                    { hora: '3:00 PM', lugar: 'Dentro del Rancho de Marnie' },
                ],
                invierno: [
                    { hora: '9:00 AM – 9:00 PM', lugar: 'Dentro del Rancho de Marnie (salvo días de clase con Penny)' },
                ],
                especiales: [
                    { dia: 'Martes, Miércoles y Viernes', detalle: '9:00 AM – 2:00 PM clases con Penny y Vincent en el Museo; 4:20 PM vuelve al Rancho' },
                    { dia: '18 de Invierno', detalle: '10:30 AM – 4:00 PM visita la Clínica de Harvey con Marnie' },
                ],
            },
            eventos: [
                'Sus eventos ocurren junto a Penny (8 corazones) y Shane.',
            ],
            regalos: {
                aman: ['Pastel rosa', 'Pudin de ciruela', 'Rosa hada', 'Caja de hadas', 'Muñeco antiguo'],
                gustan: ['Narciso', 'Leche', 'Frutas dulces'],
                noGustan: ['Verduras', 'Café'],
                odian: ['Alcohol', 'Pescado', 'Arcilla', 'Triple espresso'],
            },
            nota: 'Como es niña, odia cualquier bebida alcohólica o con café.',
        },
        {
            nombre: 'Jodi',
            imagen: 'Jodi.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 11,
            casable: false,
            hogar: 'Calle del Sauce, 1',
            familia: 'Kent (esposo), Sam y Vincent (hijos)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'Limpiando o cocinando en Calle del Sauce, 1' },
                    { hora: '11:30 AM', lugar: 'Comprando en la tienda de Pierre o charlando con Caroline en la plaza' },
                    { hora: '4:00 PM', lugar: 'Regresa a Calle del Sauce, 1 a preparar la cena (duerme 9:30 PM)' },
                ],
                verano: [
                    { hora: '8:00 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '11:30 AM', lugar: 'Tienda de Pierre o fuente del pueblo' },
                    { hora: '4:00 PM', lugar: 'En Calle del Sauce, 1' },
                ],
                otono: [
                    { hora: '8:00 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '11:30 AM', lugar: 'Tienda de Pierre o plaza central' },
                    { hora: '4:00 PM', lugar: 'En Calle del Sauce, 1' },
                ],
                invierno: [
                    { hora: '8:00 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '12:00 PM', lugar: 'Tienda de Pierre (algunos días) o en casa todo el día' },
                ],
                especiales: [
                    { dia: 'Martes', detalle: '1:00 PM – 4:00 PM clase de aeróbic en la tienda de Pierre' },
                    { dia: 'Domingos', detalle: 'Va al altar de Yoba en la tienda de Pierre por la mañana' },
                    { dia: '18 de Primavera', detalle: 'Chequeo médico en la Clínica de Harvey' },
                ],
            },
            eventos: [
                '4 corazones: Te invita a cenar a las 7:00 PM en su casa (lleva una Perca gigante).',
            ],
            regalos: {
                aman: ['Diamante', 'Anguila frita', 'Berenjena al parmesano', 'Estofado vegetal', 'Perca crujiente', 'Tarta de ruibarbo', 'Tortitas'],
                gustan: ['Huevos', 'Leche', 'Frutas de árbol'],
                noGustan: ['Ajo', 'Pescado crudo'],
                odian: ['Narciso', 'Diente de león', 'Especias', 'Acebo'],
            },
            nota: 'Las Tortitas o el Diamante son sus regalos favoritos más sencillos.',
        },
        {
            nombre: 'Kent',
            imagen: 'Kent.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 4,
            casable: false,
            hogar: 'Calle del Sauce, 1 (Año 2+)',
            familia: 'Jodi (esposa), Sam y Vincent (hijos)',
            horariosEstacion: {
                primavera: [
                    { hora: '7:00 AM', lugar: 'De pie bajo el árbol junto al río frente a Calle del Sauce, 1' },
                    { hora: '11:00 AM', lugar: 'Pasea por la plaza central o la carpintería de Robin' },
                    { hora: '5:00 PM', lugar: 'Regresa a Calle del Sauce, 1 a cenar (duerme 10:00 PM)' },
                ],
                verano: [
                    { hora: '7:00 AM', lugar: 'Frente a Calle del Sauce, 1' },
                    { hora: '11:00 AM', lugar: 'Plaza del pueblo o Playa por la tarde' },
                    { hora: '5:00 PM', lugar: 'En Calle del Sauce, 1' },
                ],
                otono: [
                    { hora: '7:00 AM', lugar: 'Frente a Calle del Sauce, 1' },
                    { hora: '11:00 AM', lugar: 'Carpintería o plaza del pueblo' },
                    { hora: '5:00 PM', lugar: 'En Calle del Sauce, 1' },
                ],
                invierno: [
                    { hora: '8:00 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '12:00 PM', lugar: 'Plaza del pueblo o en casa' },
                ],
                especiales: [
                    { dia: 'Viernes', detalle: '5:00 PM – 11:00 PM en el Salón Fruta Estelar junto a Jodi' },
                    { dia: 'Domingos', detalle: 'Por la tarde va bajo el árbol junto al lago del Bosque Tizón' },
                ],
            },
            eventos: [
                '3 corazones: En su cocina con Jodi hablando sobre el sonido de las palomitas de maíz.',
            ],
            regalos: {
                aman: ['Avellanas tostadas', 'Risotto de helecho'],
                gustan: ['Huevos', 'Frutas', 'Narciso'],
                noGustan: ['Tortilla', 'Leche'],
                odian: ['Algas', 'Leche', 'Tortilla', 'Acebo', 'Sashimi'],
            },
            nota: 'No aparece en el pueblo hasta el 1 de Primavera del Año 2.',
        },
        {
            nombre: 'Krobus',
            imagen: 'Krobus.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 1,
            casable: false,
            hogar: 'Las Cloacas',
            familia: 'Monstruo de las sombras',
            horariosEstacion: {
                primavera: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Siempre dentro de su tienda en Las Cloacas (requiere Llave Oxidada)' }],
                verano: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Siempre dentro de su tienda en Las Cloacas' }],
                otono: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Siempre dentro de su tienda en Las Cloacas' }],
                invierno: [{ hora: '6:00 AM – 2:00 AM', lugar: 'Siempre dentro de su tienda en Las Cloacas' }],
                especiales: [{ dia: 'Viernes', detalle: 'Vende 1 Aspersor de Iridio (10,000g) y guarda silencio por respeto' }],
            },
            eventos: [
                '10 corazones: Regálale el Colgante Fantasmal del Mercader del Desierto para invitarlo a vivir contigo.',
            ],
            regalos: {
                aman: ['Calabaza', 'Diamante', 'Huevo del vacío', 'Mayonesa del vacío', 'Lingote de iridio', 'Rábano picante silvestre', 'Compendio de monstruos'],
                gustan: ['Lingote de oro', 'Cuarzo', 'Esencia sombría', 'Esencia solar'],
                noGustan: ['Comida cocinada (mayoría)', 'Flores'],
                odian: ['Ajo', 'Acebo', 'Arcilla', 'Pescados comunes'],
            },
            nota: 'La Calabaza en Otoño y el Huevo del vacío son sus mejores regalos.',
        },
        {
            nombre: 'Leo',
            imagen: 'Leo.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 26,
            casable: false,
            hogar: 'Isla Jengibre / Valle',
            familia: 'Adoptado por los loros (y luego Linus)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM', lugar: 'En su choza de Isla Jengibre (o casa del árbol tras 6 corazones)' },
                    { hora: '12:00 PM', lugar: 'Playa oeste de Isla Jengibre (o junto a Linus/niños en el Valle)' },
                    { hora: '6:00 PM – 9:00 PM', lugar: 'Regresa a su choza o casa del árbol' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'Choza de Isla Jengibre / casa del árbol' },
                    { hora: '12:00 PM', lugar: 'Acantilado de los loros o playa (en el Valle juega con Jas y Vincent)' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'Choza de Isla Jengibre / casa del árbol' },
                    { hora: '12:00 PM', lugar: 'Jungla de la isla o Montaña del Valle' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'Choza de Isla Jengibre / casa del árbol' },
                    { hora: '12:00 PM', lugar: 'En la isla o en el Museo con Penny (tras 6 corazones)' },
                ],
                especiales: [
                    { dia: 'Tras llegar a 6 corazones', detalle: 'Se muda al Valle de Stardew (árbol al norte de Linus) y toma clases con Penny mar/mié/vie' },
                ],
            },
            eventos: [
                '2 y 4 corazones: En Isla Jengibre aprendiendo a confiar en ti junto a los loros.',
                '6 corazones: Se muda al Valle de Stardew.',
            ],
            regalos: {
                aman: ['Mango', 'Poi', 'Pluma de pato', 'Huevo de avestruz'],
                gustan: ['Raíz de taro', 'Piña', 'Jengibre', 'Pescado'],
                noGustan: ['Vegetales comunes', 'Queso'],
                odian: ['Cerveza', 'Vino', 'Café', 'Aceite', 'Lúpulo'],
            },
            nota: 'Pluma de pato y Mango son sus regalos más fáciles de conseguir.',
        },
        {
            nombre: 'Lewis',
            imagen: 'Lewis.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 7,
            casable: false,
            hogar: 'Mansión del Alcalde',
            familia: 'Alcalde de Pueblo Pelícano',
            horariosEstacion: {
                primavera: [
                    { hora: '8:30 AM', lugar: 'En el jardín de la Mansión del Alcalde' },
                    { hora: '10:00 AM', lugar: 'Camina hacia la tienda de Pierre, Herrería o fuente' },
                    { hora: '1:30 PM', lugar: 'Visita el Rancho de Marnie o recorre comercios' },
                    { hora: '5:00 PM', lugar: 'Regresa a la Mansión del Alcalde (duerme 11:00 PM)' },
                ],
                verano: [
                    { hora: '8:30 AM', lugar: 'Jardín de la Mansión del Alcalde' },
                    { hora: '10:30 AM', lugar: 'Comercios del pueblo y fuente' },
                    { hora: '5:00 PM', lugar: 'Mansión del Alcalde' },
                ],
                otono: [
                    { hora: '8:30 AM', lugar: 'Mansión del Alcalde' },
                    { hora: '10:30 AM', lugar: 'Tienda de Pierre y Rancho de Marnie' },
                    { hora: '5:00 PM', lugar: 'Mansión del Alcalde' },
                ],
                invierno: [
                    { hora: '9:00 AM', lugar: 'En la Mansión del Alcalde' },
                    { hora: '11:00 AM', lugar: 'Visita la tienda de Pierre y Herrería' },
                    { hora: '5:00 PM', lugar: 'Mansión del Alcalde' },
                ],
                especiales: [
                    { dia: 'Viernes', detalle: '5:00 PM – 11:30 PM en el Salón Fruta Estelar' },
                    { dia: '9 de Otoño', detalle: 'Chequeo médico en la Clínica de Harvey' },
                ],
            },
            eventos: [
                '6 corazones: En el pueblo por la noche hablando en secreto con Marnie.',
            ],
            regalos: {
                aman: ['Botín otoñal', 'Chile', 'Estofado vegetal', 'Ñames glaseados', 'Té verde'],
                gustan: ['Arándano', 'Patata', 'Chirivía', 'Coco'],
                noGustan: ['Leche', 'Huevos'],
                odian: ['Cuarzo', 'Acebo', 'Arcilla', 'Salmón'],
            },
            nota: 'Los Chiles en Verano y el Té verde son muy fáciles para él.',
        },
        {
            nombre: 'Linus',
            imagen: 'Linus.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 3,
            casable: false,
            hogar: 'Tienda en la Montaña',
            familia: 'Vive en armonía con la naturaleza',
            horariosEstacion: {
                primavera: [
                    { hora: '6:30 AM', lugar: 'Junto a la fogata fuera de su tienda en la Montaña' },
                    { hora: '9:30 AM', lugar: 'Recorre los arbustos al norte o cerca del Spa' },
                    { hora: '2:00 PM', lugar: 'Junto al lago de la montaña o entrada de las Minas' },
                    { hora: '7:00 PM', lugar: 'Regresa a su fogata y entra a su tienda' },
                ],
                verano: [
                    { hora: '6:30 AM', lugar: 'Junto a su fogata en la Montaña' },
                    { hora: '10:00 AM', lugar: 'Zona del Spa o lago de la montaña' },
                    { hora: '7:00 PM', lugar: 'En su tienda de campaña' },
                ],
                otono: [
                    { hora: '6:30 AM', lugar: 'Junto a su fogata' },
                    { hora: '10:00 AM', lugar: 'Buscando bayas silvestres por la Montaña' },
                    { hora: '7:00 PM', lugar: 'En su tienda de campaña' },
                ],
                invierno: [
                    { hora: '7:00 AM – 10:00 PM', lugar: 'Pasa casi todo el día dentro de su tienda de campaña o frente a la entrada del Spa' },
                ],
                especiales: [
                    { dia: 'Lluvia', detalle: 'Permanece dentro de su tienda de campaña en la Montaña' },
                ],
            },
            eventos: [
                '4 corazones: Junto a su tienda (8:00 PM – 12:00 AM) te enseña la receta del Cebo silvestre.',
            ],
            regalos: {
                aman: ['Coco', 'Fruta de cactus', 'Ñame', 'Plato del mar', 'Tarta de arándanos'],
                gustan: ['Huevos', 'Leche', 'Frutas y setas silvestres (casi todas)'],
                noGustan: ['Gemas', 'Minerales'],
                odian: ['Joja-Cola', 'Carpa', 'Cerveza', 'Piedra'],
            },
            nota: 'Le gustan casi todas las plantas silvestres que recoges por el suelo.',
        },
        {
            nombre: 'Mago (Rasmodius)',
            imagen: 'Wizard.png',
            cumpleEstacion: 'Invierno',
            cumpleDia: 17,
            casable: false,
            hogar: 'Torre del Mago',
            familia: 'Vive solo al oeste del Bosque Tizón',
            horariosEstacion: {
                primavera: [{ hora: '6:00 AM – 11:00 PM', lugar: 'Siempre dentro de la Torre del Mago' }],
                verano: [{ hora: '6:00 AM – 11:00 PM', lugar: 'Siempre dentro de la Torre del Mago' }],
                otono: [{ hora: '6:00 AM – 11:00 PM', lugar: 'Siempre dentro de la Torre del Mago' }],
                invierno: [{ hora: '6:00 AM – 11:00 PM', lugar: 'Siempre dentro de la Torre del Mago' }],
                especiales: [{ dia: 'Festivales', detalle: 'Observa los festivales desde las afueras sin moverse' }],
            },
            eventos: [
                'Centro Cívico: Te invita a su torre para leer las tabletas Junimo.',
                '4 corazones: Puedes bajar a su sótano y usar el Santuario de las Ilusiones (500g).',
            ],
            regalos: {
                aman: ['Esencia sombría', 'Esencia solar', 'Seta lila', 'Superpepino', 'Libro de misterios'],
                gustan: ['Cuarzo', 'Geodas', 'Frutas extrañas'],
                noGustan: ['Comida común', 'Huevos'],
                odian: ['Piedra', 'Arcilla', 'Acebo', 'Forraje común'],
            },
            nota: 'La Esencia solar y sombría de las Minas son sus regalos más fáciles.',
        },
        {
            nombre: 'Marnie',
            imagen: 'Marnie.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 18,
            casable: false,
            hogar: 'Rancho de Marnie',
            familia: 'Shane (sobrino), Jas (sobrina)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'Atendiendo el mostrador del Rancho de Marnie (Mié a Dom)' },
                    { hora: '4:00 PM', lugar: 'Cierra el mostrador y pasa a su cocina' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                verano: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'Mostrador del Rancho de Marnie (Mié a Dom)' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                otono: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'Mostrador del Rancho de Marnie (Mié a Dom)' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                invierno: [
                    { hora: '9:00 AM – 4:00 PM', lugar: 'Mostrador del Rancho de Marnie (Mié a Dom)' },
                    { hora: '5:30 PM – 11:00 PM', lugar: 'En el Salón Fruta Estelar' },
                ],
                especiales: [
                    { dia: 'Lunes y Martes', detalle: 'No atiende la tienda: Lunes va a Pierre (9:00 AM) y Martes a aeróbic (1:00 PM)' },
                ],
            },
            eventos: [
                '3 corazones: Te pide llevarle un Amaranto para sus animales.',
                '6 corazones: Con Lewis en el pueblo por la noche.',
            ],
            regalos: {
                aman: ['Diamante', 'Almuerzo del granjero', 'Pastel rosa', 'Tarta de calabaza'],
                gustan: ['Huevos', 'Leche', 'Cuarzo'],
                noGustan: ['Pescado', 'Verduras crudas'],
                odian: ['Arcilla', 'Acebo', 'Algas'],
            },
            nota: 'Recuerda: lunes y martes no atiende la tienda de animales ni heno.',
        },
        {
            nombre: 'Pam',
            imagen: 'Pam.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 18,
            casable: false,
            hogar: 'Caravana',
            familia: 'Penny (hija)',
            horariosEstacion: {
                primavera: [
                    { hora: '8:00 AM', lugar: 'En su caravana' },
                    { hora: '10:10 AM – 5:00 PM', lugar: 'En la Parada del Autobús (si el bus está reparado)' },
                    { hora: '5:00 PM – 12:00 AM', lugar: 'En el Salón Fruta Estelar' },
                ],
                verano: [
                    { hora: '10:10 AM – 5:00 PM', lugar: 'Parada del Autobús' },
                    { hora: '5:00 PM – 12:00 AM', lugar: 'Salón Fruta Estelar' },
                ],
                otono: [
                    { hora: '10:10 AM – 5:00 PM', lugar: 'Parada del Autobús' },
                    { hora: '5:00 PM – 12:00 AM', lugar: 'Salón Fruta Estelar' },
                ],
                invierno: [
                    { hora: '10:10 AM – 5:00 PM', lugar: 'Parada del Autobús' },
                    { hora: '5:00 PM – 12:00 AM', lugar: 'Salón Fruta Estelar' },
                ],
                especiales: [
                    { dia: 'Si el Autobús NO está reparado', detalle: '12:00 PM – 4:00 PM en MercaJoja; 4:30 PM – 12:00 AM en el Salón' },
                    { dia: '25 de Primavera', detalle: 'Chequeo médico en la Clínica de Harvey (10:30 AM)' },
                ],
            },
            eventos: [
                '9 corazones: Tras construirle la casa en la mejora comunitaria de Robin.',
            ],
            regalos: {
                aman: ['Cerveza', 'Cerveza pálida', 'Chirivía', 'Hidromiel', 'Fruta de cactus', 'Ñames glaseados', 'Sopa de chirivía', 'Piña colada'],
                gustan: ['Narciso', 'Leche', 'Patata'],
                noGustan: ['Flores silvestres', 'Gemas'],
                odian: ['Pulpo', 'Calamar', 'Acebo', 'Arcilla'],
            },
            nota: 'La Chirivía en Primavera ($20 la semilla) y la Cerveza son sus regalos más baratos.',
        },
        {
            nombre: 'Pierre',
            imagen: 'Pierre.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 26,
            casable: false,
            hogar: 'Tienda de Pierre',
            familia: 'Caroline (esposa), Abigail (hija)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Detrás del mostrador de la Tienda de Pierre' },
                    { hora: '5:00 PM – 11:00 PM', lugar: 'En la sala o cocina de la tienda hasta dormir' },
                ],
                verano: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Mostrador de la Tienda de Pierre' },
                    { hora: '5:00 PM – 11:00 PM', lugar: 'En su casa' },
                ],
                otono: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Mostrador de la Tienda de Pierre' },
                    { hora: '5:00 PM – 11:00 PM', lugar: 'En su casa' },
                ],
                invierno: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Mostrador de la Tienda de Pierre' },
                    { hora: '5:00 PM – 11:00 PM', lugar: 'En su casa' },
                ],
                especiales: [
                    { dia: 'Miércoles', detalle: 'Cierra la tienda todo el día hasta completar el Centro Cívico' },
                    { dia: 'Viernes', detalle: '5:00 PM – 11:00 PM en el Salón Fruta Estelar' },
                ],
            },
            eventos: [
                '6 corazones: En su dormitorio te muestra su "alijo secreto" detrás de la estantería.',
            ],
            regalos: {
                aman: ['Calamares fritos'],
                gustan: ['Narciso', 'Diente de león', 'Huevos', 'Leche'],
                noGustan: ['Maíz', 'Ajo', 'Chirivía cruda'],
                odian: ['Tortilla', 'Maíz', 'Ajo', 'Pescado', 'Joja-Cola'],
            },
            nota: 'Su único favorito personal son los Calamares fritos (o regalos universales).',
        },
        {
            nombre: 'Robin',
            imagen: 'Robin.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 21,
            casable: false,
            hogar: 'Carpintería (Montaña, 24)',
            familia: 'Demetrius (esposo), Maru (hija), Sebastian (hijo)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Atendiendo el mostrador de la Carpintería' },
                    { hora: '5:00 PM', lugar: 'Sale fuera de casa a observar la montaña' },
                    { hora: '7:30 PM', lugar: 'Dentro de casa con Demetrius hasta dormir (9:00 PM)' },
                ],
                verano: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Mostrador de la Carpintería' },
                    { hora: '5:00 PM', lugar: 'Fuera de su casa' },
                ],
                otono: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Mostrador de la Carpintería' },
                    { hora: '5:00 PM', lugar: 'Fuera de su casa' },
                ],
                invierno: [
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Mostrador de la Carpintería' },
                    { hora: '5:00 PM', lugar: 'Dentro de casa por el frío' },
                ],
                especiales: [
                    { dia: 'Martes', detalle: 'Cierra la carpintería y va a aeróbic en la tienda de Pierre (1:00 PM – 4:00 PM)' },
                    { dia: 'Viernes', detalle: 'Cierra a las 4:00 PM y va al Salón Fruta Estelar con Demetrius' },
                ],
            },
            eventos: [
                '6 corazones: En su taller te enseña el plano del Tambor y la Flauta.',
            ],
            regalos: {
                aman: ['Queso de cabra', 'Espagueti', 'Melocotón'],
                gustan: ['Madera noble', 'Cuarzo', 'Frutas'],
                noGustan: ['Pescado', 'Minerales'],
                odian: ['Acebo', 'Arcilla'],
            },
            nota: 'El Espagueti del Salón ($240) le encanta y es fácil de comprar.',
        },
        {
            nombre: 'Sandy',
            imagen: 'Sandy.png',
            cumpleEstacion: 'Otoño',
            cumpleDia: 15,
            casable: false,
            hogar: 'Oasis (Desierto Calico)',
            familia: 'Amiga de Emily',
            horariosEstacion: {
                primavera: [{ hora: '10:00 AM – 11:50 PM', lugar: 'Siempre dentro de la tienda Oasis en el Desierto Calico' }],
                verano: [{ hora: '10:00 AM – 11:50 PM', lugar: 'Siempre dentro de la tienda Oasis en el Desierto Calico' }],
                otono: [{ hora: '10:00 AM – 11:50 PM', lugar: 'Siempre dentro de la tienda Oasis en el Desierto Calico' }],
                invierno: [{ hora: '10:00 AM – 11:50 PM', lugar: 'Siempre dentro de la tienda Oasis en el Desierto Calico' }],
                especiales: [{ dia: '15 de Otoño (Cumpleaños)', detalle: 'Emily viene de visita al Desierto para pasear juntas' }],
            },
            eventos: [
                'Te envía regalos por correo al subir amistad.',
            ],
            regalos: {
                aman: ['Arroz pegajoso de mango', 'Azafrán', 'Guisante dulce', 'Narciso'],
                gustan: ['Coco', 'Fruta de cactus', 'Flores', 'Leche de cabra'],
                noGustan: ['Verduras comunes', 'Pescados'],
                odian: ['Acebo', 'Arcilla', 'Basura'],
            },
            nota: 'El Narciso (Primavera) y el Guisante dulce (Verano) le encantan y salen gratis.',
        },
        {
            nombre: 'Vincent',
            imagen: 'Vincent.png',
            cumpleEstacion: 'Primavera',
            cumpleDia: 10,
            casable: false,
            hogar: 'Calle del Sauce, 1',
            familia: 'Jodi (madre), Kent (padre), Sam (hermano)',
            horariosEstacion: {
                primavera: [
                    { hora: '9:00 AM', lugar: 'En su habitación en Calle del Sauce, 1' },
                    { hora: '11:30 AM', lugar: 'Jugando fuera de casa o junto al río del pueblo' },
                    { hora: '5:00 PM – 8:00 PM', lugar: 'Dentro de Calle del Sauce, 1 hasta dormir' },
                ],
                verano: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '1:00 PM', lugar: 'En la Playa jugando junto a Sam o fuera de casa' },
                    { hora: '5:00 PM', lugar: 'Regresa a Calle del Sauce, 1' },
                ],
                otono: [
                    { hora: '9:00 AM', lugar: 'En Calle del Sauce, 1' },
                    { hora: '11:30 AM', lugar: 'Jugando fuera de casa' },
                    { hora: '5:00 PM', lugar: 'En Calle del Sauce, 1' },
                ],
                invierno: [
                    { hora: '9:00 AM – 8:00 PM', lugar: 'Dentro de Calle del Sauce, 1 (salvo días de clase con Penny)' },
                ],
                especiales: [
                    { dia: 'Martes, Miércoles y Viernes', detalle: '9:00 AM – 2:00 PM clases con Penny y Jas en el Museo' },
                    { dia: 'Lluvia', detalle: 'Permanece dentro de Calle del Sauce, 1 todo el día' },
                ],
            },
            eventos: [
                '8 corazones (con Jas): Te enseñan a limpiar cebolletas para venderlas más caras.',
            ],
            regalos: {
                aman: ['Caramelo de arándanos', 'Uva', 'Pastel rosa', 'Huevo de rana', 'Ginger Ale', 'Caracol'],
                gustan: ['Narciso', 'Coco', 'Frutas'],
                noGustan: ['Verduras', 'Café'],
                odian: ['Cerveza', 'Vino', 'Triple espresso', 'Arcilla', 'Acebo'],
            },
            nota: 'Las Uvas en Otoño o Caracoles de trampa para cangrejos le encantan.',
        },
        {
            nombre: 'Willy',
            imagen: 'Willy.png',
            cumpleEstacion: 'Verano',
            cumpleDia: 24,
            casable: false,
            hogar: 'Tienda de pesca (Playa)',
            familia: 'Pescador del pueblo',
            horariosEstacion: {
                primavera: [
                    { hora: '6:10 AM', lugar: 'Pescando en el muelle frente a su tienda' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Atendiendo dentro de la Tienda de pesca' },
                    { hora: '5:00 PM', lugar: 'Pescando en el muelle de la playa o río del pueblo' },
                    { hora: '10:00 PM', lugar: 'En el Salón Fruta Estelar (o regresa a dormir a las 11:30 PM)' },
                ],
                verano: [
                    { hora: '6:10 AM', lugar: 'Muelle de la playa' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Tienda de pesca' },
                    { hora: '5:00 PM', lugar: 'Pescando en el muelle o río' },
                ],
                otono: [
                    { hora: '6:10 AM', lugar: 'Muelle de la playa' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Tienda de pesca' },
                    { hora: '5:00 PM', lugar: 'Pescando en el muelle o río' },
                ],
                invierno: [
                    { hora: '6:10 AM', lugar: 'Muelle de la playa' },
                    { hora: '9:00 AM – 5:00 PM', lugar: 'Tienda de pesca' },
                    { hora: '5:00 PM', lugar: 'Salón Fruta Estelar o muelle' },
                ],
                especiales: [
                    { dia: 'Sábados (si no llueve)', detalle: 'Cierra la tienda todo el día para pescar en el muelle o río del bosque' },
                    { dia: 'Viernes', detalle: '6:00 PM – 11:30 PM en el Salón Fruta Estelar' },
                ],
            },
            eventos: [
                '6 corazones: En la playa hablando sobre los cangrejos (Gus vende Pastelitos de cangrejo tras esto).',
            ],
            regalos: {
                aman: ['Diamante', 'Lingote de iridio', 'Lingote de oro', 'Pez gato', 'Pulpo', 'Pepino de mar', 'Esturión', 'Calabaza', 'Hidromiel'],
                gustan: ['Cuarzo', 'Pescados en general', 'Taco de pescado'],
                noGustan: ['Flores', 'Frutas dulces'],
                odian: ['Acebo', 'Arcilla', 'Algas'],
            },
            nota: 'Temprano a las 6:10 AM siempre lo encuentras pescando en el muelle.',
        },
    ];

    const state = {
        seleccionado: null,
        estacionModal: 'todas',
        tabModal: 'horarios',
    };

    const SEASON_CLASS = {
        Primavera: 's-spring',
        Verano: 's-summer',
        Otoño: 's-fall',
        Invierno: 's-winter',
    };

    const SEASON_ICON_MAP = {
        Primavera: 'Imagenes/Estaciones/Primavera.png',
        Verano: 'Imagenes/Estaciones/Verano.png',
        Otoño: 'Imagenes/Estaciones/Otono.png',
        Invierno: 'Imagenes/Estaciones/Invierno.png',
    };

    const GIFT_ICON_MAP = {
        'Esquirla prismática': 'Imagenes/Regalos/24px-Prismatic_Shard.png',
        'Pata de conejo': "Imagenes/Regalos/24px-Rabbit's_Foot.png",
        'Perla': 'Imagenes/Regalos/24px-Pearl.png',
        'Calabaza de oro': 'Imagenes/Regalos/24px-Golden_Pumpkin.png',
        'Caramelo mágico': 'Imagenes/Regalos/24px-Magic_Rock_Candy.png',
        'Amatista': 'Imagenes/Regalos/Amethyst.png',
        'Aguamarina': 'Imagenes/Regalos/Aquamarine.png',
        'Diamante': 'Imagenes/Regalos/Diamond.png',
        'Esmeralda': 'Imagenes/Regalos/Emerald.png',
        'Lágrima helada': 'Imagenes/Regalos/Frozen_Tear.png',
        'Lingote de oro': 'Imagenes/Regalos/Gold_Bar.png',
        'Lingote de iridio': 'Imagenes/Regalos/Iridium_Bar.png',
        'Jade': 'Imagenes/Regalos/Jade.png',
        'Obsidiana': 'Imagenes/Regalos/Obsidian.png',
        'Omnigeoda': 'Imagenes/Regalos/Omni_Geode.png',
        'Cuarzo': 'Imagenes/Regalos/Quartz.png',
        'Rubí': 'Imagenes/Regalos/Ruby.png',
        'Topacio': 'Imagenes/Regalos/Topaz.png',
        'Café': 'Imagenes/Regalos/Coffee.png',
        'Cerveza': 'Imagenes/Regalos/Beer.png',
        'Vino': 'Imagenes/Regalos/Wine.png',
        'Pizza': 'Imagenes/Regalos/Pizza.png',
        'Ensalada': 'Imagenes/Regalos/Salad.png',
        'Espagueti': 'Imagenes/Regalos/Spaghetti.png',
        'Pastel de chocolate': 'Imagenes/Regalos/Chocolate_Cake.png',
        'Pastel rosa': 'Imagenes/Regalos/Pink_Cake.png',
        'Queso de cabra': 'Imagenes/Regalos/Goat_Cheese.png',
        'Sashimi': 'Imagenes/Regalos/Sashimi.png',
        'Taco de pescado': 'Imagenes/Regalos/Fish_Taco.png',
        'Tacos de pescado': 'Imagenes/Regalos/Fish_Taco.png',
        'Té verde': 'Imagenes/Regalos/Green_Tea.png',
        'Pluma de pato': 'Imagenes/Regalos/Duck_Feather.png',
        'Huevo del vacío': 'Imagenes/Regalos/Void_Egg.png',
        'Huevo sombrío': 'Imagenes/Regalos/Void_Egg.png',
        'Trufa': 'Imagenes/Regalos/Truffle.png',
        'Aceite de trufa': 'Imagenes/Regalos/Truffle_Oil.png',
        'Narciso': 'Imagenes/Regalos/Daffodil.png',
        'Coco': 'Imagenes/Regalos/Coconut.png',
        'Arcilla': 'Imagenes/Regalos/Clay.png',
        'Acebo': 'Imagenes/Regalos/Holly.png',
        'Estofado de judías': 'Imagenes/Regalos/BeanHotpot.png',
        'Tela': 'Imagenes/Regalos/Cloth.png',
        'Diente de león': 'Imagenes/Regalos/Dandelion.png',
        'Huevos': 'Imagenes/Regalos/Egg.png',
        'Berenjena al parmesano': 'Imagenes/Regalos/EggplantParmesan.png',
        'Calamares fritos': 'Imagenes/Regalos/FriedCalamari.png',
        'Setas salteadas': 'Imagenes/Regalos/FriedMushroom.png',
        'Macedonia': 'Imagenes/Regalos/FruitSalad.png',
        'Ñames glaseados': 'Imagenes/Regalos/GlazedYams.png',
        'Helado': 'Imagenes/Regalos/IceCream.png',
        'Joja-Cola': 'Imagenes/Regalos/JojaCola.png',
        'Puerro': 'Imagenes/Regalos/Leek.png',
        'Hidromiel': 'Imagenes/Regalos/Mead.png',
        'Leche': 'Imagenes/Regalos/Milk.png',
        'Cerveza pálida': 'Imagenes/Regalos/PaleAle.png',
        'Pudin de ciruela': 'Imagenes/Regalos/PlumPudding.png',
        'Muffin de amapola': 'Imagenes/Regalos/PoppyseedMuffin.png',
        'Tarta de calabaza': 'Imagenes/Regalos/PumpkinPie.png',
        'Piedra': 'Imagenes/Regalos/Stone.png',
        'Bollo extraño': 'Imagenes/Regalos/StrangeBun.png',
        'Mayonesa del vacío': 'Imagenes/Regalos/VoidMayonnaise.png',
        'Carpa': 'Imagenes/Regalos/Carp.png',
        'Pez gato': 'Imagenes/Regalos/Catfish.png',
        'Almeja': 'Imagenes/Regalos/Clam.png',
        'Langosta': 'Imagenes/Regalos/Lobster.png',
        'Nautilo': 'Imagenes/Regalos/Nautilus_Shell.png',
        'Pez globo': 'Imagenes/Regalos/Pufferfish.png',
        'Erizo de mar': 'Imagenes/Regalos/Sea_Urchin.png',
        'Caracol': 'Imagenes/Regalos/Snail.png',
        'Esturión': 'Imagenes/Regalos/Sturgeon.png',
        'Queso': 'Imagenes/Regalos/Cheese.png',
        'Huevos de pato': 'Imagenes/Regalos/Duck_Egg.png',
        'Huevo frito': 'Imagenes/Regalos/Fried_Egg.png',
        'Miel': 'Imagenes/Regalos/Honey.png',
        'Makis': 'Imagenes/Regalos/Maki_Roll.png',
        'Jarabe de arce': 'Imagenes/Regalos/Maple_Syrup.png',
        'Lingote de cobre': 'Imagenes/Regalos/Copper_Bar.png',
        'Lingote de hierro': 'Imagenes/Regalos/Iron_Bar.png',
        'Madera noble': 'Imagenes/Regalos/Hardwood.png',
        'Madera': 'Imagenes/Regalos/Wood.png',
        'Lana': 'Imagenes/Regalos/Wool.png',
        'Esencia solar': 'Imagenes/Regalos/Solar_Essence.png',
        'Esencia sombría': 'Imagenes/Regalos/Void_Essence.png',
        'Azafrán': 'Imagenes/Regalos/Crocus.png',
        'Guisante dulce': 'Imagenes/Regalos/Sweet_Pea.png',
        'Guisantes dulces': 'Imagenes/Regalos/Sweet_Pea.png',
        'Fruta de cactus': 'Imagenes/Regalos/Cactus_Fruit.png',
        'Pimiento rojo': 'Imagenes/Regalos/Hot_Pepper.png',
        'Naranja': 'Imagenes/Regalos/Orange.png',
        'Melocotón': 'Imagenes/Regalos/Peach.png',
        'Granada': 'Imagenes/Regalos/Pomegranate.png',
        'Seta lila': 'Imagenes/Regalos/Purple_Mushroom.png',
        'Setas lila': 'Imagenes/Regalos/Purple_Mushroom.png',
        'Rábano picante silvestre': 'Imagenes/Regalos/Wild_Horseradish.png',
        'Tarta de ruibarbo': 'Imagenes/Regalos/Rhubarb_Pie.png',
        'Mayonesa': 'Imagenes/Regalos/Mayonnaise.png',
        'Algas': 'Imagenes/Regalos/Seaweed.png',
        'Súper comida': 'Imagenes/Regalos/Super_Meal.png',
        'Relleno': 'Imagenes/Regalos/Stuffing.png',
        'Salteado': 'Imagenes/Regalos/Stir_Fry.png',
        'Bocaditos de pimiento': 'Imagenes/Regalos/Pepper_Poppers.png',
        'Tortas de cangrejo': 'Imagenes/Regalos/Crab_Cakes.png',
        'Concha arcoíris': 'Imagenes/Regalos/Rainbow_Shell.png',
        'Anguila picante': 'Imagenes/Regalos/Spicy_Eel.png',
        'Plato rojo': 'Imagenes/Regalos/Red_Plate.png',
        'Leña': 'Imagenes/Regalos/Driftwood.png',
        'Pulpo': 'Imagenes/Regalos/Octopus.png',
        'Mango': 'Imagenes/Regalos/Mango.png',
        'Banquete de salmón': 'Imagenes/Regalos/Salmon_Dinner.png',
        'Anguila de lava': 'Imagenes/Regalos/Lava_Eel.png',
        'Risotto de helecho': 'Imagenes/Regalos/Fiddlehead_Risotto.png',
        'Superpepino': 'Imagenes/Regalos/Super_Cucumber.png',
        'Tortitas': 'Imagenes/Regalos/Pancakes.png',
        'Salmón': 'Imagenes/Regalos/Salmon.png',
        'Arroz con leche': 'Imagenes/Regalos/Rice_Pudding.png',
        'Escargot': 'Imagenes/Regalos/Escargot.png',
        'Sopa Tom Kha': 'Imagenes/Regalos/Tom_Kha_Soup.png',
        'Tarta de moras': 'Imagenes/Regalos/Blackberry_Cobbler.png',
        'Anguila frita': 'Imagenes/Regalos/Fried_Eel.png',
        'Caramelo de arándanos': 'Imagenes/Regalos/Cranberry_Candy.png',
        'Basura': 'Imagenes/Regalos/Trash.png',
        'Tarta de arándanos': 'Imagenes/Regalos/Cranberry_Sauce.png',
        'Hamburguesa': 'Imagenes/Regalos/Survival_Burger.png',
        'Estofado vegetal': 'Imagenes/Regalos/Vegetable_Medley.png',
        'Tinta de calamar': 'Imagenes/Regalos/Squid_Ink.png',
        'Almuerzo del granjero': 'Imagenes/Regalos/Farmer_s_Lunch.png',
        'Avellanas tostadas': 'Imagenes/Regalos/Roasted_Hazelnuts.png',
        'Piña colada': 'Imagenes/Regalos/Pi_a_Colada.png',
        'Encurtidos': 'Imagenes/Regalos/Pickles.png',
        'Botín otoñal': 'Imagenes/Regalos/Autumn_s_Bounty.png',
        'Pudín de plátano': 'Imagenes/Regalos/Banana_Pudding.png',
        'Jengibre': 'Imagenes/Regalos/Ginger.png',
        'Huevo de avestruz': 'Imagenes/Regalos/Ostrich_Egg.png',
        'Raíz de taro': 'Imagenes/Regalos/Taro_Root.png',
        'Curry tropical': 'Imagenes/Regalos/Tropical_Curry.png',
        'Ojo de tigre': 'Imagenes/Regalos/Tigerseye.png',
        'Desayuno inglés': 'Imagenes/Regalos/Complete_Breakfast.png',
        'Plato del mar': 'Imagenes/Regalos/Dish_O__The_Sea.png',
        'Sopa de alcachofa': 'Imagenes/Regalos/Artichoke_Dip.png',
        'Hojas de té': 'Imagenes/Regalos/Tea_Leaves.png',
        'Perca crujiente': 'Imagenes/Regalos/Crispy_Bass.png',
        'Ensalada de col': 'Imagenes/Regalos/Coleslaw.png',
        'Bollito de arce': 'Imagenes/Regalos/Maple_Bar.png',
        'Pepino de mar': 'Imagenes/Regalos/Sea_Cucumber.png',
        'Sopa de chirivía': 'Imagenes/Regalos/Parsnip_Soup.png',
        'Limonita': 'Imagenes/Regalos/Lemon_Stone.png',
        'Triple espresso': 'Imagenes/Regalos/Triple_Shot_Espresso.png',
        'Coral': 'Imagenes/Regalos/Coral.png',
        'Tortilla': 'Imagenes/Regalos/Omelet.png',
        'Ginger Ale': 'Imagenes/Regalos/Ginger_Ale.png',
        'Tarta de raíces': 'Imagenes/Regalos/Roots_Platter.png',
        'Carbón': 'Imagenes/Regalos/Coal.png',
        'Leche de cabra': 'Imagenes/Regalos/Goat_Milk.png',
        'Batería': 'Imagenes/Regalos/Battery_Pack.png',
        'Lenguado': 'Imagenes/Regalos/Flounder.png',
        'Sopa de calabaza': 'Imagenes/Regalos/Pumpkin_Soup.png',
        'Aceite': 'Imagenes/Regalos/Oil.png',
        'Muñeco antiguo': 'Imagenes/Regalos/Ancient_Doll.png',
        'Arroz pegajoso de mango': 'Imagenes/Regalos/Mango_Sticky_Rice.png',
        'Poi': 'Imagenes/Regalos/Poi.png',
        'Calamar': 'Imagenes/Regalos/Squid.png',
        'Pan': 'Imagenes/Regalos/Bread.png',
        'Calabaza': 'Imagenes/Calabaza.png',
        'Fresa': 'Imagenes/Fresa.png',
        'Melón': 'Imagenes/Melon.png',
        'Amapola': 'Imagenes/Amapola.png',
        'Uva': 'Imagenes/Uva.png',
        'Chile': 'Imagenes/Chile.png',
        'Chirivía': 'Imagenes/Chirivia.png',
        'Patata': 'Imagenes/Patata.png',
        'Ajo': 'Imagenes/Ajo.png',
        'Amaranto': 'Imagenes/Amaranto.png',
        'Tulipán': 'Imagenes/Tulipan.png',
        'Remolacha': 'Imagenes/Remolacha.png',
        'Rosa hada': 'Imagenes/Rosa%20hada.png',
        'Girasol': 'Imagenes/Girasol.png',
        'Lentejuela de verano': 'Imagenes/Lentejuela%20de%20verano.png',
        'Higo chumbo': 'Imagenes/Higo%20chumbo.png',
        'Arándano': 'Imagenes/Arandano.png',
        'Maíz': 'Imagenes/Maiz.png',
        'Lúpulo': 'Imagenes/Lupulo.png',
        'Ñame': 'Imagenes/%C3%91ame.png',
        'Coliflor': 'Imagenes/Coliflor.png',
        'Piña': 'Imagenes/Pi%C3%B1a.png',
        'Compendio de monstruos': 'Imagenes/Regalos/Monster_Compendium.png',
        'Espada antigua': 'Imagenes/Regalos/Ancient_Sword.png',
        'Garra de basilisco': 'Imagenes/Regalos/Basilisk_Paw.png',
        'Flauta de hueso': 'Imagenes/Regalos/Bone_Flute.png',
        'Trimestral de Combate': 'Imagenes/Regalos/Combat_Quarterly.png',
        'Azúcar': 'Imagenes/Regalos/Sugar.png',
        'Rábano silvestre': 'Imagenes/Regalos/Wild_Horseradish.png',
        'Chantarela': 'Imagenes/Regalos/Chanterelle.png',
        'Seta común': 'Imagenes/Regalos/Common_Mushroom.png',
        'Colmenilla': 'Imagenes/Regalos/Morel.png',
        'Seta magmática': 'Imagenes/Regalos/Magma_Cap.png',
        'Avellana': 'Imagenes/Regalos/Hazelnut.png',
        'Ñame nival': 'Imagenes/Regalos/Snow_Yam.png',
        'Raíz invernal': 'Imagenes/Regalos/Winter_Root.png',
        'Leches': 'Imagenes/Regalos/Milk.png',
        'Todos los Universalmente Amados': 'Imagenes/Regalos/Prismatic_Shard.png',
        'Universalmente Agradables (excepto Vegetales)': 'Imagenes/Regalos/Stardrop_Tea.png',
        'Universalmente Neutrales': 'Imagenes/Regalos/Milk.png',
        'Universalmente Desagradables (excepciones)': 'Imagenes/Regalos/Wild_Horseradish.png',
        'Universalmente Odiados (excepto Azúcar)': 'Imagenes/Regalos/Clay.png',
        'Huevos (mayoría)': 'Imagenes/Regalos/Egg.png',
        'Frutas (excepto árboles frutales)': 'Imagenes/Regalos/Fruit.png',
        'Vegetales (excepto Hojas de té, Lúpulo, Trigo y Calabaza)': 'Imagenes/Regalos/Vegetable.png',
    };

    const GIFT_INFO_MAP = {
        'Amatista': 'Minas (pisos 1-120), geodas o Cristalario',
        'Aguamarina': 'Minas (pisos 40+), geodas o Cristalario',
        'Diamante': 'Minas (pisos 50+), Caverna Calavera o Cristalario',
        'Esmeralda': 'Minas (pisos 80+), geodas o Cristalario',
        'Jade': 'Minas (pisos 40+), geodas o Cristalario',
        'Rubí': 'Minas (pisos 80+), geodas o Cristalario',
        'Topacio': 'Minas (pisos 1-120), geodas o Cristalario',
        'Cuarzo': 'Minas (suelo) o Cristalario',
        'Lágrima helada': 'Minas congeladas (pisos 40-79) o Geoda helada',
        'Obsidiana': 'Geoda de magma o Omnigeoda',
        'Omnigeoda': 'Minas (pisos 21+) o Caverna Calavera',
        'Limonita': 'Geoda de magma o Omnigeoda',
        'Ojo de tigre': 'Geoda de magma o Omnigeoda',
        'Lingote de cobre': 'Horno: 5 Menas de cobre + 1 Carbón',
        'Lingote de hierro': 'Horno: 5 Menas de hierro + 1 Carbón',
        'Lingote de oro': 'Horno: 5 Menas de oro + 1 Carbón',
        'Lingote de iridio': 'Horno: 5 Menas de iridio + 1 Carbón',
        'Carbón': 'Minas, rocas, Horno de carbón (10 Madera) o Clint',
        'Piedra': 'Romper rocas en la granja o Minas',
        'Arcilla': 'Cavar tierra/gusanos con la azada',
        'Acebo': 'Recolección silvestre en Invierno',
        'Madera': 'Talar árboles o ramas en la granja',
        'Madera noble': 'Talar tocones/troncos grandes (Bosque Secreto)',
        'Leña': 'Pesca (basura) o Playa',
        'Batería': 'Pararrayos durante tormentas o Panel Solar',
        'Lana': 'Ovejas (Establo de lujo) o Conejos (Corral de lujo)',
        'Tela': 'Telar: 1 Lana',
        'Café': 'Salón Fruta Estelar (300g) o Barril: 5 Granos de café',
        'Triple espresso': 'Cocina: 3 Cafés (receta en Salón Fruta Estelar)',
        'Cerveza': 'Salón Fruta Estelar (400g) o Barril: 1 Trigo',
        'Cerveza pálida': 'Barril: 1 Lúpulo',
        'Vino': 'Barril: cualquier Fruta',
        'Hidromiel': 'Barril: 1 Miel',
        'Té verde': 'Barril: 1 Hojas de té',
        'Hojas de té': 'Arbusto de té (última semana de cada estación)',
        'Pizza': 'Salón Fruta Estelar (600g) o Cocina: Harina + Tomate + Queso (Receta: Salón Fruta Estelar 150g o La Reina de la Salsa, 7 Prim. Año 2)',
        'Ensalada': 'Salón Fruta Estelar (220g) o Cocina: Puerro + Diente de león + Vinagre (Receta: Emily a 3 corazones)',
        'Espagueti': 'Salón Fruta Estelar (240g) o Cocina: Harina + Tomate (Receta: Lewis a 3 corazones)',
        'Pan': 'Salón Fruta Estelar (120g) o Cocina: Harina de trigo (Receta: Salón Fruta Estelar 100g o La Reina de la Salsa, 28 Ver. Año 1)',
        'Pastel de chocolate': 'Cocina: Harina + Azúcar + Huevo (Receta: La Reina de la Salsa, 14 Invierno Año 1)',
        'Pastel rosa': 'Cocina: Melón + Harina + Azúcar + Huevo (Receta: La Reina de la Salsa, 21 Verano Año 2)',
        'Sashimi': 'Cocina: cualquier Pescado (Receta: Linus a 3 corazones)',
        'Makis': 'Cocina: Pescado + Algas + Arroz (Receta: La Reina de la Salsa, 21 Verano Año 1)',
        'Taco de pescado': 'Cocina: Atún + Tortilla + Col lombarda + Mayonesa (Receta: Linus a 7 corazones)',
        'Tacos de pescado': 'Cocina: Atún + Tortilla + Col lombarda + Mayonesa (Receta: Linus a 7 corazones)',
        'Anguila picante': 'Cocina: Anguila + Pimiento rojo o Mercader del Desierto (Receta: George a 7 corazones)',
        'Anguila frita': 'Cocina: Anguila + Aceite (Receta: George a 3 corazones)',
        'Banquete de salmón': 'Cocina: Salmón + Amaranto + Col rizada (Receta: La Reina de la Salsa, 7 Otoño Año 2)',
        'Desayuno inglés': 'Cocina: Huevo frito + Leche + Patatas fritas + Tortitas (Receta: La Reina de la Salsa, 21 Primavera Año 2)',
        'Sopa Tom Kha': 'Cocina: Coco + Camarón + Seta común (Receta: Sandy a 7 corazones)',
        'Tortas de cangrejo': 'Cocina: Cangrejo + Harina + Huevo + Aceite o Salón tras 6♥ Willy (Receta: La Reina de la Salsa, 21 Otoño Año 2)',
        'Hamburguesa': 'Cocina: Pan + Zanahoria cavernaria + Berenjena (Receta: Nivel 8 de Recolección)',
        'Súper comida': 'Cocina: Col china + Arándanos + Alcachofa (Receta: Kent a 7 corazones)',
        'Sopa de alcachofa': 'Cocina: Alcachofa + Leche (Receta: La Reina de la Salsa, 28 Otoño Año 1)',
        'Salteado': 'Cocina: Zanahoria cavernaria + Seta común + Col rizada + Aceite (Receta: La Reina de la Salsa, 7 Primavera Año 1)',
        'Muffin de amapola': 'Cocina: Amapola + Harina + Azúcar (Receta: La Reina de la Salsa, 7 Invierno Año 2)',
        'Sopa de calabaza': 'Cocina: Calabaza + Leche (Receta: Robin a 7 corazones)',
        'Tarta de ruibarbo': 'Cocina: Ruibarbo + Harina + Azúcar (Receta: Marnie a 7 corazones)',
        'Plato rojo': 'Cocina: Lombarda + Rábano (Receta: Emily a 7 corazones)',
        'Tarta de raíces': 'Cocina: Zanahoria cavernaria + Ñame invernal (Receta: Nivel 3 de Combate)',
        'Bollito de arce': 'Cocina: Jarabe de arce + Azúcar + Harina (Receta: La Reina de la Salsa, 14 Verano Año 2)',
        'Bocaditos de pimiento': 'Cocina: Pimiento rojo + Queso (Receta: Shane a 3 corazones)',
        'Curry tropical': 'Cocina: Coco + Piña + Pimiento rojo (Receta: Salón de Isla Jengibre, Gus)',
        'Risotto de helecho': 'Cocina: Aceite + Helecho + Ajo (Receta: La Reina de la Salsa, 28 Otoño Año 2)',
        'Arroz con leche': 'Cocina: Leche + Azúcar + Arroz (Receta: Jodi a 7 corazones)',
        'Estofado de judías': 'Cocina: 2 Judías verdes (Receta: Clint a 7 corazones)',
        'Helado': 'Puesto de helados (Verano) o Cocina: Leche + Azúcar (Receta: Jodi a 7 corazones)',
        'Relleno': 'Cocina: Pan + Arándanos + Avellana (Receta: Pam a 7 corazones)',
        'Escargot': 'Cocina: Caracol + Ajo (Receta: Willy a 5 corazones)',
        'Pudin de ciruela': 'Cocina: 2 Ciruelas silvestres + Harina + Azúcar (Receta: La Reina de la Salsa, 7 Invierno Año 1)',
        'Berenjena al parmesano': 'Cocina: Berenjena + Tomate (Receta: Lewis a 7 corazones)',
        'Estofado vegetal': 'Cocina: Tomate + Remolacha (Receta: Caroline a 7 corazones)',
        'Perca crujiente': 'Cocina: Perca + Harina + Aceite (Receta: Jodi a 3 corazones)',
        'Tortitas': 'Cocina: Harina + Huevo (Receta: Salón Fruta Estelar 500g o La Reina de la Salsa, 14 Verano Año 1)',
        'Tortilla': 'Cocina: Huevo + Leche (Receta: Salón Fruta Estelar 100g o La Reina de la Salsa, 28 Primavera Año 1)',
        'Huevo frito': 'Cocina: 1 Huevo (Receta: desbloqueada al mejorar la casa)',
        'Avellanas tostadas': 'Cocina: 3 Avellanas (Receta: La Reina de la Salsa, 28 Verano Año 2)',
        'Botín otoñal': 'Cocina: Ñame + Calabaza (Receta: Demetrius a 7 corazones)',
        'Ñames glaseados': 'Cocina: Ñame + Azúcar (Receta: La Reina de la Salsa, 21 Otoño Año 1)',
        'Plato del mar': 'Cocina: 2 Sardinas + Patatas fritas (Receta: Nivel 3 de Pesca)',
        'Tarta de arándanos': 'Cocina: Arándanos + Azúcar (Receta: Pierre a 3 corazones)',
        'Almuerzo del granjero': 'Cocina: Tortilla + Chirivía (Receta: Nivel 3 de Agricultura)',
        'Tarta de calabaza': 'Cocina: Calabaza + Harina + Azúcar + Leche (Receta: La Reina de la Salsa, 21 Invierno Año 1)',
        'Sopa de chirivía': 'Cocina: Chirivía + Leche + Vinagre (Receta: Caroline a 3 corazones)',
        'Piña colada': 'Salón de Isla Jengibre (Gus) o Cocina: Piña + Coco (Receta: Salón de Isla Jengibre)',
        'Calamares fritos': 'Cocina: Calamar + Harina + Aceite (Receta: Jodi a 3 corazones)',
        'Arroz pegajoso de mango': 'Cocina: Mango + Coco + Arroz (Receta: Leo a 7 corazones)',
        'Caramelo de arándanos': 'Cocina: Arándanos + Manzana + Azúcar (Receta: La Reina de la Salsa, 28 Invierno Año 1)',
        'Ginger Ale': 'Cocina: 3 Jengibres + Azúcar (Receta: Tienda del Volcán de Isla Jengibre)',
        'Macedonia': 'Cocina: Arándano + Melón + Albaricoque (Receta: La Reina de la Salsa, 7 Otoño Año 2)',
        'Ensalada de col': 'Cocina: Lombarda + Vinagre + Mayonesa (Receta: La Reina de la Salsa, 14 Primavera Año 1)',
        'Bollo extraño': 'Cocina: Harina + Bígaro + Mayonesa del vacío (Receta: Krobus a 7 corazones)',
        'Tarta de moras': 'Cocina: 2 Moras + Azúcar + Harina (Receta: La Reina de la Salsa, 14 Otoño Año 2)',
        'Pudín de plátano': 'Cocina: Plátano + Leche + Azúcar (Receta: Comerciante de la Isla por 30 Fragmentos de hueso)',
        'Queso': 'Prensa de queso: 1 Leche',
        'Queso de cabra': 'Prensa de queso: 1 Leche de cabra',
        'Mayonesa': 'Mayonesera: 1 Huevo',
        'Mayonesa del vacío': 'Mayonesera: 1 Huevo del vacío',
        'Encurtidos': 'Envasadora: cualquier Verdura',
        'Miel': 'Colmena en tu granja',
        'Jarabe de arce': 'Resinera en árbol de Arce',
        'Aceite': 'Prensa de aceite (Maíz/Girasol) o Tienda de Pierre',
        'Leche': 'Vacas en el Establo',
        'Leche de cabra': 'Cabras en el Establo grande',
        'Huevos': 'Gallinas en el Corral',
        'Huevos de pato': 'Patos en el Corral grande',
        'Pluma de pato': 'Patos en el Corral grande (amistad alta)',
        'Huevo del vacío': 'Gallina del vacío o tienda de Krobus',
        'Huevo sombrío': 'Gallina del vacío o tienda de Krobus',
        'Huevo de avestruz': 'Diario de Isla Jengibre o cofres del Volcán',
        'Trufa': 'Cerdos en Establo de lujo',
        'Aceite de trufa': 'Prensa de aceite: 1 Trufa',
        'Esencia solar': 'Fantasmas/Momias en Minas o tienda de Krobus',
        'Esencia sombría': 'Espíritus de sombra en Minas o tienda de Krobus',
        'Compendio de monstruos': 'Drop raro de monstruos o Librería',
        'Libro de misterios': 'Cajas misteriosas o Librería',
        'Huevo de rana': 'Abalorio (cajas/monstruos tras Maestría de Combate)',
        'Caja de hadas': 'Abalorio (cajas/monstruos tras Maestría de Combate)',
        'Muñeco antiguo': 'Artefacto: cavar gusanos o abrir Tesoro de Artefacto',
        'Narciso': 'Recolección silvestre en Primavera o Tienda de Pierre (Danza)',
        'Diente de león': 'Recolección silvestre en Primavera',
        'Puerro': 'Recolección silvestre en Primavera',
        'Rábano picante silvestre': 'Recolección silvestre en Primavera',
        'Guisante dulce': 'Recolección silvestre en Verano',
        'Guisantes dulces': 'Recolección silvestre en Verano',
        'Azafrán': 'Recolección silvestre en Invierno',
        'Seta lila': 'Minas (pisos 81+) o Cueva de setas en la granja',
        'Setas lila': 'Minas (pisos 81+) o Cueva de setas en la granja',
        'Setas salteadas': 'Cocina: Seta común + Colmenilla + Aceite',
        'Coco': 'Recolección en el Desierto Calico o Isla Jengibre',
        'Fruta de cactus': 'Recolección en el Desierto Calico o maceta',
        'Mango': 'Árbol frutal de Mango (Isla Jengibre)',
        'Poi': 'Cocina: 4 Raíces de taro (receta de Leo a 3 corazones)',
        'Jengibre': 'Cavar con azada en Isla Jengibre',
        'Raíz de taro': 'Cultivo en Isla Jengibre o Verano',
        'Granada': 'Árbol de Granada (Otoño / Invernadero)',
        'Melocotón': 'Árbol de Melocotón (Verano / Invernadero)',
        'Naranja': 'Árbol de Naranja (Verano / Invernadero)',
        'Langosta': 'Trampa para cangrejos en el Océano',
        'Caracol': 'Trampa para cangrejos en Agua dulce',
        'Almeja': 'Recolección en la Playa o Trampa para cangrejos',
        'Coral': 'Recolección en la Playa (cruzando el puente reparado)',
        'Erizo de mar': 'Recolección en la Playa (cruzando el puente reparado)',
        'Nautilo': 'Recolección en la Playa en Invierno',
        'Concha arcoíris': 'Recolección en la Playa en Verano',
        'Pez globo': 'Pesca en Océano (Verano, 12:00 PM - 4:00 PM, sol)',
        'Pulpo': 'Pesca en Océano (Verano, 6:00 AM - 1:00 PM)',
        'Pez gato': 'Pesca en Río o Bosque (Primavera/Otoño con lluvia)',
        'Esturión': 'Pesca en Lago de la montaña (Verano/Invierno)',
        'Pepino de mar': 'Pesca en Océano (Otoño/Invierno, 6:00 AM - 7:00 PM)',
        'Superpepino': 'Pesca en Océano (Verano/Otoño, 6:00 PM - 2:00 AM)',
        'Anguila de lava': 'Pesca en Minas piso 100 o Caldera del Volcán',
        'Lenguado': 'Pesca en Océano (Primavera/Verano) o Isla Jengibre',
        'Salmón': 'Pesca en Río (Otoño)',
        'Calamar': 'Pesca en Océano (Invierno, 6:00 PM - 2:00 AM)',
        'Tinta de calamar': 'Drop de Calamar en Minas o Estanque de Calamares',
        'Carpa': 'Pesca en Lago de la montaña, Bosque o Cloacas',
        'Algas': 'Pesca en el Océano',
        'Joja-Cola': 'Máquina expendedora en el Salón/Joja (75g) o pesca',
        'Basura': 'Pesca o cubos de basura',
        'Calabaza': 'Cultivo de Otoño (semillas en Pierre)',
        'Fresa': 'Cultivo de Primavera (semillas en Festival del Huevo)',
        'Melón': 'Cultivo de Verano (semillas en Pierre)',
        'Amapola': 'Cultivo de Verano (semillas en Pierre)',
        'Uva': 'Cultivo de Otoño o recolección en Verano',
        'Chile': 'Cultivo de Verano (semillas en Pierre)',
        'Chirivía': 'Cultivo de Primavera (semillas en Pierre)',
        'Patata': 'Cultivo de Primavera (semillas en Pierre)',
        'Ajo': 'Cultivo de Primavera Año 2+ (semillas en Pierre)',
        'Amaranto': 'Cultivo de Otoño (semillas en Pierre)',
        'Tulipán': 'Cultivo de Primavera (semillas en Pierre)',
        'Remolacha': 'Cultivo de Otoño (semillas en Oasis)',
        'Rosa hada': 'Cultivo de Otoño (semillas en Pierre)',
        'Girasol': 'Cultivo de Verano/Otoño (semillas en Pierre)',
        'Lentejuela de verano': 'Cultivo de Verano (semillas en Pierre)',
        'Higo chumbo': 'Cultivo en Invernadero/Maceta (semillas en Oasis)',
        'Arándano': 'Cultivo de Verano (semillas en Pierre)',
        'Maíz': 'Cultivo de Verano/Otoño (semillas en Pierre)',
        'Lúpulo': 'Cultivo de Verano (semillas en Pierre)',
        'Ñame': 'Cultivo de Otoño (semillas en Pierre)',
        'Coliflor': 'Cultivo de Primavera (semillas en Pierre)',
        'Piña': 'Cultivo de Verano o Isla Jengibre',
        'Espada antigua': 'Artefacto: cavar gusanos en Bosque Tizón/Montaña o Cofres de pesca',
        'Garra de basilisco': 'Abalorio: drops de monstruos o cajas tras Maestría de Combate',
        'Flauta de hueso': 'Artefacto: cavar gusanos en Montaña/Bosque o Tesoro de Artefacto',
        'Trimestral de Combate': 'Libro: Cajas misteriosas, Librería o drops de monstruos',
        'Azúcar': 'Tienda local Pierre\'s (100g) o Molino (a partir de Remolacha)',
        'Rábano silvestre': 'Recolección silvestre en Primavera',
        'Chantarela': 'Recolección silvestre en Otoño (Bosque Secreto)',
        'Seta común': 'Recolección en Otoño, Bosque Secreto o Cueva de setas',
        'Colmenilla': 'Recolección silvestre en Primavera (Bosque Secreto)',
        'Seta magmática': 'Recolección en la Mazmorra del Volcán (Isla Jengibre)',
        'Avellana': 'Recolección silvestre en Otoño o sacudir arces',
        'Ñame nival': 'Cavar con la azada en Invierno',
        'Raíz invernal': 'Cavar con la azada en Invierno',
        'Leches': 'Leche normal, Leche grande, Leche de cabra y Leche grande de cabra',
        'Todos los Universalmente Amados': 'Fragmento prismático, Pie de conejo, Té de fruta estelar, Caramelo mágico, Libro de las estrellas, Perla, Calabaza dorada',
        'Universalmente Agradables (excepto Vegetales)': 'Artesanales (Queso, Mayonesa, Miel, Cerveza, Vino, Café, Mermelada, etc.), Flores, Gemas (excepto Cuarzo), Árboles frutales, Libros y Cocina',
        'Universalmente Neutrales': 'Leches, Setas de recolección, Conchas, Corales y productos básicos sin procesar',
        'Universalmente Desagradables (excepciones)': 'La mayoría de minerales, semillas, cebos, huevos, frutas y vegetales (excepto los favoritos o excepciones del aldeano)',
        'Universalmente Odiados (excepto Azúcar)': 'Basura, Leña, Cebo, Arcilla, Huevo sombrío (salvo Krobus/Sebastian), Piedra, Savia, Maleza y menas',
        'Huevos (mayoría)': 'Huevo blanco, Huevo marrón, Huevo grande, Huevo de pato, Huevo del vacío, Huevo dorado, Huevo de avestruz (Huevo de dinosaurio cuenta como Artefacto; Huevo de rana/loro como Amuletos)',
        'Frutas (excepto árboles frutales)': 'Arándano, Carambola, Coco, Frambuesa, Fresa, Fruta antigua, Fruta de cactus, Grosella, Melón, Mora, Piña, Ruibarbo, Uva, Baya de especia, Baya de cristal, Baya salmón, Ciruela silvestre',
        'Vegetales (excepto Hojas de té, Lúpulo, Trigo y Calabaza)': 'Ajo, Alcachofa, Amaranto, Arroz sin moler, Berenjena, Brócoli, Calabacín, Cebolla nueva, Chile, Chirivía, Col china, Col rizada, Coliflor, Helecho, Judía verde, Maíz, Ñame, Patata, Rábano, Remolacha, Tomate, Zanahoria, Zanahoria cavernaria, Taro',
    };

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderGiftPill(nombreRegalo) {
        const icon = GIFT_ICON_MAP[nombreRegalo];
        const info = GIFT_INFO_MAP[nombreRegalo];
        const tooltipAttr = info ? ` data-tooltip="${escapeHtml(info)}"` : '';
        if (icon) {
            return `<span class="gift-pill gift-pill-with-icon"${tooltipAttr}><img src="${icon}" alt="" class="gift-pill-icon" onerror="this.style.display='none'"><span>${escapeHtml(nombreRegalo)}</span></span>`;
        }
        return `<span class="gift-pill"${tooltipAttr}>${escapeHtml(nombreRegalo)}</span>`;
    }

    function renderCardMiniGifts(regalosAman) {
        return regalosAman
            .filter((r) => Boolean(GIFT_ICON_MAP[r]) && !/^Todos los /i.test(r))
            .slice(0, 4)
            .map((r) => {
                const icon = GIFT_ICON_MAP[r];
                return `<span class="vcard-gift-tile" title="Le encanta: ${escapeHtml(r)}"><img src="${icon}" alt="${escapeHtml(r)}" class="vcard-gift-img"></span>`;
            })
            .join('');
    }

    function renderCardHtml(a) {
        const sClass = SEASON_CLASS[a.cumpleEstacion] || '';
        const sIcon = SEASON_ICON_MAP[a.cumpleEstacion] || '';
        const sIconHtml = sIcon ? `<img src="${sIcon}" alt="" class="season-mini-icon">` : '';
        return `
            <button type="button" class="vcard" data-villager="${escapeHtml(a.nombre)}">
                <div class="vcard-banner ${sClass}">
                    <span class="vcard-bday">${sIconHtml}<span>${escapeHtml(a.cumpleEstacion)} ${a.cumpleDia}</span></span>
                </div>
                <div class="vcard-portrait-wrap">
                    <div class="vcard-portrait-frame">
                        <img src="Imagenes/Aldeanos/${encodeURIComponent(a.imagen)}" alt="${escapeHtml(a.nombre)}" class="vcard-portrait-img">
                    </div>
                </div>
                <div class="vcard-body">
                    <h3 class="vcard-name">${escapeHtml(a.nombre)}</h3>
                    <span class="vcard-home">${escapeHtml(a.hogar)}</span>
                    <div class="vcard-gifts-row">
                        ${renderCardMiniGifts(a.regalos.aman)}
                    </div>
                </div>
                <div class="vcard-footer">
                    <span>Ver ficha</span>
                    <span class="vcard-arrow">→</span>
                </div>
            </button>
        `;
    }

    const VISIBLE_VILLAGERS = new Set(['Abigail', 'Alex', 'Elliott', 'Emily']);

    function renderSections() {
        const casablesGrid = document.getElementById('casablesGrid');
        const vecinosGrid = document.getElementById('vecinosGrid');
        const casablesCount = document.getElementById('casablesCount');
        const vecinosCount = document.getElementById('vecinosCount');
        if (!casablesGrid || !vecinosGrid) return;

        const visibles = ALDEANOS_DATA.filter((a) => VISIBLE_VILLAGERS.has(a.nombre));
        const casables = visibles.filter((a) => a.casable);
        const vecinos = visibles.filter((a) => !a.casable);

        if (casablesCount) casablesCount.textContent = `${casables.length}`;
        if (vecinosCount) vecinosCount.textContent = `${vecinos.length}`;

        const vecinosSection = vecinosGrid.closest('.villagers-section');
        if (vecinosSection) {
            vecinosSection.style.display = vecinos.length > 0 ? '' : 'none';
        }

        casablesGrid.innerHTML = casables.map(renderCardHtml).join('');
        vecinosGrid.innerHTML = vecinos.map(renderCardHtml).join('');

        document.querySelectorAll('[data-villager]').forEach((card) => {
            card.addEventListener('click', () => {
                const nombre = card.getAttribute('data-villager');
                const found = ALDEANOS_DATA.find((v) => v.nombre === nombre);
                if (found) {
                    state.seleccionado = found;
                    state.estacionModal = 'todas';
                    state.tabModal = 'horarios';
                    renderModal();
                }
            });
        });
    }

    const HEART_BAR_IMAGES = new Set([2, 4, 6, 8, 10, 14]);

    const CINE_BY_VILLAGER = {
        Alex: {
            peliculas: { aman: ['Wumbus'], gustan: ['El Milagro en el Rancho Coldstar', 'Las Maravillas de la Naturaleza', 'Viaje del Rey de la Pradera', 'Mysterium', '¡Ha aullado bajo la lluvia!', 'El Expreso del Valle Zuzu'], noGustan: ['El valiente pequeño retoño'] },
            snacks: { aman: ['Patatas fritas', 'Hamburguesa de salmón'], gustan: ['Palomitas de chocolate', 'Sándwich de helado', 'Joja Cola', 'JojaMaíz', 'Nachos', 'Pizza personal', 'Sorbete de fruta estelar'], noGustan: ['Regaliz negro', 'Batido de col rizada', 'Ensalada panzanella'] },
        },
        Elliott: {
            peliculas: { aman: ['El Expreso del Valle Zuzu', '¡Ha aullado bajo la lluvia!'], gustan: ['Mysterium', 'Las Maravillas de la Naturaleza', 'El valiente pequeño retoño'], noGustan: ['Wumbus', 'Viaje del Rey de la Pradera'] },
            snacks: { aman: ['Mousse de capuchino', 'Té de jazmín', 'Ensalada panzanella', 'Palomitas de trufa'], gustan: ['Rodajas de manzana', 'Sándwich de helado', 'Sorbete de fruta estelar'], noGustan: ['Joja Cola', 'JojaMaíz', 'Nachos', 'Slimes ácidos'] },
        },
        Emily: {
            peliculas: { aman: ['El Milagro en el Rancho Coldstar', 'Las Maravillas de la Naturaleza'], gustan: ['El valiente pequeño retoño', 'Mysterium', 'El Expreso del Valle Zuzu'], noGustan: ['Wumbus', '¡Ha aullado bajo la lluvia!'] },
            snacks: { aman: ['Rodajas de manzana', 'Pack de hummus', 'Té de jazmín', 'Batido de col rizada', 'Ensalada panzanella'], gustan: ['Algodón de azúcar', 'Galleta estrella', 'Sorbete de fruta estelar'], noGustan: ['Joja Cola', 'JojaMaíz', 'Hamburguesa de salmón', 'Slimes ácidos'] },
        },
        Haley: {
            peliculas: { aman: ['El Milagro en el Rancho Coldstar', '¡Ha aullado bajo la lluvia!'], gustan: ['El valiente pequeño retoño', 'Wumbus', 'El Expreso del Valle Zuzu'], noGustan: ['Mysterium', 'Las Maravillas de la Naturaleza', 'Viaje del Rey de la Pradera'] },
            snacks: { aman: ['Mousse de capuchino', 'Algodón de azúcar', 'Sándwich de helado', 'Galleta estrella', 'Sorbete de fruta estelar'], gustan: ['Palomitas de chocolate', 'Patatas fritas', 'Pizza personal'], noGustan: ['Regaliz negro', 'Pack de hummus', 'Batido de col rizada', 'Slimes ácidos'] },
        },
        Harvey: {
            peliculas: { aman: ['El Milagro en el Rancho Coldstar', 'Las Maravillas de la Naturaleza', 'El Expreso del Valle Zuzu'], gustan: ['El valiente pequeño retoño', 'Viaje del Rey de la Pradera'], noGustan: ['Mysterium', '¡Ha aullado bajo la lluvia!', 'Wumbus'] },
            snacks: { aman: ['Rodajas de manzana', 'Mousse de capuchino', 'Té de jazmín', 'Batido de col rizada', 'Ensalada panzanella', 'Palomitas de trufa'], gustan: ['Pack de hummus', 'Hamburguesa de salmón'], noGustan: ['Algodón de azúcar', 'Joja Cola', 'JojaMaíz', 'Slimes ácidos'] },
        },
        Leah: {
            peliculas: { aman: ['Las Maravillas de la Naturaleza', 'El Expreso del Valle Zuzu'], gustan: ['El valiente pequeño retoño', 'El Milagro en el Rancho Coldstar', 'Mysterium'], noGustan: ['Wumbus', 'Viaje del Rey de la Pradera'] },
            snacks: { aman: ['Rodajas de manzana', 'Pack de hummus', 'Batido de col rizada', 'Ensalada panzanella', 'Palomitas de trufa'], gustan: ['Té de jazmín', 'Sorbete de fruta estelar'], noGustan: ['Joja Cola', 'JojaMaíz', 'Nachos', 'Slimes ácidos'] },
        },
        Maru: {
            peliculas: { aman: ['Las Maravillas de la Naturaleza', 'Wumbus'], gustan: ['El valiente pequeño retoño', 'Mysterium', 'Viaje del Rey de la Pradera'], noGustan: ['¡Ha aullado bajo la lluvia!'] },
            snacks: { aman: ['Batido de col rizada', 'Galleta estrella', 'Sorbete de fruta estelar'], gustan: ['Rodajas de manzana', 'Mousse de capuchino', 'Patatas fritas', 'Té de jazmín'], noGustan: ['Regaliz negro', 'Joja Cola', 'Slimes ácidos'] },
        },
        Penny: {
            peliculas: { aman: ['El valiente pequeño retoño', 'El Milagro en el Rancho Coldstar', 'El Expreso del Valle Zuzu'], gustan: ['Las Maravillas de la Naturaleza'], noGustan: ['Mysterium', '¡Ha aullado bajo la lluvia!', 'Wumbus'] },
            snacks: { aman: ['Rodajas de manzana', 'Mousse de capuchino', 'Té de jazmín', 'Ensalada panzanella', 'Galleta estrella'], gustan: ['Palomitas de chocolate', 'Sorbete de fruta estelar'], noGustan: ['Regaliz negro', 'Joja Cola', 'JojaMaíz', 'Slimes ácidos'] },
        },
        Sam: {
            peliculas: { aman: ['Viaje del Rey de la Pradera', 'Wumbus'], gustan: ['Mysterium', '¡Ha aullado bajo la lluvia!'], noGustan: ['El valiente pequeño retoño', 'El Expreso del Valle Zuzu'] },
            snacks: { aman: ['Patatas fritas', 'Joja Cola', 'JojaMaíz', 'Nachos', 'Pizza personal'], gustan: ['Palomitas de chocolate', 'Algodón de azúcar', 'Sándwich de helado', 'Rompemuelas', 'Slimes ácidos'], noGustan: ['Pack de hummus', 'Batido de col rizada', 'Ensalada panzanella'] },
        },
        Sebastian: {
            peliculas: { aman: ['Mysterium', '¡Ha aullado bajo la lluvia!'], gustan: ['Viaje del Rey de la Pradera', 'Wumbus'], noGustan: ['El valiente pequeño retoño', 'El Milagro en el Rancho Coldstar', 'El Expreso del Valle Zuzu'] },
            snacks: { aman: ['Mousse de capuchino', 'Patatas fritas', 'Caramelo de roca', 'Slimes ácidos'], gustan: ['Palomitas de chocolate', 'Joja Cola', 'Nachos', 'Pizza personal'], noGustan: ['Rodajas de manzana', 'Batido de col rizada', 'Ensalada panzanella'] },
        },
        Shane: {
            peliculas: { aman: ['Viaje del Rey de la Pradera', 'Wumbus'], gustan: ['Mysterium', '¡Ha aullado bajo la lluvia!'], noGustan: ['El valiente pequeño retoño', 'El Expreso del Valle Zuzu'] },
            snacks: { aman: ['Patatas fritas', 'Joja Cola', 'JojaMaíz', 'Nachos', 'Pizza personal'], gustan: ['Palomitas de chocolate', 'Hamburguesa de salmón'], noGustan: ['Batido de col rizada', 'Ensalada panzanella', 'Té de jazmín'] },
        },
    };

    const HOME_MAP_COORDS = [
        { match: /Pierre/i, thumb: 'Imagenes/Mapa/Tienda_Pierre.png', x: 58.5, y: 44.5, label: 'Tienda local Pierre\'s (Pueblo Pelícano)' },
        { match: /Carpintería|Robin/i, thumb: '', x: 57.5, y: 24.5, label: 'Carpintería (La Montaña)' },
        { match: /Salón/i, thumb: '', x: 59.0, y: 51.0, label: 'Salón Fruta Estelar (Pueblo)' },
        { match: /Clínica/i, thumb: '', x: 56.5, y: 44.5, label: 'Clínica de Harvey (Pueblo)' },
        { match: /Playa|Willy|Elliott/i, thumb: '', x: 69.0, y: 83.0, label: 'La Playa' },
        { match: /Mago|Torre/i, thumb: '', x: 18.0, y: 63.0, label: 'Torre del Mago (Bosque Tizón)' },
        { match: /Marnie|Rancho/i, thumb: '', x: 35.0, y: 60.5, label: 'Rancho de Marnie (Bosque Tizón)' },
        { match: /Leah/i, thumb: '', x: 39.0, y: 63.5, label: 'Cabaña de Leah (Bosque Tizón)' },
        { match: /Herrería|Clint/i, thumb: '', x: 75.0, y: 51.5, label: 'Herrería (Pueblo)' },
        { match: /Museo/i, thumb: '', x: 75.0, y: 57.0, label: 'Museo (Pueblo)' },
        { match: /Caravana|Penny|Pam/i, thumb: '', x: 64.5, y: 56.5, label: 'Caravana (Pueblo)' },
        { match: /Mansión|Lewis/i, thumb: '', x: 63.5, y: 63.5, label: 'Mansión del Alcalde (Pueblo)' },
        { match: /Willow|Haley|Emily/i, thumb: 'Imagenes/Mapa/Casa_Haley_Emily.png', x: 55.0, y: 63.0, label: 'Calle Sauce 2 (Pueblo)' },
        { match: /Jodi|Sam/i, thumb: '', x: 55.0, y: 63.0, label: 'Calle Sauce 1 (Pueblo)' },
        { match: /George|Evelyn|Alex/i, thumb: 'Imagenes/Mapa/Casa_Alex.png', x: 63.5, y: 51.0, label: 'Camino del Río 1 (Pueblo)' },
        { match: /Linus/i, thumb: '', x: 62.0, y: 21.0, label: 'Tienda de campaña (La Montaña)' },
    ];

    function getHomeMapInfo(hogar) {
        for (const item of HOME_MAP_COORDS) {
            if (item.match.test(hogar || '')) return item;
        }
        return { thumb: '', x: 58.5, y: 48.0, label: hogar || 'Pueblo Pelícano' };
    }

    function renderMiniPeopleList(text) {
        if (!text) return '';
        const parts = String(text).split(',').map((s) => s.trim()).filter(Boolean);
        const chips = parts.map((part) => {
            const villager = ALDEANOS_DATA.find((v) => new RegExp(`\\b${v.nombre}\\b`, 'i').test(part));
            if (villager) {
                return `<span class="profile-mini-chip"><img src="Imagenes/Aldeanos/${encodeURIComponent(villager.imagen)}" alt="${escapeHtml(villager.nombre)}" class="profile-mini-img"><span>${escapeHtml(part)}</span></span>`;
            }
            return `<span class="profile-mini-chip"><span>${escapeHtml(part)}</span></span>`;
        });
        return `<div class="profile-mini-list">${chips.join('')}</div>`;
    }

    function renderSeasonScheduleBlock(titulo, claseEstacion, filas, abiertoPorDefecto = false) {
        if (!filas || filas.length === 0) return '';
        const esMultiVariante = Boolean(filas[0] && filas[0].pasos);
        const seasonIcon = SEASON_ICON_MAP[titulo];
        const seasonIconHtml = seasonIcon
            ? `<img src="${seasonIcon}" alt="" class="season-mini-icon">`
            : '';
        const contenidoHtml = esMultiVariante
            ? filas
                  .map(
                      (variante, idx) => `
                <div class="schedule-variant-group variant-alt-${idx % 4}">
                    <div class="schedule-variant-title">${escapeHtml(variante.titulo)}</div>
                    <div class="schedule-list">
                        ${variante.pasos
                            .map(
                                (h) => `
                            <div class="schedule-item">
                                <strong class="schedule-hour-badge">${escapeHtml(h.hora)}</strong>
                                <span>${escapeHtml(h.lugar)}</span>
                            </div>
                        `
                            )
                            .join('')}
                    </div>
                </div>
            `
                  )
                  .join('')
            : `<div class="schedule-list">
                ${filas
                    .map(
                        (h) => `
                    <div class="schedule-item">
                        <strong class="schedule-hour-badge">${escapeHtml(h.hora || h.dia)}</strong>
                        <span>${escapeHtml(h.lugar || h.detalle)}</span>
                    </div>
                `
                    )
                    .join('')}
            </div>`;

        return `
            <details class="season-accordion" ${abiertoPorDefecto ? 'open' : ''}>
                <summary class="season-accordion-head ${claseEstacion}">
                    <span class="season-accordion-title">${seasonIconHtml}<span>${escapeHtml(titulo)}</span></span>
                </summary>
                <div class="season-accordion-body">
                    ${contenidoHtml}
                </div>
            </details>
        `;
    }

    function renderHeartEventRow(ev) {
        if (typeof ev === 'object' && ev !== null) {
            const num = parseInt(ev.corazones, 10) || 2;
            let imgNum = num;
            if (!HEART_BAR_IMAGES.has(imgNum)) {
                if (num >= 12) imgNum = 14;
                else if (num >= 9) imgNum = 10;
                else if (num >= 7) imgNum = 8;
                else if (num >= 5) imgNum = 6;
                else if (num >= 3) imgNum = 4;
                else imgNum = 2;
            }
            const labelHtml = ev.etiqueta
                ? `<span class="heart-event-label">${escapeHtml(ev.etiqueta)}</span>`
                : imgNum !== num
                ? `<span class="heart-event-label">(${num} corazones)</span>`
                : '';
            const triggerHtml = ev.activacion
                ? `<div class="heart-event-trigger">Activación: ${escapeHtml(ev.activacion)}</div>`
                : '';
            const choicesHtml =
                ev.opciones && ev.opciones.length
                    ? `<ul class="heart-event-choices">${ev.opciones.map((op) => `<li>${escapeHtml(op)}</li>`).join('')}</ul>`
                    : '';
            const extraHtml = ev.extra ? `<div class="heart-event-extra">${escapeHtml(ev.extra)}</div>` : '';

            return `
                <li class="heart-event-row">
                    <div class="heart-event-top">
                        <img src="Imagenes/Corazones/${imgNum}_corazones.png" alt="${num} corazones" title="${num} corazones" class="heart-bar-img">
                        ${labelHtml}
                    </div>
                    ${triggerHtml}
                    <span class="heart-event-desc">${escapeHtml(ev.detalle)}</span>
                    ${choicesHtml}
                    ${extraHtml}
                </li>
            `;
        }

        const match = String(ev).match(/^(\d+)\s+corazones:\s*(.+)$/i);
        if (!match) {
            return `<li class="heart-event-row"><span class="heart-event-desc">${escapeHtml(ev)}</span></li>`;
        }
        const num = parseInt(match[1], 10);
        const desc = match[2];
        let imgNum = num;
        if (!HEART_BAR_IMAGES.has(imgNum)) {
            if (num >= 12) imgNum = 14;
            else if (num >= 9) imgNum = 10;
            else if (num >= 7) imgNum = 8;
            else if (num >= 5) imgNum = 6;
            else if (num >= 3) imgNum = 4;
            else imgNum = 2;
        }
        const labelExtra = imgNum === num ? '' : `<span class="heart-event-label">(${num} corazones)</span>`;
        return `
            <li class="heart-event-row">
                <div class="heart-event-top">
                    <img src="Imagenes/Corazones/${imgNum}_corazones.png" alt="${num} corazones" title="${num} corazones" class="heart-bar-img">
                    ${labelExtra}
                </div>
                <span class="heart-event-desc">${escapeHtml(desc)}</span>
            </li>
        `;
    }

    const MOVIE_ICON_MAP = {
        'El valiente arbolito': 'Imagenes/Cine/Peliculas/El_valiente_arbolito.png',
        'El valiente pequeño retoño': 'Imagenes/Cine/Peliculas/El_valiente_arbolito.png',
        'Misterium': 'Imagenes/Cine/Peliculas/Misterium.png',
        'Mysterium': 'Imagenes/Cine/Peliculas/Misterium.png',
        'El Viaje del Rey de la Pradera: La Película': 'Imagenes/Cine/Peliculas/Viaje_del_Rey_de_la_Pradera.png',
        'Viaje del Rey de la Pradera': 'Imagenes/Cine/Peliculas/Viaje_del_Rey_de_la_Pradera.png',
        'Wumbus': 'Imagenes/Cine/Peliculas/Wumbus.png',
        'El Expreso a Ciudad Zuzu': 'Imagenes/Cine/Peliculas/Expreso_Ciudad_Zuzu.png',
        'El Expreso del Valle Zuzu': 'Imagenes/Cine/Peliculas/Expreso_Ciudad_Zuzu.png',
        'El milagro en rancho Estrellafría': 'Imagenes/Cine/Peliculas/Milagro_Rancho_Estrellafria.png',
        'El Milagro en el Rancho Coldstar': 'Imagenes/Cine/Peliculas/Milagro_Rancho_Estrellafria.png',
        'Maravillas naturales: explorando nuestro exhuberante mundo': 'Imagenes/Cine/Peliculas/Maravillas_naturales.png',
        'Las Maravillas de la Naturaleza': 'Imagenes/Cine/Peliculas/Maravillas_naturales.png',
        'Aúlla bajo la lluvia': 'Imagenes/Cine/Peliculas/Aulla_bajo_la_lluvia.png',
        '¡Ha aullado bajo la lluvia!': 'Imagenes/Cine/Peliculas/Aulla_bajo_la_lluvia.png',
    };

    const SNACK_ICON_MAP = {
        'Piruleta': 'Imagenes/Cine/Snacks/Piruleta.png',
        'Caramelo de roca': 'Imagenes/Cine/Snacks/Piruleta.png',
        'Sorbete de fruta estelar': 'Imagenes/Cine/Snacks/Sorbete_de_fruta_estelar.png',
        'Batido de col rizada': 'Imagenes/Cine/Snacks/Batido_de_col_rizada.png',
        'Bolsa de aperitivos de hummus': 'Imagenes/Cine/Snacks/Bolsa_de_hummus.png',
        'Pack de hummus': 'Imagenes/Cine/Snacks/Bolsa_de_hummus.png',
        'Ensalada Panzanella': 'Imagenes/Cine/Snacks/Ensalada_Panzanella.png',
        'Ensalada panzanella': 'Imagenes/Cine/Snacks/Ensalada_Panzanella.png',
        'Joja Cola': 'Imagenes/Cine/Snacks/Joja_Cola.png',
        'Maíz de Joja': 'Imagenes/Cine/Snacks/Maiz_de_Joja.png',
        'JojaMaíz': 'Imagenes/Cine/Snacks/Maiz_de_Joja.png',
        'Regaliz negro': 'Imagenes/Cine/Snacks/Regaliz_negro.png',
        'Té de jazmín': 'Imagenes/Cine/Snacks/Te_de_jazmin.png',
        'Algodón de azúcar': 'Imagenes/Cine/Snacks/Algodon_de_azucar.png',
        'Slimes ácidos': 'Imagenes/Cine/Snacks/Slimes_acidos.png',
        'Pizza personal': 'Imagenes/Cine/Snacks/Pizza_personal.png',
        'Nachos': 'Imagenes/Cine/Snacks/Nachos.png',
        'Hamburguesa de salmón': 'Imagenes/Cine/Snacks/Hamburguesa_de_salmon.png',
        'Sándwich de helado': 'Imagenes/Cine/Snacks/Sandwich_de_helado.png',
        'Palomitas': 'Imagenes/Cine/Snacks/Palomitas.png',
        'Patatas fritas': 'Imagenes/Cine/Snacks/Patatas_fritas.png',
        'Palomitas de chocolate': 'Imagenes/Cine/Snacks/Palomitas_de_chocolate.png',
        'Galleta estrella': 'Imagenes/Cine/Snacks/Galleta_estrella.png',
        'Rompemuelas': 'Imagenes/Cine/Snacks/Rompemuelas.png',
        'Rodajas de manzana': 'Imagenes/Cine/Snacks/Rodajas_de_manzana.png',
        'Palomitas de trufa': 'Imagenes/Cine/Snacks/Palomitas_de_trufa.png',
        'Mousse de capuchino': 'Imagenes/Cine/Snacks/Mousse_de_capuchino.png',
    };

    function renderCinemaSection(a) {
        const cine = a.cine || CINE_BY_VILLAGER[a.nombre];
        if (!cine) return '';
        const renderBadges = (items, cls, iconMap) =>
            (items || [])
                .map((it) => {
                    const icon = iconMap[it];
                    if (icon) {
                        return `<span class="cinema-badge cinema-badge-with-icon ${cls}"><img src="${icon}" alt="" class="cinema-badge-icon" onerror="this.style.display='none'"><span>${escapeHtml(it)}</span></span>`;
                    }
                    return `<span class="cinema-badge ${cls}">${escapeHtml(it)}</span>`;
                })
                .join('');

        return `
            <section class="modal-section">
                <h3>Cine y Snacks (Teatro)</h3>
                <div class="cinema-grid">
                    <div class="cinema-card">
                        <h4>Películas</h4>
                        <div class="cinema-tier">
                            <span class="cinema-tier-label tier-love">Le encantan</span>
                            <div class="cinema-badges">${renderBadges(cine.peliculas.aman, 'is-love', MOVIE_ICON_MAP)}</div>
                        </div>
                        <div class="cinema-tier">
                            <span class="cinema-tier-label tier-like">Le gustan</span>
                            <div class="cinema-badges">${renderBadges(cine.peliculas.gustan, 'is-like', MOVIE_ICON_MAP)}</div>
                        </div>
                        <div class="cinema-tier">
                            <span class="cinema-tier-label tier-dislike">No le gustan</span>
                            <div class="cinema-badges">${renderBadges(cine.peliculas.noGustan, 'is-dislike', MOVIE_ICON_MAP)}</div>
                        </div>
                    </div>
                    <div class="cinema-card">
                        <h4>Snacks (Concesiones)</h4>
                        <div class="cinema-tier">
                            <span class="cinema-tier-label tier-love">Le encantan</span>
                            <div class="cinema-badges">${renderBadges(cine.snacks.aman, 'is-love', SNACK_ICON_MAP)}</div>
                        </div>
                        <div class="cinema-tier">
                            <span class="cinema-tier-label tier-like">Le gustan</span>
                            <div class="cinema-badges">${renderBadges(cine.snacks.gustan, 'is-like', SNACK_ICON_MAP)}</div>
                        </div>
                        <div class="cinema-tier">
                            <span class="cinema-tier-label tier-dislike">No le gustan</span>
                            <div class="cinema-badges">${renderBadges(cine.snacks.noGustan, 'is-dislike', SNACK_ICON_MAP)}</div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    function renderModal() {
        const modalRoot = document.getElementById('villagerModalRoot');
        if (!modalRoot) return;

        const a = state.seleccionado;
        if (!a) {
            modalRoot.innerHTML = '';
            document.body.classList.remove('modal-open');
            return;
        }

        const sClass = SEASON_CLASS[a.cumpleEstacion] || '';
        const sIcon = SEASON_ICON_MAP[a.cumpleEstacion] || '';
        const sIconHtml = sIcon ? `<img src="${sIcon}" alt="" class="season-mini-icon">` : '';
        document.body.classList.add('modal-open');
        const hEst = a.horariosEstacion;
        const mapInfo = getHomeMapInfo(a.hogar);
        const homeThumbHtml = mapInfo.thumb
            ? `<img src="${mapInfo.thumb}" alt="${escapeHtml(a.hogar)}" class="profile-home-thumb">`
            : '';
        const hasCine = Boolean(a.cine || CINE_BY_VILLAGER[a.nombre]);
        const activeTab = state.tabModal || 'horarios';

        const matrimonioDefault = a.casable
            ? [
                  { hora: 'Días en el pueblo', lugar: `Sale de la granja ciertos días de la semana para visitar ${a.hogar} o el pueblo y regresa a dormir por la noche.` },
                  { hora: 'En la granja', lugar: 'Añade su propia habitación a la derecha y una zona exterior personalizada detrás de la casa. Puede regar cultivos, reparar vallas, alimentar animales y darte desayunos o regalos por la mañana.' },
              ]
            : [];
        const infoMatrimonio = hEst.matrimonio || matrimonioDefault;

        const tabHorariosHtml = `
            <section class="modal-section">
                <div class="modal-section-head-row">
                    <h3>Horarios por estación, desviaciones y matrimonio</h3>
                </div>
                <div class="seasonal-schedules-wrap">
                    ${renderSeasonScheduleBlock('Primavera', 's-spring', hEst.primavera)}
                    ${renderSeasonScheduleBlock('Verano', 's-summer', hEst.verano)}
                    ${renderSeasonScheduleBlock('Otoño', 's-fall', hEst.otono)}
                    ${renderSeasonScheduleBlock('Invierno', 's-winter', hEst.invierno)}
                    ${renderSeasonScheduleBlock('Desviaciones (Lluvia, Clínica, Festivales, Isla)', 's-all', hEst.especiales)}
                    ${a.casable ? renderSeasonScheduleBlock('Matrimonio (Rutina en la granja)', 's-marriage', infoMatrimonio) : ''}
                </div>
            </section>
        `;

        const tabRegalosHtml = `
            <section class="modal-section">
                <h3>Preferencias de regalos (pasa el cursor para ver dónde conseguirlos o qué incluyen)</h3>
                <div class="gift-accordions-wrap">
                    <details class="gift-accordion" open>
                        <summary class="gift-accordion-head tier-love-head">
                            <span>Le encantan (+80 amistad)</span>
                        </summary>
                        <div class="gift-accordion-body">
                            <div class="villager-gifts-list">
                                ${a.regalos.aman.map(renderGiftPill).join('')}
                            </div>
                        </div>
                    </details>
                    <details class="gift-accordion">
                        <summary class="gift-accordion-head tier-like-head">
                            <span>Le gustan (+45 amistad)</span>
                        </summary>
                        <div class="gift-accordion-body">
                            <div class="villager-gifts-list">
                                ${a.regalos.gustan.map(renderGiftPill).join('')}
                            </div>
                        </div>
                    </details>
                    ${
                        a.regalos.neutrales && a.regalos.neutrales.length
                            ? `<details class="gift-accordion">
                                <summary class="gift-accordion-head tier-neutral-head">
                                    <span>Neutrales (0 amistad)</span>
                                </summary>
                                <div class="gift-accordion-body">
                                    <div class="villager-gifts-list">
                                        ${a.regalos.neutrales.map(renderGiftPill).join('')}
                                    </div>
                                </div>
                            </details>`
                            : ''
                    }
                    <details class="gift-accordion">
                        <summary class="gift-accordion-head tier-dislike-head">
                            <span>No le gustan (-20 amistad)</span>
                        </summary>
                        <div class="gift-accordion-body">
                            <div class="villager-gifts-list">
                                ${a.regalos.noGustan.map(renderGiftPill).join('')}
                            </div>
                        </div>
                    </details>
                    <details class="gift-accordion">
                        <summary class="gift-accordion-head tier-hate-head">
                            <span>Odia (-40 amistad)</span>
                        </summary>
                        <div class="gift-accordion-body">
                            <div class="villager-gifts-list">
                                ${a.regalos.odian.map(renderGiftPill).join('')}
                            </div>
                        </div>
                    </details>
                </div>
            </section>
        `;

        const tabEventosHtml = `
            <section class="modal-section">
                <h3>Eventos de amistad</h3>
                <ul class="events-list-rich">
                    ${a.eventos.map(renderHeartEventRow).join('')}
                </ul>
            </section>
        `;

        const tabCineHtml = hasCine
            ? renderCinemaSection(a)
            : `<section class="modal-section"><p>Información de Cine y Snacks próximamente para este aldeano.</p></section>`;

        let bodyContentHtml = tabHorariosHtml;
        if (activeTab === 'regalos') bodyContentHtml = tabRegalosHtml;
        else if (activeTab === 'eventos') bodyContentHtml = tabEventosHtml;
        else if (activeTab === 'cine') bodyContentHtml = tabCineHtml;

        modalRoot.innerHTML = `
            <div class="villager-modal-backdrop" id="villagerModalBackdrop">
                <div class="villager-modal" role="dialog" aria-modal="true" aria-labelledby="modalVillagerName">
                    <div class="modal-header">
                        <button type="button" class="modal-close-btn" id="closeVillagerModal" aria-label="Cerrar">✕</button>
                        <div class="modal-header-grid">
                            <div class="modal-col-left">
                                <div class="modal-portrait-frame">
                                    <img src="Imagenes/Aldeanos/${encodeURIComponent(a.imagen)}" alt="${escapeHtml(a.nombre)}">
                                </div>
                                <div class="modal-title-row">
                                    <h2 id="modalVillagerName">${escapeHtml(a.nombre)}</h2>
                                    <span class="bday-pill ${sClass}">${sIconHtml}<span>Cumpleaños: ${escapeHtml(a.cumpleEstacion)} ${a.cumpleDia}</span></span>
                                </div>
                                <div class="profile-fact-item profile-home-card">
                                    <span class="profile-fact-label">Hogar</span>
                                    <div class="profile-home-row">
                                        ${homeThumbHtml}
                                        <span class="profile-fact-value">${escapeHtml(a.hogar)}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="modal-col-right">
                                <div class="profile-map-card" title="Ubicación aproximada de ${escapeHtml(a.hogar)}">
                                    <div class="profile-map-wrap">
                                        <img src="Imagenes/Mapa/Mapa_Valle.png" alt="Mapa de Pueblo Pelícano" class="profile-map-img">
                                        <span class="profile-map-pin" style="left: ${mapInfo.x}%; top: ${mapInfo.y}%;"></span>
                                    </div>
                                    <span class="profile-map-caption">Mapa: ${escapeHtml(mapInfo.label)}</span>
                                </div>
                                <div class="profile-fact-item">
                                    <span class="profile-fact-label">Familia</span>
                                    ${renderMiniPeopleList(a.familia)}
                                </div>
                                ${a.amigos ? `<div class="profile-fact-item"><span class="profile-fact-label">Amigos</span>${renderMiniPeopleList(a.amigos)}</div>` : ''}
                            </div>
                        </div>
                        ${a.cita ? `<div class="profile-quote-box">${escapeHtml(a.cita)}</div>` : ''}
                        <div class="profile-notes-stack">
                            <div class="modal-note-box">
                                <strong>Dato práctico:</strong> ${escapeHtml(a.nota)}
                            </div>
                            ${
                                a.curiosidades && a.curiosidades.length
                                    ? `<details class="profile-curiosities-details">
                                        <summary>Datos curiosos (${a.curiosidades.length})</summary>
                                        <ul class="profile-curiosities-list">
                                            ${a.curiosidades.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
                                        </ul>
                                    </details>`
                                    : ''
                            }
                        </div>
                    </div>

                    <div class="modal-tabs-bar" role="tablist">
                        <button type="button" class="modal-tab-btn ${activeTab === 'horarios' ? 'active' : ''}" data-modal-tab="horarios">Horarios</button>
                        <button type="button" class="modal-tab-btn ${activeTab === 'regalos' ? 'active' : ''}" data-modal-tab="regalos">Regalos</button>
                        <button type="button" class="modal-tab-btn ${activeTab === 'eventos' ? 'active' : ''}" data-modal-tab="eventos">Eventos</button>
                        ${hasCine ? `<button type="button" class="modal-tab-btn ${activeTab === 'cine' ? 'active' : ''}" data-modal-tab="cine">Cine y Snacks</button>` : ''}
                    </div>

                    <div class="modal-body" id="villagerModalBody">
                        ${bodyContentHtml}
                    </div>
                </div>
            </div>
        `;

        const modalEl = modalRoot.querySelector('.villager-modal');
        const modalBodyEl = document.getElementById('villagerModalBody');
        const tabContents = {
            horarios: tabHorariosHtml,
            regalos: tabRegalosHtml,
            eventos: tabEventosHtml,
            cine: tabCineHtml,
        };

        document.querySelectorAll('[data-modal-tab]').forEach((btn) => {
            btn.addEventListener('click', () => {
                hideFloatingTooltip();
                const nextTab = btn.getAttribute('data-modal-tab');
                state.tabModal = nextTab;
                const savedScroll = modalEl ? modalEl.scrollTop : 0;

                document.querySelectorAll('[data-modal-tab]').forEach((b) => {
                    b.classList.toggle('active', b === btn);
                });

                if (modalBodyEl) {
                    modalBodyEl.innerHTML = tabContents[nextTab] || tabHorariosHtml;
                }

                if (modalEl) {
                    modalEl.scrollTop = savedScroll;
                }
            });
        });

        const closeBtn = document.getElementById('closeVillagerModal');
        const backdrop = document.getElementById('villagerModalBackdrop');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                hideFloatingTooltip();
                state.seleccionado = null;
                renderModal();
            });
        }
        if (backdrop) {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    hideFloatingTooltip();
                    state.seleccionado = null;
                    renderModal();
                }
            });
        }
    }

    let floatingTooltipEl = null;

    function ensureFloatingTooltip() {
        if (!floatingTooltipEl) {
            floatingTooltipEl = document.createElement('div');
            floatingTooltipEl.className = 'gift-floating-tooltip';
            floatingTooltipEl.setAttribute('role', 'tooltip');
            document.body.appendChild(floatingTooltipEl);
        }
        return floatingTooltipEl;
    }

    function showFloatingTooltip(targetEl) {
        const text = targetEl.getAttribute('data-tooltip');
        if (!text) return;
        const tip = ensureFloatingTooltip();
        tip.textContent = text;
        tip.classList.add('visible');

        const rect = targetEl.getBoundingClientRect();
        const tipRect = tip.getBoundingClientRect();
        const margin = 12;

        let left = rect.left + rect.width / 2 - tipRect.width / 2;
        if (left < margin) left = margin;
        if (left + tipRect.width > window.innerWidth - margin) {
            left = window.innerWidth - tipRect.width - margin;
        }

        let top = rect.top - tipRect.height - 8;
        if (top < margin) {
            top = rect.bottom + 8;
        }

        tip.style.left = `${Math.round(left)}px`;
        tip.style.top = `${Math.round(top)}px`;
    }

    function hideFloatingTooltip() {
        if (floatingTooltipEl) {
            floatingTooltipEl.classList.remove('visible');
        }
    }

    function init() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.seleccionado) {
                hideFloatingTooltip();
                state.seleccionado = null;
                renderModal();
            }
        });

        document.addEventListener('mouseover', (e) => {
            const pill = e.target.closest('.gift-pill[data-tooltip]');
            if (pill) showFloatingTooltip(pill);
        });

        document.addEventListener('mouseout', (e) => {
            const pill = e.target.closest('.gift-pill[data-tooltip]');
            if (pill && (!e.relatedTarget || !pill.contains(e.relatedTarget))) {
                hideFloatingTooltip();
            }
        });

        renderSections();
    }

    document.addEventListener('DOMContentLoaded', init);
})();
