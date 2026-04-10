# API REST - Guía Completa de Consultas Postman

Esta guía contiene todas las consultas necesarias para crear, leer, actualizar y eliminar datos en cada tabla de la API.

---

## Tabla de Contenidos

1. UNIVERSOS
2. TIPOS DE PERSONAJE
3. ESTADOS
4. PERSONAJES

---

## UNIVERSOS

Los universos son los mundos principales donde existen los personajes (Marvel, DC, etc).

### Obtener todos los universos

Metodo: GET
URL: http://localhost:3000/api/universos

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": [
    {
      "id_universo": 1,
      "nombre": "Marvel",
      "imagen": "https://example.com/marvel.jpg",
      "descripcion": "El universo Marvel con superhéroes",
      "genero": "Superhéroes",
      "fecha_creacion": "2024-01-15T10:30:00Z"
    },
    {
      "id_universo": 2,
      "nombre": "DC Comics",
      "imagen": "https://example.com/dc.jpg",
      "descripcion": "El universo DC con Batman y Superman",
      "genero": "Superhéroes",
      "fecha_creacion": "2024-01-15T10:35:00Z"
    }
  ],
  "count": 2
}
```

---

### Obtener un universo por ID

Metodo: GET
URL: http://localhost:3000/api/universos/1

Reemplaza "1" con el ID que quieras consultar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_universo": 1,
    "nombre": "Marvel",
    "imagen": "https://example.com/marvel.jpg",
    "descripcion": "El universo Marvel con superhéroes",
    "genero": "Superhéroes",
    "fecha_creacion": "2024-01-15T10:30:00Z"
  }
}
```

Si el universo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Universo no encontrado"
}
```

---

### Crear un nuevo universo

Metodo: POST
URL: http://localhost:3000/api/universos

Headers requeridos:
Content-Type: application/json

Body (JSON):
```
{
  "nombre": "Marvel",
  "imagen": "https://example.com/marvel.jpg",
  "descripcion": "El universo Marvel con superhéroes icónicos",
  "genero": "Superhéroes"
}
```

Campos obligatorios:
- nombre (string): Nombre del universo (máximo 150 caracteres)

Campos opcionales:
- imagen (string): URL de la imagen
- descripcion (string): Descripción del universo
- genero (string): Género del universo (máximo 100 caracteres)

Respuesta esperada (201 Created):
```
{
  "success": true,
  "data": {
    "id_universo": 1,
    "nombre": "Marvel",
    "imagen": "https://example.com/marvel.jpg",
    "descripcion": "El universo Marvel con superhéroes icónicos",
    "genero": "Superhéroes",
    "fecha_creacion": "2024-01-15T10:30:00Z"
  },
  "message": "Universo creado exitosamente"
}
```

---

### Actualizar un universo

Metodo: PUT
URL: http://localhost:3000/api/universos/1

Reemplaza "1" con el ID del universo que quieras actualizar.

Headers requeridos:
Content-Type: application/json

Body (JSON) - Solo incluye los campos que quieras actualizar:
```
{
  "nombre": "Marvel Actualizado",
  "descripcion": "Nueva descripción del universo Marvel",
  "genero": "Acción y Superhéroes"
}
```

O actualizar solo la imagen:
```
{
  "imagen": "https://example.com/marvel-new.jpg"
}
```

Campos que se pueden actualizar:
- nombre
- imagen
- descripcion
- genero

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_universo": 1,
    "nombre": "Marvel Actualizado",
    "imagen": "https://example.com/marvel.jpg",
    "descripcion": "Nueva descripción del universo Marvel",
    "genero": "Acción y Superhéroes",
    "fecha_creacion": "2024-01-15T10:30:00Z"
  },
  "message": "Universo actualizado exitosamente"
}
```

Si el universo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Universo no encontrado"
}
```

---

### Eliminar un universo

Metodo: DELETE
URL: http://localhost:3000/api/universos/1

Reemplaza "1" con el ID del universo que quieras eliminar.

Advertencia: Al eliminar un universo, también se eliminan todos sus tipos de personaje y personajes asociados (CASCADE).

Respuesta esperada (200 OK):
```
{
  "success": true,
  "message": "Universo eliminado exitosamente"
}
```

Si el universo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Universo no encontrado"
}
```

---

## TIPOS DE PERSONAJE

