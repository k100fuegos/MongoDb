// 1. creación de usuario Administrador

use("admin")

db.createUser({
    user: "admin",
    pwd: "Admin123*",
    roles: [
        {
            role: "root",
            db: "admin"
        }
    ]
})

// 2. Habilitar la autenticación

security: 
    authorization: "enabled"
    
// 3. creacion de usuario para gestion academica

use("gestion_academica")

db.createUser({

    user: "docente",
    pwd: "Docente123*",
    roles: [
        {
            role: "readWrite",
            db: "gestion_academica"
        }
    ]
})


use("gestion_academica")

db.createUser({

    user: "consulta",
    pwd: "Consulta123*",
    roles: [
        {
            role: "read",
            db: "gestion_academica"
        }
    ]
})