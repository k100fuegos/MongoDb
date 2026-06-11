// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("gestion_academica");

// 1. identificar una colección: materias

// 2. Identificar campos obligatorios: codigo, nombre, uv, ciclo, area, activo

// 3. Definir rangos, enum, longitud o pattern segun corresponda

// codigo: obligatorio, string, pattern: "^[A-Z]{3}\\d{3}$", ejemplo: "MDB101"
// nombre: obligatorio, string, minLength: 5, ejemplo: "Bases de Datos No Relacionales"
// uv: obligatorio, int-double, rango: 1 a 6, ejemplo: 4
// area: obligatorio, string, enum: ["Base de Datos", "Programacion", "Analisis y Diseno"], ejemplo: "Programacion"
// activo: obligatorio, boolean, ejemplo: true

use("gestion_academica");

db.runCommand({
   collMod: "materias",
   validator: {
      $jsonSchema: {
         bsonType: "object",
         required: ["codigo", "nombre", "uv", "ciclo", "area", "activo"],
         properties: {
            codigo: {
               bsonType: "string",
               pattern: "^[A-Z]{3}\\d{3}$",
               description: "Debe ser un string de 6 caracteres con formato de código (ej. MDB101)"
            },
            nombre: {
               bsonType: "string",
               minLength: 5,
               description: "El nombre es obligatorio y debe tener al menos 5 caracteres"
            },
            uv: {
               bsonType: ["double", "int"],
               minimum: 1,
               maximum: 6,
               description: "Las Unidades Valorativas (UV) deben estar entre 1 y 6"
            },
            ciclo: {
               bsonType: "int",
               description: "Debe ser un número entero para el ciclo lectivo"
            },
            area: {
               bsonType: "string",
               enum: ["Base de Datos", "Programacion", "Analisis y Diseno"], 
               description: "El área debe pertenecer a las categorías permitidas"
            },
            prerequisitos: {
               bsonType: "array",
               description: "Arreglo opcional que almacena códigos de materias correlativas"
            },
            activo: {
               bsonType: "bool",
               description: "Debe ser un valor booleano (true/false)"
            }
         }
      }
   },
   validationLevel: "strict",
   validationAction: "error"
});


// 4. ingresar un documento valido
use("gestion_academica");

db.materias.insertOne({
  "codigo": "DIS401",
  "nombre": "Diseño de Interfaces de Usuario",
  "uv": 4,
  "ciclo": 4,
  "area": "Programacion",
  "prerequisitos": [],
  "activo": true
});


// 5: ingresar un documento no valido
use("gestion_academica");

db.materias.insertOne({
  "codigo": "DIS401",
  "nombre": "UX", // Va a fallar: Tiene menos de 5 caracteres
  "uv": 7,        // Va a fallar: Supera el máximo de 6 UVs
  "ciclo": 4,
  "area": "Diseño Grafico", // Va a fallar: No está en el enum de áreas permitidas
  "prerequisitos": [],
  "activo": true
});

/* {
  failingDocumentId: {
    buffer: Uint8Array(12) [
      106,
      42,
      221,
      184,
      44,
      48,
      3,
      241,
      112,
      43,
      192,
      66
    ]
  },
  details: {
    operatorName: '$jsonSchema',
    schemaRulesNotSatisfied: [
      {
        operatorName: 'properties',
        propertiesNotSatisfied: [
          {
            propertyName: 'nombre',
            description: 'El nombre es obligatorio y debe tener al menos 5 caracteres',
            details: [
              {
                operatorName: 'minLength',
                specifiedAs: {
                  minLength: 5
                },
                reason: 'specified string length was not satisfied',
                consideredValue: 'UX'
              }
            ]
          },
          {
            propertyName: 'uv',
            description: 'Las Unidades Valorativas (UV) deben estar entre 1 y 6',
            details: [
              {
                operatorName: 'maximum',
                specifiedAs: {
                  maximum: 6
                },
                reason: 'comparison failed',
                consideredValue: 7
              }
            ]
          },
          {
            propertyName: 'area',
            description: 'El área debe pertenecer a las categorías permitidas',
            details: [
              {
                operatorName: 'enum',
                specifiedAs: {
                  enum: [
                    'Base de Datos',
                    'Programacion',
                    'Analisis y Diseno'
                  ]
                },
                reason: 'value was not found in enum',
                consideredValue: 'Diseño Grafico'
              }
            ]
          }
        ]
      }
    ]
  }
} */