// Banco de dados das contas (SQLite, que já vem no Node 22.13 ou mais novo). Em Node antigo, tudo continua em arquivos.
// Os arquivos da pasta dados/contas seguem sendo escritos como segunda cópia.
'use strict';
const path=require('path');
module.exports=DADOS=>{let db=null;try{const e0=process.emitWarning;process.emitWarning=()=>{};const{DatabaseSync}=require('node:sqlite');db=new DatabaseSync(path.join(DADOS,'vale.db'));process.emitWarning=e0;db.exec('PRAGMA journal_mode=WAL;PRAGMA synchronous=NORMAL;CREATE TABLE IF NOT EXISTS contas(id TEXT PRIMARY KEY,j TEXT NOT NULL,h INTEGER NOT NULL)')}catch(e){db=null}
 if(!db)return{ok:false,le:()=>[],poe:()=>false,fecha(){}};
 const ins=db.prepare('INSERT INTO contas(id,j,h) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET j=excluded.j,h=excluded.h');
 return{ok:true,le:()=>db.prepare('SELECT id,j,h FROM contas').all(),
  poe(l){db.exec('BEGIN');try{for(const[id,j]of l)ins.run(id,j,Date.now());db.exec('COMMIT');return true}catch(e){try{db.exec('ROLLBACK')}catch(_){}throw e}},
  fecha(){try{db.exec('PRAGMA wal_checkpoint(TRUNCATE)');db.close()}catch(e){}}}};
