import express from "express";
import cors from "cors"
import publicRoutes from "./routes/publicRoutes.js"

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health",(req,res)=>{
    res.status(200).json({
        status:"ok",
        message:"Server is running successfully",
    });

});

app.use("/api/public", publicRoutes);

const PORT= process.env.PORT || 5000; 
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}/`)
});
