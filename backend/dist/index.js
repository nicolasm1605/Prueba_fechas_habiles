import express from 'express';
const app = express();
app.use(express.json()); //midleware que transforma req.body a json
const PORT = 8008;
app.get('/ping', (req, res) => {
    console.log('ping al servidor');
    res.send('recibido');
});
app.listen(PORT, () => {
    console.log('Servidor corriendo en ${PORT');
});
//# sourceMappingURL=index.js.map