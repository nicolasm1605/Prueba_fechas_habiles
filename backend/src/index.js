"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json()); //midleware que transforma req.body a json
const PORT = 8008;
app.get('/ping', (req, res) => {
    console.log('ping al servidor');
    res.send('recibido');
});
app.listen(PORT, () => {
    console.log('Servidor corriendo en ${PORT');
});
//# sourceMappingURL=index.js.map