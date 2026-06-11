// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("gestion_academica");

// 1. identificar una colección, calificaciones

// 2. Identificar campos obligatorios: codigo_evaluacion, carnet_estudiante, nota, fecha_registro

// 3. Definir rangos, enum, longitud o pattern segun corresponda
// codigo_evaluacion: obligatorio, string, pattern: "^EV-[A-Z0-9]{3,6}-\\d{3}$", ejemplo: "EV-MDB101-001"
// carnet_estudiante: obligatorio, string, pattern: "^\\d{4}-[A-Z]{2,3}-\\d{3}$", ejemplo: "2026-DS-001"
// nota: obligatorio, double-int, pattern: "^[0-9]+(\.[0-9]{1,2})?$" ejemplo: 8.5
// observacion: opcional, string ejemplo: "Buen desempeño"
// fecha_registro: obligatorio, date ejemplo: 2026-02-20T00:00:00.000+00:00


use("gestion_academica");

db.runCommand({
   collMod: "calificaciones",
   validator: {
      $jsonSchema: {
         bsonType: "object",
         required: ["codigo_evaluacion", "carnet_estudiante", "nota", "fecha_registro"],
         properties: {
            codigo_evaluacion: {
               bsonType: "string",
               pattern: "^EV-[A-Z0-9]{3,6}-\\d{3}$",
               description: "Debe ser un string con formato de código"
            },
            carnet_estudiante: {
               bsonType: "string",
               pattern: "^\\d{4}-[A-Z]{2,3}-\\d{3}$",
               description: "Formato de carnet inválido"
            },
            nota: {
               bsonType: ["double", "int"],
               minimum: 0,
               maximum: 10,
               description: "La nota debe estar entre 0 y 10"
            },
            observacion: { bsonType: "string" },
            fecha_registro: { bsonType: "date" }
         }
      }
   },
   validationLevel: "strict",
   validationAction: "error"
});


// 4. ingresar un documento valido

use("gestion_academica");

db.calificaciones.insertOne({

  "codigo_evaluacion": "EV-MDB101-003",
  "carnet_estudiante": "2026-DS-003",
  "nota": 9.5,
  "observacion": "Excelente participación",
  "fecha_registro": new Date("2026-06-11T00:00:00Z")

})

// 5: ingresar un documento no valido
use("gestion_academica");


db.calificaciones.insertOne({
  
  "codigo_evaluacion": "EV-MDB101-004",
  "carnet_estudiante": "2026-DS-004",
  "nota": 11.5, 
  "observacion": "Nota fuera de rango de prueba",
  "fecha_registro": new Date("2026-06-11T00:00:00Z")

})

/* 
Error:

{
  failingDocumentId: {
    buffer: Uint8Array(12) [
      106,
      42,
      220,
      60,
      44,
      48,
      3,
      241,
      112,
      43,
      192,
      65
    ]
  },
  details: {
    operatorName: '$jsonSchema',
    schemaRulesNotSatisfied: [
      {
        operatorName: 'properties',
        propertiesNotSatisfied: [
          {
            propertyName: 'nota',
            description: 'La nota debe estar entre 0 y 10', Descripcion del error
            details: [
              {
                operatorName: 'maximum',
                specifiedAs: {
                  maximum: 10
                },
                reason: 'comparison failed',
                consideredValue: 11.5
              }
            ]
          }
        ]
      }
    ]
  }
} */