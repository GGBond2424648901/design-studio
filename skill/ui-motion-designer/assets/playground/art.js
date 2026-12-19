// Original schematic illustrations. No remote assets or third-party components.
function art(n){
 const seq=(count,fn)=>Array.from({length:count},(_,j)=>fn(j)).join('')
 const chart='M-3 145 Q36 138 68 105 T126 104 T193 89 T256 73 T320 37 T367 28'
 const pts=[[36,132],[68,105],[126,104],[193,89],[256,73],[320,37]]
 let shape='',bg='#e5edff'
 if(n===0){
  bg='#dcd6ff'
  shape='<circle cx="180" cy="95" r="80" fill="url(#orb)" stroke="#fff" stroke-width="2"/>'+
   seq(21,j=>'<ellipse cx="180" cy="95" rx="'+(4+j*3.7)+'" ry="79" fill="none" stroke="#fff" stroke-width=".9" opacity=".6" stroke-dasharray="1 7"/>')+
   seq(31,j=>{let h=2+Math.exp(-Math.abs(j-15)/3)*34*(.75+.25*Math.cos(j*2.1));return '<path d="M'+(45+j*9)+' '+(95-h)+'v'+2*h+'" stroke="white" stroke-width="3.3" stroke-linecap="round"/>'})
 }else if(n===1){
  bg='#d5f7f0'
  shape='<rect x="83" y="57" width="194" height="76" rx="38" fill="#fff" filter="url(#drop)"/>'+seq(6,j=>'<rect x="'+(95+j*21)+'" y="62" width="71" height="66" rx="33" fill="#154fff" opacity="'+(.04+j*j*.037)+'"/>')+'<circle cx="215" cy="95" r="29" fill="url(#pearl)" filter="url(#drop)"/>'
 }else if(n===2){
  bg='#d3e9ff'
  shape=seq(2,j=>'<g transform="translate('+(132-j*66)+' '+(27+j*35)+') rotate(2)" opacity="'+(.8+j*.2)+'"><rect width="170" height="100" rx="12" fill="url(#navy)" filter="url(#drop)"/>'+seq(3,k=>'<circle cx="'+(17+k*12)+'" cy="14" r="3.6" fill="#a3c9ff"/>')+'<rect x="14" y="33" width="45" height="48" rx="6" fill="#4569b3"/>'+seq(3,k=>'<rect x="72" y="'+(36+k*14)+'" width="'+(80-k*14)+'" height="6" rx="3" fill="#5174ba"/>')+'</g>')
 }else if(n===3)return '<div class="art silk"></div>'
 else if(n===4){
  bg='#e9fbef'
  shape=pts.map(([x])=>'<path d="M'+x+' 16v154" stroke="#ace7ca" stroke-dasharray="6 6"/>').join('')+'<path d="'+chart+'V200H-3Z" fill="url(#green)"/><path d="'+chart+'" fill="none" stroke="#00b85c" stroke-width="3"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" stroke="#00b85c" stroke-width="2" fill="white"/>').join('')
 }else if(n===5){
  bg='#deedff'
  shape='<g filter="url(#drop)"><rect x="35" y="17" width="290" height="156" rx="12" fill="white"/></g><rect x="46" y="78" width="51" height="16" rx="5" fill="#e2efff"/>'+seq(7,j=>'<rect x="51" y="'+(29+j*18)+'" width="8" height="8" rx="2" fill="'+(j%3?'#bfd1ef':'#154fff')+'"/>')+seq(3,j=>'<g transform="translate('+(110+j*67)+' 41)"><rect width="60" height="44" rx="5" fill="#f5f9ff"/><path d="M7 13H35" stroke="#cedbf2" stroke-width="5"/><path d="M6 35q12 -12 23 -6t24 -9" stroke="#4788ff" stroke-width="2" fill="none"/></g>')+seq(8,j=>'<rect x="'+(115+j*15)+'" y="'+(150-[12,28,20,45,32,35,48,53][j])+'" width="10" height="'+[12,28,20,45,32,35,48,53][j]+'" rx="3" fill="url(#bar)"/>')+'<circle cx="277" cy="127" r="22" fill="none" stroke="#bcd6ff" stroke-width="10"/><path d="M277 105a22 22 0 0 1 22 22" fill="none" stroke="#154fff" stroke-width="10"/>'
 }else if(n===6){
  bg='#fce9ed'
  shape='<g filter="url(#drop)"><rect x="92" y="65" width="176" height="60" rx="16" fill="#fbfcff"/><path d="M117 95H210M199 84L210 95L199 106" fill="none" stroke="#ed5680" stroke-width="4" stroke-linecap="round"/><path d="M224 94l30 18-14 3 9 17-8 4-8-18-10 10Z" fill="#20254a" stroke="white" stroke-width="2"/></g>'
 }else if(n===7||n===8){
  bg=n===7?'#fff1d9':'#e6e1ff'
  shape='<g filter="url(#drop)"><rect x="62" y="22" width="236" height="146" rx="12" fill="white"/><path d="M62 50H298" stroke="#e0e3ee"/><circle cx="78" cy="36" r="5" fill="#5362ff"/><rect x="228" y="33" width="55" height="5" rx="2" fill="#dde2f4"/>'+
   (n===7?'<rect x="80" y="78" width="93" height="9" rx="4" fill="#182654"/><rect x="80" y="95" width="79" height="9" rx="4" fill="#182654"/><rect x="80" y="119" width="56" height="16" rx="6" fill="#ff8547"/><circle cx="233" cy="106" r="43" fill="#ffc361"/><circle cx="252" cy="101" r="26" fill="#ff9059"/>':
   seq(3,j=>'<rect x="'+(75+72*j)+'" y="64" width="64" height="86" rx="7" fill="#f2f1ff"/><circle cx="'+(107+72*j)+'" cy="'+(84+j*9)+'" r="14" fill="#7867ff" opacity="'+(.4+.3*j)+'"/><path d="M'+(90+72*j)+' 133h34" stroke="#c9c8ff" stroke-width="6" stroke-linecap="round"/>'))+'</g>'
 }else if(n===9){
  bg='#d4f4ff'
  shape=seq(3,j=>'<g transform="translate('+(76+j*10)+' '+(28+j*47)+')"><rect width="190" height="40" rx="10" fill="#fff"/><circle cx="20" cy="20" r="9" fill="'+(j===2?'#9ab4ff':'#12b994')+'"/><path d="M39 20h'+(127-j*15)+'" stroke="#c5d7e8" stroke-width="7" stroke-linecap="round"/></g>')
 }else{
  const hue=(n*41)%360
  bg='hsl('+hue+' 85% 94%)'
  const paths=['M40 146 Q100 -48 180 95 T320 44','M42 154C115 154 126 13 193 57S270 115 321 34','M36 95C118 95 124 -43 185 95S243 95 329 95']
  shape=seq(9,j=>'<path d="'+paths[n%3]+'" transform="translate(0 '+(j-4)*6+')" fill="none" stroke="hsl('+hue+' 75% 45%)" stroke-width="3" opacity="'+(.13+j*.095)+'"/>')
 }
 const svg='<svg class="art" aria-hidden="true" viewBox="0 0 360 190" style="background:'+bg+'"><defs><filter id="drop" x="-40%" y="-50%" width="190%" height="220%"><feDropShadow dy="9" stdDeviation="8" flood-color="#17468b" flood-opacity=".22"/></filter><radialGradient id="orb"><stop stop-color="#3730d8"/><stop offset=".7" stop-color="#6e7aff"/><stop offset="1" stop-color="#cbebff"/></radialGradient>'+[['pearl','#fff','#dae6ff'],['navy','#244e9b','#102967'],['green','#64e89f','#e9fbef'],['bar','#4283ff','#c0dfff']].map(([id,a,b])=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+'</defs>'+shape+'</svg>'
 return svg.replaceAll('id="','id="a'+n+'-').replaceAll('url(#','url(#a'+n+'-')
}