Los tipos de personaje categorizan a los personajes dentro de un universo (Héroe, Villano, Antihéroe, etc).

### Obtener todos los tipos de personaje

Metodo: GET
URL: http://localhost:3000/api/tipos

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": [
    {
      "id_tipo": 1,
      "id_universo": 1,
      "nombre": "Héroe",
      "descripcion": "Personaje protagonista del universo",
      "nombre_universo": "Marvel"
    },
    {
      "id_tipo": 2,
      "id_universo": 1,
      "nombre": "Villano",
      "descripcion": "Antagonista del universo",
      "nombre_universo": "Marvel"
    },
    {
      "id_tipo": 3,
      "id_universo": 2,
      "nombre": "Antihéroe",
      "descripcion": "Héroe que actúa de forma ambigua",
      "nombre_universo": "DC Comics"
    }
  ],
  "count": 3
}
```

---

### Obtener tipos de un universo específico

Metodo: GET
URL: http://localhost:3000/api/tipos/universo/1

Reemplaza "1" con el ID del universo.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": [
    {
      "id_tipo": 1,
      "id_universo": 1,
      "nombre": "Héroe",
      "descripcion": "Personaje protagonista del universo"
    },
    {
      "id_tipo": 2,
      "id_universo": 1,
      "nombre": "Villano",
      "descripcion": "Antagonista del universo"
    }
  ],
  "count": 2
}
```

---

### Obtener un tipo por ID

Metodo: GET
URL: http://localhost:3000/api/tipos/1

Reemplaza "1" con el ID que quieras consultar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_tipo": 1,
    "id_universo": 1,
    "nombre": "Héroe",
    "descripcion": "Personaje protagonista del universo"
  }
}
```

Si el tipo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Tipo de personaje no encontrado"
}
```

---

### Crear un tipo de personaje

Metodo: POST
URL: http://localhost:3000/api/tipos

Headers requeridos:
Content-Type: application/json

Body (JSON):
```
{
  "id_universo": 1,
  "nombre": "Héroe",
  "descripcion": "Personaje protagonista del universo"
}
```

Campos obligatorios:
- id_universo (integer): ID del universo al que pertenece
- nombre (string): Nombre del tipo (máximo 100 caracteres)

Campos opcionales:
- descripcion (string): Descripción del tipo

Respuesta esperada (201 Created):
```
{
  "success": true,
  "data": {
    "id_tipo": 1,
    "id_universo": 1,
    "nombre": "Héroe",
    "descripcion": "Personaje protagonista del universo"
  },
  "message": "Tipo de personaje creado exitosamente"
}
```

Posibles errores:

Si el universo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Universo no encontrado"
}
```

Si faltan campos obligatorios (400 Bad Request):
```
{
  "success": false,
  "error": "id_universo y nombre son requeridos"
}
```

---

### Actualizar un tipo de personaje

Metodo: PUT
URL: http://localhost:3000/api/tipos/1

Reemplaza "1" con el ID del tipo que quieras actualizar.

Headers requeridos:
Content-Type: application/json

Body (JSON):
```
{
  "nombre": "Héroe Principal",
  "descripcion": "Personaje protagonista principal del universo"
}
```

Campos que se pueden actualizar:
- nombre
- descripcion

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_tipo": 1,
    "id_universo": 1,
    "nombre": "Héroe Principal",
    "descripcion": "Personaje protagonista principal del universo"
  },
  "message": "Tipo de personaje actualizado exitosamente"
}
```

Si el tipo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Tipo de personaje no encontrado"
}
```

---

### Eliminar un tipo de personaje

Metodo: DELETE
URL: http://localhost:3000/api/tipos/1

Reemplaza "1" con el ID del tipo que quieras eliminar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "message": "Tipo de personaje eliminado exitosamente"
}
```

Si el tipo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Tipo de personaje no encontrado"
}
```

---

## ESTADOS

Los estados indican la condición de un personaje (Activo, Inactivo, Eliminado, En desarrollo).

Por defecto se crean 4 estados:
1. Activo
2. Inactivo
3. Eliminado
4. En desarrollo

### Obtener todos los estados

Metodo: GET
URL: http://localhost:3000/api/estados

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": [
    {
      "id_estado": 1,
      "nombre": "Activo"
    },
    {
      "id_estado": 2,
      "nombre": "Inactivo"
    },
    {
      "id_estado": 3,
      "nombre": "Eliminado"
    },
    {
      "id_estado": 4,
      "nombre": "En desarrollo"
    }
  ],
  "count": 4
}
```

