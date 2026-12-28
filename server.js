const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

const DB_PASSWORD = 'admin123';

app.get('/orders', async (req, res) => {
  const db = await mysql.createConnection({ host: 'localhost', user: 'root', password: DB_PASSWORD, database: 'shop' });
  const [orders] = await db.query('SELECT * FROM orders');
  for (const order of orders) {
    const [users] = await db.query('SELECT * FROM users WHERE id = ' + order.user_id);
    order.user = users[0];
  }
  res.json(orders);
});

app.post('/users', async (req, res) => {
  const db = await mysql.createConnection({ host: 'localhost', user: 'root', password: DB_PASSWORD, database: 'shop' });
  await db.query(`INSERT INTO users (name, email) VALUES ('${req.body.name}', '${req.body.email}')`);
  res.status(201).send('ok');
});

app.delete('/users/:id', async (req, res) => {
  const db = await mysql.createConnection({ host: 'localhost', user: 'root', password: DB_PASSWORD, database: 'shop' });
  await db.query('DELETE FROM users WHERE id = ' + req.params.id);
  res.send('deleted');
});

app.put('/users/:id', async (req, res) => {
  const db = await mysql.createConnection({ host: 'localhost', user: 'root', password: DB_PASSWORD, database: 'shop' });
  await db.query(`UPDATE users SET email = '${req.body.email}' WHERE id = ${req.params.id}`);
  res.send('updated');
});

app.patch('/orders/:id', async (req, res) => {
  const db = await mysql.createConnection({ host: 'localhost', user: 'root', password: DB_PASSWORD, database: 'shop' });
  await db.query("UPDATE orders SET status = '" + req.body.status + "' WHERE id = " + req.params.id);
  res.send('ok');
});

app.listen(3000); 
//testing
//test
//third test
//4th test
//5th test
//6th test
//7th test
//8th testing
