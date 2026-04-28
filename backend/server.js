import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cors from "cors"
import OpenAI from "openai"

const app = express()

app.use(cors())
app.use(express.json())

const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY
})

app.post("/chat", async (req,res)=>{

const question = req.body.message

const completion = await openai.chat.completions.create({

model:"gpt-4o-mini",

messages:[
{
role:"system",
content:"Eres un asistente financiero del Instituto Japón del Ecuador. Respondes preguntas sobre pagos, matrícula, horarios, ubicación y correos del departamento financiero."
},
{
role:"user",
content:question
}
]

})

res.json({
reply:completion.choices[0].message.content
})

})

app.listen(3000,()=>{
console.log("Servidor iniciado")
})