---

### Obtener un estado por ID

Metodo: GET
URL: http://localhost:3000/api/estados/1

Reemplaza "1" con el ID que quieras consultar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_estado": 1,
    "nombre": "Activo"
  }
}
```

Si el estado no existe (404 Not Found):
```
{
  "success": false,
  "error": "Estado no encontrado"
}
```

---

### Crear un estado

Metodo: POST
URL: http://localhost:3000/api/estados

Headers requeridos:
Content-Type: application/json

Body (JSON):
```
{
  "nombre": "Pausado"
}
```

Campos obligatorios:
- nombre (string): Nombre del estado (máximo 100 caracteres, debe ser único)

Respuesta esperada (201 Created):
```
{
  "success": true,
  "data": {
    "id_estado": 5,
    "nombre": "Pausado"
  },
  "message": "Estado creado exitosamente"
}
```

Posibles errores:

Si el estado ya existe (400 Bad Request):
```
{
  "success": false,
  "error": "El estado ya existe"
}
```

Si falta el nombre (400 Bad Request):
```
{
  "success": false,
  "error": "El nombre del estado es requerido"
}
```

---

### Actualizar un estado

Metodo: PUT
URL: http://localhost:3000/api/estados/1

Reemplaza "1" con el ID del estado que quieras actualizar.

Headers requeridos:
Content-Type: application/json

Body (JSON):
```
{
  "nombre": "Archivado"
}
```

Campos que se pueden actualizar:
- nombre

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_estado": 1,
    "nombre": "Archivado"
  },
  "message": "Estado actualizado exitosamente"
}
```

Si el estado no existe (404 Not Found):
```
{
  "success": false,
  "error": "Estado no encontrado"
}
```

Si el nuevo nombre ya existe (400 Bad Request):
```
{
  "success": false,
  "error": "El estado ya existe"
}
```

---

### Eliminar un estado

Metodo: DELETE
URL: http://localhost:3000/api/estados/1

Reemplaza "1" con el ID del estado que quieras eliminar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "message": "Estado eliminado exitosamente"
}
```

Si el estado no existe (404 Not Found):
```
{
  "success": false,
  "error": "Estado no encontrado"
}
```

---

## PERSONAJES

Los personajes son los individuos dentro de un universo con atributos como nivel, edad y poder.

### Obtener todos los personajes

Metodo: GET
URL: http://localhost:3000/api/personajes

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": [
    {
      "id_personaje": 1,
      "id_universo": 1,
      "id_tipo": 1,
      "id_estado": 1,
      "nombre": "Spider-Man",
      "imagen": "https://example.com/spiderman.jpg",
      "descripcion": "Peter Parker, el Hombre Araña",
      "nivel": 45,
      "edad": 25,
      "poder": 80,
      "nombre_universo": "Marvel",
      "nombre_tipo": "Héroe",
      "nombre_estado": "Activo",
      "fecha_creacion": "2024-01-15T10:30:00Z"
    },
    {
      "id_personaje": 2,
      "id_universo": 1,
      "id_tipo": 1,
      "id_estado": 1,
      "nombre": "Iron Man",
      "imagen": "https://example.com/ironman.jpg",
      "descripcion": "Tony Stark, el hombre de hierro",
      "nivel": 50,
      "edad": 40,
      "poder": 95,
      "nombre_universo": "Marvel",
      "nombre_tipo": "Héroe",
      "nombre_estado": "Activo",
      "fecha_creacion": "2024-01-15T10:35:00Z"
    }
  ],
  "count": 2
}
```

---

### Obtener personajes de un universo específico

Metodo: GET
URL: http://localhost:3000/api/personajes/universo/1

