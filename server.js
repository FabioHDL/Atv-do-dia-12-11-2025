
const express = require('express');
const app = express();
const mysql = require('mysql2');
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

const db = mysql.createConnection({
 host:'localhost',
 user:'root',
 password:'33225904',
 database:'clinica'
});

db.connect();

app.post('/login',(req,res)=>{
 const {email,senha}=req.body;
 db.query("SELECT * FROM usuarios WHERE email=? AND senha=?",[email,senha],(e,r)=>{
  if(e) return res.json({erro:e});
  if(r.length>0) return res.redirect('/paciente.html');
  res.send("Login inválido");
 });
});

app.post('/register',(req,res)=>{
 const {nome,rg,email,senha}=req.body;
 db.query("INSERT INTO usuarios(nome,rg,email,senha) VALUES (?,?,?,?)",
 [nome,rg,email,senha], ()=>res.redirect('/login.html'));
});

app.get('/procedimentos',(req,res)=>{
 db.query("SELECT * FROM procedimentos",(e,r)=>res.json(r));
});
app.get('/planos',(req,res)=>{
 db.query("SELECT * FROM planos_de_saude",(e,r)=>res.json(r));
});
app.post('/paciente',(req,res)=>{
 const {nome,procedimento,plano}=req.body;
 db.query("INSERT INTO paciente(nome,procedimento_id,plano_id) VALUES (?,?,?)",
 [nome,procedimento,plano], ()=>res.redirect('/listar.html'));
});
app.get('/pacientes',(req,res)=>{
 db.query(`SELECT p.id,p.nome,pr.nome AS procedimento,pl.nome AS plano
 FROM paciente p
 JOIN procedimentos pr ON pr.id=p.procedimento_id
 JOIN planos_de_saude pl ON pl.id=p.plano_id ORDER BY p.id DESC`,
 (e,r)=>res.json(r));
});

app.listen(3000,()=>console.log('Rodando porta 3000'));
