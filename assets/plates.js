// Seven small, two-ink technical drawings. One coordinate system for every device.
export function plate(index, ink, paper, key = 'art') {
  const red = '#ff592b', white = '#fffdf5', pale=paper, shade = 'url(#'+key+')'
  const path = (d, fill='none', width=2.5, stroke=ink) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
  const rect = (x,y,w,h,r=0,fill=white,stroke=ink,sw=2.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  const dot = (x,y,r,fill=ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
  const repeat = (n, f) => Array.from({length:n}, (_,i)=>f(i)).join('')
  const turn = (a,x,y,body)=>`<g transform="rotate(${a} ${x} ${y})">${body}</g>`
  const plus = (x,y,r) => path(`M${x-r} ${y}h${2*r}m-${r} -${r}v${2*r}`, 'none', 1.8)
  const star = (x,y) => `<g transform="translate(${x} ${y})">${path("M0 -18Q1 -1 13 0Q1 1 0 18Q-1 1 -13 0Q-1 -1 0 -18", red,1,red)}</g>`
  const designs = [
    () => [2,1,0].map(i=>`<g transform="translate(0 ${i*31})">`+
      path("M31 64L116 21 204 63V72L119 115 31 73Z",i===2?ink:shade)+
      path("M31 64L116 21 204 63 119 106Z",i===2?ink:white)+
      (!i ? path("M55 63L116 33 179 63 119 94Z",pale)+path("M55 63L116 33 135 42 74 72Z",ink)+
        path("M89 72L143 46M105 79L156 54M119 85L171 59",'none',1.5) : '')+'</g>').join('')+
      path("M159 76L164 135L178 119L195 148L209 139L191 111L213 108Z",white,7,white)+path("M159 76L164 135L178 119L195 148L209 139L191 111L213 108Z",red)+star(44,29),
    () => turn(-6,105,92,
        rect(30,36,151,104,9,ink)+rect(26,30,151,104,9)+path("M28 48H175")+dot(37,39,2.6,red)+dot(46,39,2.6)+dot(55,39,2.6)+
        path("M38 120L77 82 91 97 118 66 164 120Z",pale)+path("M70 120L118 66 164 120Z",shade)+dot(64,71,10,red)+
        path("M86 135L81 150H126L121 135Z",shade)+path("M66 152H140",'none',4))+
      turn(9,172,113,rect(141,57,62,112,10,ink)+rect(138,54,62,112,10)+rect(155,61,26,4,2,ink,ink,1)+
      rect(144,86,50,13,2,red,red,0)+repeat(7,i=>path(`M150 ${80+i*10}h${i%3===0?22:37}`,'none',2.8,i===1?white:ink))+dot(169,155,3))+star(193,32),
    () => turn(-9,110,100,path("M43 61L133 23 195 104 201 137 106 174 40 93Z",ink)+
      path("M38 53L132 19 195 103 102 139Z",pale)+path("M102 137L196 102V129L103 166Q90 154 102 137",white)+
      path("M99 144L186 111M100 152L178 122M103 158L161 136",'none',1.4)+
      path("M38 53L58 46 121 131 102 139Q91 150 103 166L38 83Q27 66 38 53Z",shade)+
      path("M76 55L126 37 151 70 101 89Z",white)+path("M90 59L125 46M98 68L122 59",'none',3.5)+
      path("M142 134L159 127 177 154 162 152 157 161Z",red,1.5)+dot(144,98,5))+star(174,35),
    () => turn(-5,110,100,rect(22,54,184,95,47,ink)+rect(18,49,184,95,47,white)+
      rect(25,56,170,81,40,pale,ink,1.3)+[8,25,15,48,70,32,16,39,23,60,40,18,10].map((h,i)=>
        path(`M${45+i*10.6} ${97-h/2}v${h}`,'none',6.4,i===4||i===5?red:ink)).join('')+
        path('M124 48V30H170','none',1.6)+dot(124,48,4,red)+dot(172,30,4,red))+
       path("M57 158v8h64",'none',1.6)+dot(121,166,3)+star(42,31),
    () => turn(-6,110,93,repeat(3,i=>rect(54-i*12,25+i*37,149,49,8,ink)+rect(50-i*12,20+i*37,149,49,8,i===2?white:pale)+
      dot(65-i*12,36+i*37,5,i===0?red:ink)+path(`M${81-i*12} ${36+i*37}h${i===0?62:42}`,'none',3)+
      path(`M${170-i*12} ${36+i*37}h14`,'none',2))+
      path("M56 111H108M56 126H89",'none',3)+
      dot(160,135,31,ink)+dot(157,131,31,red)+path("M142 130L153 141L173 120",'none',6,white))+star(29,42),
    () => turn(-10,80,80,rect(36,31,103,118,4,ink)+rect(31,26,103,118,4)+rect(42,38,81,57,1,pale)+
      dot(62,54,9,red)+path("M43 86L69 66 82 78 98 58 122 86V94H43Z",shade)+path("M44 109H110M44 121H86",'none',3))+
      turn(9,154,118,rect(105,62,92,100,5,ink)+rect(101,58,92,100,5,white)+path("M114 77H148M114 88H165",'none',3)+
      path("M114 141L153 107 153 99 181 121 153 145V137L114 149Z",red,2.5))+star(174,30),
    () => turn(7,110,94,rect(57,25,126,145,7,ink)+rect(51,20,126,145,7)+rect(88,12,54,18,5,pale)+dot(115,21,3)+
      repeat(3,i=>rect(67,48+33*i,17,17,2,pale)+path(`M96 ${51+33*i}h61M96 ${62+33*i}h41`,'none',2.7)+
        (i===2?'':path(`M70 ${54+i*33}l6 6 13 -17`,'none',4,red))))+
        path("M182 90L198 98 159 164 143 174 143 155Z",red)+path("M143 155L159 164 143 174Z",white)+star(35,56)
  ]
  return `<svg viewBox="0 0 230 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    <defs><pattern id="${key}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect width="5" height="5" fill="${white}"/><path d="M0 0V5" stroke="${ink}" stroke-width="2.5"/></pattern></defs>
    ${plus(22,161,5)}${plus(206,19,5)}${dot(204,157,2)}${dot(25,30,2)}${designs[index]()}
  </svg>`
}