Reemplaza "1" con el ID del universo.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": [
    {
      "id_personaje": 1,
      "id_universo": 1,
      "id_tipo": 1,
      "id_estado": 1,
      "nombre": "Spider-Man",
      "imagen": "https://example.com/spiderman.jpg",
      "descripcion": "Peter Parker, el Hombre Araña",
      "nivel": 45,
      "edad": 25,
      "poder": 80,
      "nombre_universo": "Marvel",
      "nombre_tipo": "Héroe",
      "nombre_estado": "Activo",
      "fecha_creacion": "2024-01-15T10:30:00Z"
    },
    {
      "id_personaje": 2,
      "id_universo": 1,
      "id_tipo": 1,
      "id_estado": 1,
      "nombre": "Iron Man",
      "imagen": "https://example.com/ironman.jpg",
      "descripcion": "Tony Stark, el hombre de hierro",
      "nivel": 50,
      "edad": 40,
      "poder": 95,
      "nombre_universo": "Marvel",
      "nombre_tipo": "Héroe",
      "nombre_estado": "Activo",
      "fecha_creacion": "2024-01-15T10:35:00Z"
    }
  ],
  "count": 2
}
```

---

### Obtener un personaje por ID

Metodo: GET
URL: http://localhost:3000/api/personajes/1

Reemplaza "1" con el ID que quieras consultar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_personaje": 1,
    "id_universo": 1,
    "id_tipo": 1,
    "id_estado": 1,
    "nombre": "Spider-Man",
    "imagen": "https://example.com/spiderman.jpg",
    "descripcion": "Peter Parker, el Hombre Araña",
    "nivel": 45,
    "edad": 25,
    "poder": 80,
    "nombre_universo": "Marvel",
    "nombre_tipo": "Héroe",
    "nombre_estado": "Activo",
    "fecha_creacion": "2024-01-15T10:30:00Z"
  }
}
```

Si el personaje no existe (404 Not Found):
```
{
  "success": false,
  "error": "Personaje no encontrado"
}
```

---

### Crear un personaje

Metodo: POST
URL: http://localhost:3000/api/personajes

Headers requeridos:
Content-Type: application/json

Body (JSON):
```
{
  "id_universo": 1,
  "id_tipo": 1,
  "id_estado": 1,
  "nombre": "Spider-Man",
  "imagen": "https://example.com/spiderman.jpg",
  "descripcion": "Peter Parker, el Hombre Araña",
  "nivel": 45,
  "edad": 25,
  "poder": 80
}
```

O con campos mínimos:
```
{
  "id_universo": 1,
  "id_tipo": 1,
  "id_estado": 1,
  "nombre": "Spider-Man"
}
```

Campos obligatorios:
- id_universo (integer): ID del universo
- id_tipo (integer): ID del tipo de personaje
- id_estado (integer): ID del estado
- nombre (string): Nombre del personaje (máximo 150 caracteres)

Campos opcionales:
- imagen (string): URL de la imagen
- descripcion (string): Descripción del personaje
- nivel (integer): Nivel del personaje (0-100)
- edad (integer): Edad del personaje
- poder (integer): Poder del personaje (0-100)

Respuesta esperada (201 Created):
```
{
  "success": true,
  "data": {
    "id_personaje": 1,
    "id_universo": 1,
    "id_tipo": 1,
    "id_estado": 1,
    "nombre": "Spider-Man",
    "imagen": "https://example.com/spiderman.jpg",
    "descripcion": "Peter Parker, el Hombre Araña",
    "nivel": 45,
    "edad": 25,
    "poder": 80,
    "fecha_creacion": "2024-01-15T10:30:00Z"
  },
  "message": "Personaje creado exitosamente"
}
```

Posibles errores:

Si faltan campos obligatorios (400 Bad Request):
```
{
  "success": false,
  "error": "id_universo, id_tipo, id_estado y nombre son requeridos"
}
```

