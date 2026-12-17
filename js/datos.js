const CULTIVOS_DATA = [
    {
        "nombre": "Ajo",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 4,
        "fases": [
            1,
            1,
            1,
            1
        ],
        "rebrote": false,
        "precio_semilla": 40,
        "precio_venta": 60,
        "descripcion": "Pierre (Año 2)",
        "tipo": "Compradas"
    },
    {
        "nombre": "Allium azul",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 7,
        "fases": [
            1,
            2,
            2,
            2
        ],
        "rebrote": false,
        "precio_semilla": 30,
        "precio_venta": 50,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Arroz sin moler",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 8,
        "fases": [
            1,
            2,
            2,
            3
        ],
        "rebrote": false,
        "precio_semilla": 40,
        "precio_venta": 30,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Chirivia",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 4,
        "fases": [
            1,
            1,
            1,
            1
        ],
        "rebrote": false,
        "precio_semilla": 20,
        "precio_venta": 35,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Col rizada",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 6,
        "fases": [
            1,
            2,
            2,
            1
        ],
        "rebrote": false,
        "precio_semilla": 70,
        "precio_venta": 110,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Coliflor",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 12,
        "fases": [
            1,
            2,
            4,
            4,
            1
        ],
        "rebrote": false,
        "precio_semilla": 80,
        "precio_venta": 175,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Fresa",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 8,
        "fases": [
            1,
            1,
            2,
            2,
            2
        ],
        "rebrote": true,
        "dias_rebrote": 4,
        "precio_semilla": 100,
        "precio_venta": 120,
        "descripcion": "Festival Huevo \/ Guardadas",
        "tipo": "Especial"
    },
    {
        "nombre": "Judia verde",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 10,
        "fases": [
            1,
            1,
            1,
            3,
            4
        ],
        "rebrote": true,
        "dias_rebrote": 3,
        "precio_semilla": 60,
        "precio_venta": 40,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Patata",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 6,
        "fases": [
            1,
            1,
            1,
            2,
            1
        ],
        "rebrote": false,
        "precio_semilla": 50,
        "precio_venta": 80,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Ruibarbo",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 13,
        "fases": [
            2,
            2,
            2,
            3,
            4
        ],
        "rebrote": false,
        "precio_semilla": 100,
        "precio_venta": 220,
        "descripcion": "Oasis",
        "tipo": "Compradas"
    },
    {
        "nombre": "Tulipan",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 6,
        "fases": [
            1,
            1,
            2,
            2
        ],
        "rebrote": false,
        "precio_semilla": 20,
        "precio_venta": 30,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Zanahoria",
        "temporada": [
            "Primavera",
            "Invernadero"
        ],
        "dias_crecimiento": 3,
        "fases": [
            1,
            1,
            1
        ],
        "rebrote": false,
        "precio_semilla": 0,
        "precio_venta": 35,
        "descripcion": "Cavando",
        "tipo": "Recogidas"
    },
    {
        "nombre": "Amapola",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 7,
        "fases": [
            1,
            2,
            2,
            2
        ],
        "rebrote": false,
        "precio_semilla": 100,
        "precio_venta": 140,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Arandano",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 13,
        "fases": [
            1,
            3,
            3,
            4,
            2
        ],
        "rebrote": true,
        "dias_rebrote": 4,
        "multiplicador": 3,
        "precio_semilla": 80,
        "precio_venta": 50,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Calabaza amarilla",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 6,
        "fases": [
            1,
            2,
            2,
            1
        ],
        "rebrote": true,
        "dias_rebrote": 3,
        "precio_semilla": 0,
        "precio_venta": 45,
        "descripcion": "Encontrada",
        "tipo": "Recogidas"
    },
    {
        "nombre": "Carambola",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 13,
        "fases": [
            2,
            3,
            2,
            3,
            3
        ],
        "rebrote": false,
        "precio_semilla": 400,
        "precio_venta": 750,
        "descripcion": "Oasis",
        "tipo": "Compradas"
    },
    {
        "nombre": "Chile",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 5,
        "fases": [
            1,
            1,
            1,
            1,
            1
        ],
        "rebrote": true,
        "dias_rebrote": 3,
        "precio_semilla": 40,
        "precio_venta": 40,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Girasol",
        "temporada": [
            "Verano",
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 8,
        "fases": [
            1,
            2,
            2,
            3
        ],
        "rebrote": false,
        "precio_semilla": 125,
        "precio_venta": 80,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Lentejuela de verano",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 8,
        "fases": [
            1,
            2,
            2,
            3
        ],
        "rebrote": false,
        "precio_semilla": 50,
        "precio_venta": 90,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Lombarda",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 9,
        "fases": [
            2,
            2,
            2,
            3
        ],
        "rebrote": false,
        "precio_semilla": 100,
        "precio_venta": 260,
        "descripcion": "Año 2",
        "tipo": "Compradas"
    },
    {
        "nombre": "Lupulo",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 11,
        "fases": [
            1,
            2,
            3,
            3,
            2
        ],
        "rebrote": true,
        "dias_rebrote": 1,
        "precio_semilla": 60,
        "precio_venta": 25,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Maiz",
        "temporada": [
            "Verano",
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 14,
        "fases": [
            2,
            3,
            3,
            3,
            3
        ],
        "rebrote": true,
        "dias_rebrote": 4,
        "precio_semilla": 150,
        "precio_venta": 50,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Melon",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 12,
        "fases": [
            2,
            3,
            4,
            3
        ],
        "rebrote": false,
        "precio_semilla": 80,
        "precio_venta": 250,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Rabano",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 6,
        "fases": [
            2,
            1,
            2,
            1
        ],
        "rebrote": false,
        "precio_semilla": 40,
        "precio_venta": 90,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Tomate",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 11,
        "fases": [
            2,
            2,
            2,
            2,
            3
        ],
        "rebrote": true,
        "dias_rebrote": 4,
        "precio_semilla": 50,
        "precio_venta": 60,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Trigo",
        "temporada": [
            "Verano",
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 4,
        "fases": [
            1,
            1,
            1,
            1
        ],
        "rebrote": false,
        "precio_semilla": 10,
        "precio_venta": 25,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Alcachofa",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 8,
        "fases": [
            2,
            2,
            2,
            2
        ],
        "rebrote": false,
        "precio_semilla": 30,
        "precio_venta": 160,
        "descripcion": "Año 2",
        "tipo": "Compradas"
    },
    {
        "nombre": "Amaranto",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 7,
        "fases": [
            1,
            2,
            2,
            2
        ],
        "rebrote": false,
        "precio_semilla": 70,
        "precio_venta": 150,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Berenjena",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 5,
        "fases": [
            1,
            1,
            1,
            1,
            1
        ],
        "rebrote": true,
        "dias_rebrote": 5,
        "precio_semilla": 20,
        "precio_venta": 60,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Brocoli",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 8,
        "fases": [
            1,
            2,
            2,
            3
        ],
        "rebrote": false,
        "precio_semilla": 0,
        "precio_venta": 70,
        "descripcion": "Encontrado",
        "tipo": "Recogidas"
    },
    {
        "nombre": "Calabaza",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 13,
        "fases": [
            2,
            3,
            4,
            4
        ],
        "rebrote": false,
        "precio_semilla": 100,
        "precio_venta": 320,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Col china",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 4,
        "fases": [
            1,
            1,
            1,
            1
        ],
        "rebrote": false,
        "precio_semilla": 50,
        "precio_venta": 80,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Grosella",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 7,
        "fases": [
            1,
            2,
            1,
            1,
            2
        ],
        "rebrote": true,
        "dias_rebrote": 5,
        "multiplicador": 2,
        "precio_semilla": 240,
        "precio_venta": 75,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Ñame",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 10,
        "fases": [
            2,
            3,
            3,
            2
        ],
        "rebrote": false,
        "precio_semilla": 60,
        "precio_venta": 160,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Remolacha",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 6,
        "fases": [
            1,
            2,
            2,
            1
        ],
        "rebrote": false,
        "precio_semilla": 20,
        "precio_venta": 100,
        "descripcion": "Oasis",
        "tipo": "Compradas"
    },
    {
        "nombre": "Rosa hada",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 12,
        "fases": [
            2,
            3,
            4,
            3
        ],
        "rebrote": false,
        "precio_semilla": 200,
        "precio_venta": 290,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Uva",
        "temporada": [
            "Otoño",
            "Invernadero"
        ],
        "dias_crecimiento": 10,
        "fases": [
            1,
            1,
            2,
            3,
            3
        ],
        "rebrote": true,
        "dias_rebrote": 3,
        "precio_semilla": 60,
        "precio_venta": 80,
        "descripcion": "Pierre",
        "tipo": "Compradas"
    },
    {
        "nombre": "Grano de cafe",
        "temporada": [
            "Primavera",
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 10,
        "fases": [
            1,
            2,
            2,
            3,
            2
        ],
        "rebrote": true,
        "dias_rebrote": 2,
        "precio_semilla": 2500,
        "precio_venta": 15,
        "multiplicador": 4,
        "descripcion": "Carro",
        "tipo": "Compradas"
    },
    {
        "nombre": "Fruto de taro",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 10,
        "fases": [
            2,
            3,
            3,
            2
        ],
        "rebrote": false,
        "precio_semilla": 0,
        "precio_venta": 100,
        "descripcion": "Isla",
        "tipo": "Especial"
    },
    {
        "nombre": "Piña",
        "temporada": [
            "Verano",
            "Invernadero"
        ],
        "dias_crecimiento": 14,
        "fases": [
            2,
            3,
            3,
            3,
            3
        ],
        "rebrote": true,
        "dias_rebrote": 7,
        "precio_semilla": 0,
        "precio_venta": 300,
        "descripcion": "Isla",
        "tipo": "Especial"
    },
    {
        "nombre": "Higo chumbo",
        "temporada": [
            "Invernadero"
        ],
        "dias_crecimiento": 12,
        "fases": [
            2,
            3,
            4,
            3
        ],
        "rebrote": true,
        "dias_rebrote": 3,
        "precio_semilla": 150,
        "precio_venta": 75,
        "descripcion": "Oasis",
        "tipo": "Compradas"
    },
    {
        "nombre": "Fruta milenaria",
        "temporada": [
            "Invernadero"
        ],
        "dias_crecimiento": 27,
        "fases": [
            4,
            5,
            5,
            6,
            7
        ],
        "rebrote": true,
        "dias_rebrote": 7,
        "precio_semilla": 0,
        "precio_venta": 550,
        "descripcion": "Especial",
        "tipo": "Especial"
    }
];
