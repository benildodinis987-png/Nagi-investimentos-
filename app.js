const $=id=>document.getElementById(id);
const STORAGE_KEY="nagi_demo_bookings_v1";
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
$("travelDate").value=today.toISOString().slice(0,10);$("travelDate").min=today.toISOString().slice(0,10);
let selectedTrip=null,selectedSeat=null;
const routes=[{from:"Pemba",to:"Nampula",depart:"04:00",arrive:"11:00",price:1200,capacity:40,vehicle:"Autocarro"},{from:"Nampula",to:"Pemba",depart:"05:00",arrive:"12:00",price:1200,capacity:40,vehicle:"Autocarro"},{from:"Pemba",to:"Nampula",depart:"06:30",arrive:"13:30",price:1200,capacity:40,vehicle:"Autocarro"}];
function bookings(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function saveBookings(list){localStorage.setItem(STORAGE_KEY,JSON.stringify(list))}
function tripKey(t){return [t.from,t.to,t.date,t.depart].join("|")}
function money(n){return n.toLocaleString("pt-MZ")+" MT"}
function search(){
 selectedTrip=null;selectedSeat=null;$("bookingArea").innerHTML="";$("ticketArea").innerHTML="";
 const from=$("origin").value,to=$("destination").value,date=$("travelDate").value;
 if(from===to){$("tripResults").innerHTML='<div class="empty">A origem e o destino não podem ser iguais. Escolha localidades diferentes.</div>';$("resultCount").textContent="0 opções";return}
 if(!date){$("tripResults").innerHTML='<div class="empty">Seleccione a data da viagem.</div>';return}
 const list=routes.filter(r=>r.from===from&&r.to===to).map((r,i)=>({...r,date,id:from+"-"+to+"-"+date+"-"+i}));
 $("resultCount").textContent=list.length+" horários de demonstração";
 $("tripResults").innerHTML=list.map(t=>{const used=bookings().filter(b=>b.tripKey===tripKey(t)).length;return '<article class="trip-card"><div class="trip-route"><strong>'+t.from+' → '+t.to+'</strong><small>'+t.vehicle+' • '+date.split("-").reverse().join("/")+'</small></div><div class="trip-meta"><b>'+t.depart+' — '+t.arrive+'</b><small>Partida — chegada</small></div><div class="trip-price"><strong>'+money(t.price)+'</strong><small>'+(t.capacity-used)+' lugares disponíveis</small></div><button class="select-trip" data-trip="'+t.id+'">Escolher lugar</button></article>'}).join("");
 window.currentTrips=list;
 document.querySelectorAll("[data-trip]").forEach(btn=>btn.addEventListener("click",()=>openBooking(list.find(t=>t.id===btn.dataset.trip))));
}
function openBooking(t){
 selectedTrip=t;selectedSeat=null;
 const used=bookings().filter(b=>b.tripKey===tripKey(t)).map(b=>b.seat);
 $("bookingArea").innerHTML='<section class="panel" id="bookingPanel"><h3>Dados do passageiro</h3><form id="bookingForm"><div class="form-grid"><label>Nome completo<input id="passengerName" required maxlength="90" placeholder="Nome do passageiro"></label><label>Telefone<input id="passengerPhone" required inputmode="tel" maxlength="20" placeholder="+258 8X XXX XXXX"></label><label class="full">Método de pagamento<select id="payment"><option value="Dinheiro no balcão">Dinheiro no balcão</option><option value="M-Pesa (simulação)">M-Pesa (simulação)</option><option value="e-Mola (simulação)">e-Mola (simulação)</option></select></label></div><h3 style="margin-top:24px">Seleccione o seu lugar</h3><div class="legend"><span><i></i>Disponível</span><span><i class="picked"></i>Seleccionado</span><span><i class="busy"></i>Ocupado nesta simulação</span></div><div class="seat-grid">'+Array.from({length:t.capacity},(_,i)=>{const n=String(i+1).padStart(2,"0"),taken=used.includes(n);return '<button type="button" class="seat '+(taken?"taken":"")+'" data-seat="'+n+'" '+(taken?"disabled":"")+'>'+n+'</button>'}).join("")+'</div><div class="form-actions"><strong>Total: '+money(t.price)+'</strong><button class="primary" type="submit">Confirmar reserva</button></div></form></section>';
 document.querySelectorAll("[data-seat]").forEach(btn=>btn.addEventListener("click",()=>{selectedSeat=btn.dataset.seat;document.querySelectorAll("[data-seat]").forEach(x=>x.classList.toggle("chosen",x===btn))}));
 $("bookingForm").addEventListener("submit",confirmBooking);
 $("bookingPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
function confirmBooking(e){
 e.preventDefault();if(!selectedSeat){alert("Seleccione um lugar antes de continuar.");return}
 const list=bookings();if(list.some(b=>b.tripKey===tripKey(selectedTrip)&&b.seat===selectedSeat)){alert("Este lugar já foi reservado nesta simulação. Escolha outro.");openBooking(selectedTrip);return}
 const code="NAG"+Date.now().toString().slice(-8);
 const booking={code,name:$("passengerName").value.trim(),phone:$("passengerPhone").value.trim(),payment:$("payment").value,from:selectedTrip.from,to:selectedTrip.to,date:selectedTrip.date,depart:selectedTrip.depart,arrive:selectedTrip.arrive,price:selectedTrip.price,seat:selectedSeat,tripKey:tripKey(selectedTrip),createdAt:new Date().toISOString(),status:"Pendente"};
 list.push(booking);saveBookings(list);showTicket(booking);search();
}
function showTicket(b){
 $("bookingArea").innerHTML="";
 $("ticketArea").innerHTML='<section class="panel ticket"><div class="ticket-head"><span class="eyebrow dark">NAGI INVESTIMENTOS</span><h3>Comprovativo de reserva</h3><div class="ticket-code">'+b.code+'</div></div><div class="ticket-details"><div><small>PASSAGEIRO</small><b>'+escapeHTML(b.name)+'</b></div><div><small>TELEFONE</small><b>'+escapeHTML(b.phone)+'</b></div><div><small>PERCURSO</small><b>'+b.from+' → '+b.to+'</b></div><div><small>DATA</small><b>'+b.date.split("-").reverse().join("/")+'</b></div><div><small>PARTIDA</small><b>'+b.depart+'</b></div><div><small>LUGAR</small><b>'+b.seat+'</b></div><div><small>VALOR</small><b>'+money(b.price)+'</b></div><div><small>PAGAMENTO</small><b>'+escapeHTML(b.payment)+'</b></div></div><p class="warning"><strong>ATENÇÃO:</strong> Esta é uma simulação. Nenhum pagamento foi efectuado e esta reserva não garante lugar num transporte real. O registo fica guardado apenas neste navegador.</p><div class="ticket-buttons"><button class="primary" id="printTicket">Imprimir comprovativo</button><button class="secondary" id="newSearch">Nova reserva</button></div></section>';
 $("printTicket").addEventListener("click",()=>window.print());$("newSearch").addEventListener("click",()=>{$("ticketArea").innerHTML="";$("pesquisar").scrollIntoView({behavior:"smooth"})});
 $("ticketArea").scrollIntoView({behavior:"smooth",block:"start"});
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("searchBtn").addEventListener("click",search);
$("swap").addEventListener("click",()=>{const a=$("origin").value;$("origin").value=$("destination").value;$("destination").value=a;search()});
$("origin").addEventListener("change",search);$("destination").addEventListener("change",search);$("travelDate").addEventListener("change",search);
search();