Si el universo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Universo no encontrado"
}
```

Si el tipo no existe (404 Not Found):
```
{
  "success": false,
  "error": "Tipo de personaje no encontrado"
}
```

Si el estado no existe (404 Not Found):
```
{
  "success": false,
  "error": "Estado no encontrado"
}
```

---

### Actualizar un personaje

Metodo: PUT
URL: http://localhost:3000/api/personajes/1

Reemplaza "1" con el ID del personaje que quieras actualizar.

Headers requeridos:
Content-Type: application/json

Body (JSON) - Solo incluye los campos que quieras actualizar:
```
{
  "nombre": "Peter Parker",
  "nivel": 50,
  "poder": 90
}
```

O actualizar el estado:
```
{
  "id_estado": 2
}
```

O actualizar solo la descripción:
```
{
  "descripcion": "Héroe con poderes de araña, joven y brillante"
}
```

Campos que se pueden actualizar:
- nombre
- imagen
- descripcion
- nivel
- edad
- poder
- id_estado

Respuesta esperada (200 OK):
```
{
  "success": true,
  "data": {
    "id_personaje": 1,
    "id_universo": 1,
    "id_tipo": 1,
    "id_estado": 1,
    "nombre": "Peter Parker",
    "imagen": "https://example.com/spiderman.jpg",
    "descripcion": "Peter Parker, el Hombre Araña",
    "nivel": 50,
    "edad": 25,
    "poder": 90,
    "fecha_creacion": "2024-01-15T10:30:00Z"
  },
  "message": "Personaje actualizado exitosamente"
}
```

Si el personaje no existe (404 Not Found):
```
{
  "success": false,
  "error": "Personaje no encontrado"
}
```

Si el estado no existe (404 Not Found):
```
{
  "success": false,
  "error": "Estado no encontrado"
}
```

---

### Eliminar un personaje

Metodo: DELETE
URL: http://localhost:3000/api/personajes/1

Reemplaza "1" con el ID del personaje que quieras eliminar.

Respuesta esperada (200 OK):
```
{
  "success": true,
  "message": "Personaje eliminado exitosamente"
}
```

Si el personaje no existe (404 Not Found):
```
{
  "success": false,
  "error": "Personaje no encontrado"
}
```

---

## CÓDIGOS DE RESPUESTA HTTP

200 OK
La solicitud fue exitosa y el servidor devolvió los datos solicitados.

201 Created
La solicitud fue exitosa y se creó un nuevo recurso.

400 Bad Request
La solicitud contiene datos inválidos o falta información requerida.

404 Not Found
El recurso solicitado no existe en la base de datos.

500 Internal Server Error
Hubo un error en el servidor. Intenta nuevamente más tarde.

---

## EJEMPLO DE FLUJO COMPLETO

Paso 1: Crear un universo
POST http://localhost:3000/api/universos
{
  "nombre": "Marvel",
  "genero": "Superhéroes",
  "descripcion": "El universo Marvel"
}
Resultado: id_universo = 1

Paso 2: Crear un tipo de personaje
POST http://localhost:3000/api/tipos
{
  "id_universo": 1,
  "nombre": "Héroe",
  "descripcion": "Personaje héroe"
}
Resultado: id_tipo = 1

Paso 3: Obtener los estados (ya existen por defecto)
GET http://localhost:3000/api/estados
Resultado: id_estado = 1 (Activo)

Paso 4: Crear un personaje
POST http://localhost:3000/api/personajes
{
  "id_universo": 1,
  "id_tipo": 1,
  "id_estado": 1,
  "nombre": "Spider-Man",
  "nivel": 45,
  "edad": 25,
  "poder": 80
}
Resultado: Personaje creado con id_personaje = 1

Paso 5: Obtener todos los personajes
GET http://localhost:3000/api/personajes
Resultado: Ves el Spider-Man creado

Paso 6: Actualizar el personaje
PUT http://localhost:3000/api/personajes/1
{
  "poder": 90,
  "nivel": 50
}
Resultado: Personaje actualizado

Paso 7: Eliminar el personaje
DELETE http://localhost:3000/api/personajes/1
Resultado: Personaje eliminado

---

## NOTAS IMPORTANTES

Las IDs son generadas automáticamente por la base de datos.

Todos los timestamps (fecha_creacion) se generan automáticamente en el servidor.

Cuando eliminas un universo, todos sus tipos y personajes se eliminan automáticamente.

Los estados se crean automáticamente al inicializar la BD: Activo, Inactivo, Eliminado, En desarrollo.

Todos los campos de texto tienen límites de caracteres según se especifica en cada tabla.

Los valores numéricos (nivel, edad, poder) pueden ser NULL si no se especifican.

---

## USAR CON HERRAMIENTAS

Postman: Importa el archivo postman-collection.json desde la carpeta tools/

cURL: Puedes usar los ejemplos anteriores con curl en la terminal

Thunder Client: Extension de VS Code compatible con las mismas colecciones

Insomnia: Otra herramienta similar a Postman

---

Ultima actualizacion: Enero 2024
Versión: 1.0
