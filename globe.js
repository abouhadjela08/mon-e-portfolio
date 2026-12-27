'use strict';
// Continental point samples from Natural Earth, 1:10m. Orthographic projection.
const landPoints=fetch('assets/land.json').then(r=>r.ok?r.json():[]).catch(()=>[]);
function createGlobe(canvas,lang,active,reduced){
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const rad=Math.PI/180, size=402,ox=550,oy=523;
  const origin=[1.44,43.6,'Toulouse'];
  const points=[[103.82,1.35,lang==='fr'?'Singapour':'Singapore'],[139.69,35.68,lang==='fr'?'Japon':'Japan'],[10.4,63.4,lang==='fr'?'Norvège':'Norway'],[-19,65,lang==='fr'?'Islande':'Iceland']];
  const views=[[56,25],[69,40],[14,50],[-10,54],[55,38]];
  let [long,lat]=views[active<0?points.length:active];
  let dots=[],disposed=false,raf=0,visible=false;
  landPoints.then(land=>{
    if(disposed)return;
    for(let i=0;i<land.length;i+=2)dots.push(cart(land[i],land[i+1]));
    if(visible)paint();
  });
  const visibility=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible)paint();
  },{rootMargin:'320px'});
  visibility.observe(canvas);
  function cart(lon,lat){
    const phi=lat*rad,theta=lon*rad;
    return [Math.cos(phi)*Math.sin(theta),Math.sin(phi),Math.cos(phi)*Math.cos(theta)];
  }
  function paint(){
    if(!visible||disposed)return;
    const c=Math.cos(long*rad),s=Math.sin(long*rad),cl=Math.cos(lat*rad),sl=Math.sin(lat*rad);
    function project([x,y,z]){
      const zz=z*c+x*s;
      return [ox+size*(x*c-z*s),oy-size*(cl*y-sl*zz),zz*cl+y*sl];
    }
    const coords=p=>project(cart(...p));
    const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);};
    const mark=(x,y,r,color)=>{circle(x,y,r);ctx.fillStyle=color;ctx.fill();};
    function arcGrid(vert,value){
      ctx.beginPath();
      let on=false;
      for(let j=vert?-90:-180;j<=(vert?90:180);j+=2){
        const [x,y,z]=coords(vert?[value,j]:[j,value]);
        if(z<0){on=false;continue;}
        if(on)ctx.lineTo(x,y);else ctx.moveTo(x,y);
        on=true;
      }
      ctx.stroke();
    }
    ctx.clearRect(0,0,1100,1050);
    const aura=ctx.createRadialGradient(ox,oy,250,ox,oy,540);
    aura.addColorStop(0,'rgba(39,94,252,.38)');aura.addColorStop(1,'rgba(29,83,242,0)');
    mark(ox,oy,540,aura);
    const globe=ctx.createRadialGradient(409,272,5,493,503,540);
    globe.addColorStop(0,'#1c4295');globe.addColorStop(.58,'#112655');globe.addColorStop(1,'#080f20');
    mark(ox,oy,size,globe);
    ctx.strokeStyle='rgba(102,156,255,.55)';ctx.lineWidth=1.8;ctx.stroke();
    ctx.strokeStyle='rgba(130,167,240,.2)';ctx.lineWidth=1.3;
    for(let a=-180;a<180;a+=20)arcGrid(true,a);
    for(let a=-75;a<=75;a+=15)arcGrid(false,a);
    for(const d of dots){
      const [x,y,z]=project(d);
      if(z<0)continue;
      mark(x,y,1+2.05*z,'rgba(127,174,255,'+(.26+.60*z)+')');
    }
    function route(p,selected){
      const a=cart(...origin),b=cart(...p);
      const d=Math.acos(a.reduce((sum,v,i)=>sum+v*b[i],0));
      ctx.beginPath();
      for(let j=0;j<=96;j++){
        const f=j/96;
        const q=a.map((v,i)=>(Math.sin((1-f)*d)*v+Math.sin(f*d)*b[i])/Math.sin(d)*(1+Math.sin(Math.PI*f)*.125));
        const [x,y,z]=project(q);
        if(z<0)continue;
        if(!j)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.lineWidth=selected?3.5:2;
      ctx.strokeStyle=selected?'white':'rgba(186,207,255,.7)';
      if(!selected)ctx.setLineDash([6,8]);
      ctx.stroke();ctx.setLineDash([]);
    }
    points.forEach((p,i)=>{if(i!==active)route(p,false);});
    if(active>=0)route(points[active],true);
    function label(p,highlight,left){
      const [x,y,z]=coords(p);
      if(z<0)return;
      if(highlight){
        mark(x,y,28,'rgba(95,164,255,.21)');mark(x,y,16,'#286cff');mark(x,y,8,'white');
      }else mark(x,y,7,'#c7dcff');
      if(!highlight&&active!==-1)return;
      const dx=left?-20:24;
      ctx.save();
      ctx.font='bold 30px Inter, sans-serif';ctx.textAlign=left?'right':'left';ctx.textBaseline='middle';
      const tx=left?Math.max(ctx.measureText(p[2]).width+10,x+dx):Math.min(1090-ctx.measureText(p[2]).width,x+dx);
      const ty=p===origin?y+42:y+(active===0?37:-39);
      ctx.lineJoin='round';ctx.lineWidth=10;ctx.strokeStyle='rgba(12,28,66,.85)';ctx.strokeText(p[2],tx,ty);
      ctx.fillStyle='white';ctx.fillText(p[2],tx,ty);
      ctx.restore();
    }
    label(origin,true,true);
    points.forEach((p,i)=>label(p,active===i,i===3));
  }
  return {
    select(i){
      cancelAnimationFrame(raf);active=i;
      const [newLon,newLat]=views[i<0?points.length:i], start=performance.now(),a=long,b=lat;
      function frame(now){
        let t=reduced.matches?1:Math.min(1,(now-start)/820);t=t*t*(3-2*t);
        long=a+(newLon-a)*t;lat=b+(newLat-b)*t;
        paint();
        if(t<1&&!disposed)raf=requestAnimationFrame(frame);
      }
      raf=requestAnimationFrame(frame);
    },
    dispose(){disposed=true;visibility.disconnect();cancelAnimationFrame(raf);}
  };
}
