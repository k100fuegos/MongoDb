// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("gestion_academica");

// 1. crear un usuario llamado coordinador con permisos sobre la base de datos gestion_academica

use("gestion_academica");

db.createUser({
  user: "coordinador",
  pwd: "Coordinador123*",
  roles: [
    { role: "dbAdmin", db: "gestion_academica" }
  ]
});


// 2. Crear un usuario llamado auditor con permisos unicamente de lectura.

use("gestion_academica");

db.createUser({
  user: "auditor",
  pwd: "Auditor123*",
  roles: [
    { role: "read", db: "gestion_academica" }
  ]
});


// 3. Intentar insertar información utilizando un usuario con permisos read

// Ingresamos con el usuario de auditor

// Intentamos ejecutar este codigo

use("gestion_academica");

db.calificaciones.insertOne({
  "codigo_evaluacion": "EV-MDB101-005",
  "carnet_estudiante": "2026-DS-001",
  "nota": 10,
  "fecha_registro": new Date()
});

//  not authorized on gestion_academica to execute command 
// { 
//      insert: "calificaciones", 
//      documents: [ {   
//                  codigo_evaluacion: "EV-MDB101-005", 
//                  carnet_estudiante: "2026-DS-001", 
//                  nota: 10, 
//                  fecha_registro: new Date(1781195355976), 
//                  _id: ObjectId('6a2ae25b85eadb24fda5075a') } ], 
//      ordered: true, 
//      lsid: { id: UUID("8db96c94-cf03-480a-85e2-f800eb0bdd2c") }, 
//      $db: "gestion_academica" 
// }


// 4. Creación de copia de seguridad

// Copia de gestion_academica
//mongodump --uri="mongodb://admin:Admin123*@localhost:27017/gestion_academica?authSource=admin" --out="C:\backup_mongodb"

// Copia de biblioteca_estrella_de_la_manana
//mongodump --uri="mongodb://admin:Admin123*@localhost:27017/biblioteca_estrella_de_la_manana?authSource=admin" --out="C:\backup_mongodb"

// 5. Comando ppara ver todos los usuarios creados en MongoDb

// Desde administrador en mongosh


use("admin");
db.system.users.find();


// 6. Investigar como crear roles personalizados yt asignarlos

use("gestion_academica");

// Crear el rol personalizado (ejemplo: solo permite ver índices y colecciones sin ver los datos)
db.createRole({
  role: "auditorIndices",
  privileges: [
    { 
        resource: { db: "gestion_academica", collection: "" }, 
        actions: [ "listCollections", "listIndexes" ] 
    }
  ],
  roles: []
});

// Asignar el rol personalizado a un nuevo usuario
db.createUser({
  user: "soporte_tecnico",
  pwd: "Soporte123*",
  roles: [ { 
        role: "auditorIndices", 
        db: "gestion_academica" 
    } ]
});


// 7. Investigar como actualizar las credenciales y privilegios de un usuario

// Para cambiar la contraseña

use("gestion_academica");
db.changeUserPassword("coordinador", "NuevaContrasena456*");


// Para cambiar o añadir roles

use("gestion_academica");
db.updateUser("coordinador", {
  roles: [
    { role: "dbAdmin", db: "gestion_academica" },
    { role: "read", db: "gestion_academica" } // Ahora también puede leer datos
  ]
});