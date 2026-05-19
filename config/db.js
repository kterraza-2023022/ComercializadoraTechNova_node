import mysql from 'mysql2'

export const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'admin',
    database: 'ComercializadoraTechNova'
})

connection.connect((err) => {
    if(err){
        console.log('Error de conexión', err)
    }else{
        console.log('MySQL conectado')
    }
})