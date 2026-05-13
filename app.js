const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

// Listas en memoria
let vehiculos = [];
let ingresos = [];
let salidas = [];

// ✅ Registro de vehículo
app.post("/api/vehiculos/register", (req, res) => {
  const { placa, tipo, modelo, propietario } = req.body;

  if (!placa || !tipo || !modelo || !propietario) {
    return res.status(400).json({ message: "Todos los campos son obligatorios" });
  }

  const existe = vehiculos.find(v => v.placa === placa);
  if (existe) {
    return res.status(400).json({ message: "El vehículo ya está registrado" });
  }

  vehiculos.push({ placa, tipo, modelo, propietario });
  res.json({ message: `Vehículo ${placa} registrado correctamente` });
});

// ✅ Registro de ingreso
app.post("/api/ingresos", (req, res) => {
  const { placa, horaIngreso } = req.body;

  const vehiculo = vehiculos.find(v => v.placa === placa);
  if (!vehiculo) {
    return res.status(404).json({ message: "Vehículo no encontrado" });
  }

  ingresos.push({ placa, horaIngreso });
  res.json({ message: `Ingreso registrado para vehículo ${placa}` });
});

// ✅ Registro de salida
app.post("/api/salidas", (req, res) => {
  const { placa, horaSalida } = req.body;

  const ingreso = ingresos.find(i => i.placa === placa);
  if (!ingreso) {
    return res.status(404).json({ message: "No se encontró ingreso para este vehículo" });
  }

  salidas.push({ placa, horaSalida });
  res.json({ message: `Salida registrada para vehículo ${placa}` });
});

// ✅ Consultar vehículos
app.get("/api/vehiculos", (req, res) => {
  res.json(vehiculos);
});

//  Eliminar vehículo
app.delete("/api/vehiculos/:placa", (req, res) => {
  const { placa } = req.params;

  const index = vehiculos.findIndex(v => v.placa === placa);
  if (index === -1) {
    return res.status(404).json({ message: "Vehículo no encontrado" });
  }

  vehiculos.splice(index, 1);
  res.json({ message: `Vehículo ${placa} eliminado correctamente` });
});


// Servidor
app.listen(4000, () => {
  console.log("Servidor corriendo en http://localhost:4000");
});
