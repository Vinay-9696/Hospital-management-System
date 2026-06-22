console.log("this is my hospital.js file");


const express=require("express");
const fs=require("fs");
const path=require("path");

const app=express();
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"hospital.html"));
});

app.post("/register",(req,res)=>{
     console.log(req.body);
    const patientData=`name:${req.body.patientName}, Age: ${req.body.age},date:${req.body.date}\n`;
    console.log(req.body);

    console.log(patientData);

    fs.appendFileSync("patient_registry.txt",patientData);

    res.send(`<h3>${req.body.patientName} has been saved. Go back to the main page</h3>`);
});
app.get("/patients", (req, res) => {

    if (fs.existsSync("patient_registry.txt")) {

        const patients = fs.readFileSync("patient_registry.txt", "utf8");

        let html = fs.readFileSync(
            path.join(__dirname, "patient.html"),
            "utf8"
        );

        html = html.replace("<!-- PATIENT_DATA -->", patients);

        res.send(html);

    } else {

        res.send(`
        <html>
        <head>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <h1>No patient registered yet.</h1>
            <a href="/">Back</a>
        </body>
        </html>
        `);
    }
});
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});