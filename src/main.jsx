import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import QRCode from 'qrcode';
import './style.css';

const trips = [
 {id:'demo1',origin:'Pemba',destination:'Nampula',date:'2026-12-20',departure:'04:00',arrival:'11:00',price:1200,seats:40},
 {id:'demo2',origin:'Nampula',destination:'Pemba',date:'2026-12-20',departure:'05:00',arrival:'12:00',price:1200,seats:40}
];
function App(){
 const [origin,setOrigin]=useState('Pemba'),[destination,setDestination]=useState('Nampula'),[date,setDate]=useState('2026-12-20');
 const [trip,setTrip]=useState(null),[seat,setSeat]=useState(''),[name,setName]=useState(''),[phone,setPhone]=useState('');
 const [ticket,setTicket]=useState(null),[qr,setQr]=useState(''),[notice,setNotice]=useState('');
 const found=useMemo(()=>trips.filter(t=>t.origin===origin&&t.destination===destination&&t.date===date),[origin,destination,date]);
 async function reserve(e){e.preventDefault();if(!trip||!seat||!name.trim()||!phone.trim()){setNotice('Preencha todos os campos e escolha um lugar.');return;}
 const code='NAG-'+Math.random().toString(36).slice(2,7).toUpperCase();
 const t={code,name,phone,origin:trip.origin,destination:trip.destination,date:trip.date,time:trip.departure,seat,price:trip.price,status:'Pendente'};
 setTicket(t);setQr(await QRCode.toDataURL(JSON.stringify(t)));setNotice('Reserva de demonstração criada. O pagamento está pendente.');
 }
 return <div className="app"><header><div className="logo">NAGI <small>INVESTIMENTOS</small></div><span>RESERVAS DE VIAGENS</span></header>
 <main><section className="hero"><p>VIAJE COM CONFIANÇA</p><h1>A sua viagem começa aqui.</h1><p>Consulte viagens e solicite a sua reserva de passagem.</p></section>
 {notice&&<div className="notice">{notice}</div>}
 {!ticket?<><section className="panel"><h2>Pesquisar viagens</h2><div className="fields"><label>Origem<select value={origin} onChange={e=>{setOrigin(e.target.value);setTrip(null)}}><option>Pemba</option><option>Nampula</option></select></label><label>Destino<select value={destination} onChange={e=>{setDestination(e.target.value);setTrip(null)}}><option>Nampula</option><option>Pemba</option></select></label><label>Data<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label></div></section>
 <section className="panel"><h2>Viagens disponíveis</h2>{found.length?found.map(t=><article className="trip" key={t.id}><div><b>{t.origin} → {t.destination}</b><p>{t.date} · Partida {t.departure} · Chegada {t.arrival}</p></div><strong>{t.price.toLocaleString('pt-MZ')} MT</strong><button onClick={()=>{setTrip(t);setSeat('')}}>Selecionar</button></article>):<p>Não existem viagens de demonstração para esta pesquisa.</p>}</section>
 {trip&&<section className="panel"><h2>Dados do passageiro</h2><form onSubmit={reserve}><label>Nome completo<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Telefone<input value={phone} onChange={e=>setPhone(e.target.value)} required placeholder="+258"/></label><h3>Escolha o lugar</h3><div className="seats">{Array.from({length:trip.seats},(_,i)=>String(i+1).padStart(2,'0')).map(s=><button type="button" className={seat===s?'selected':''} onClick={()=>setSeat(s)} key={s}>{s}</button>)}</div><p>Total: <b>{trip.price.toLocaleString('pt-MZ')} MT</b></p><button className="primary">Criar reserva</button></form></section>}</>
 :<section className="panel ticket"><h2>Bilhete / comprovativo de reserva</h2><h3>{ticket.code}</h3><p><b>{ticket.name}</b></p><p>{ticket.origin} → {ticket.destination}</p><p>{ticket.date} · {ticket.time} · Lugar {ticket.seat}</p><p>Telefone: {ticket.phone}</p><p>Valor: {ticket.price.toLocaleString('pt-MZ')} MT</p><p className="pending">Pagamento: {ticket.status}</p>{qr&&<img src={qr} alt="QR Code da reserva"/>}<p className="muted">Documento de demonstração. Não é um bilhete válido para embarque.</p><button onClick={()=>window.print()}>Imprimir</button><button onClick={()=>{setTicket(null);setTrip(null)}}>Nova pesquisa</button></section>}
 </main><footer>NAGI INVESTIMENTOS · Protótipo de reservas · Dados de demonstração</footer></div>
}
createRoot(document.getElementById('root')).render(<App/>);