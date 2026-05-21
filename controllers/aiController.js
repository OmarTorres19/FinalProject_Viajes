// controllers/aiController.js
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.ask = async (req, res) => {
  const { question, zone } = req.body;
  const model = genAI.getGenerativeModel(
    { model: 'gemini-1.5-flash' }
  );
  const prompt = `Eres un guía turístico experto en
    CDMX. Zona: ${zone}. Pregunta: ${question}`;
  const result = await model.generateContent(prompt);
  res.json({ answer: result.response.text() });
};