// Draw the bar in a three-quarter view. Axial positions follow the shaft;
// each circular face projects to an ellipse perpendicular to that axis.
function createPreviewBar(canvas) {
  const ctx = canvas.getContext('2d');
  const style = getComputedStyle(canvas);
  const metal = name => style.getPropertyValue('--' + name).trim();
  const black = metal('panel'), shade = metal('plate-ridge'), edge = metal('plate-edge');
  const steel = metal('steel'), light = metal('panel-muted'), highlight = metal('panel-text');
  let plates = [];
  let barWeight = 45;
  let frame = 0;
  let added = -1;
  let start = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  function draw(now) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || !ctx) return;
    const dpr = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
      canvas.width = Math.round(w*dpr);
      canvas.height = Math.round(h*dpr);
    }
    const scale = Math.min(w/640, h/265);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    ctx.translate(w/2,h/2);
    ctx.scale(scale,scale);
    ctx.rotate(-0.15);

    function oval(x, radius, fill, stroke) {
      ctx.beginPath();
      ctx.ellipse(x,0,radius*.47,radius,0,0,Math.PI*2);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
    }
    function cylinder(x, length, radius, isPlate) {
      const gradient = ctx.createLinearGradient(0,-radius,0,radius);
      const stops = isPlate ? [steel,shade,black,edge] : [edge,highlight,steel,shade];
      stops.forEach((c,i) => gradient.addColorStop([0,.2,.65,1][i],c));
      oval(x+length,radius,gradient,edge);
      ctx.fillStyle = gradient;
      ctx.fillRect(x,-radius,length,radius*2);
      const face = ctx.createLinearGradient(x-radius*.47,-radius,x+radius*.47,radius);
      face.addColorStop(0,isPlate ? steel : light);
      face.addColorStop(.38,isPlate ? shade : steel);
      face.addColorStop(1,isPlate ? black : edge);
      oval(x,radius,face,isPlate ? steel : light);
      if (isPlate) {
        oval(x,radius*.88,face,edge);
        oval(x,radius*.77,face,edge);
        oval(x,radius*.22,steel,light);
      }
    }
    const progress = Math.min(1,(now-start)/320);
    const collar = barWeight === 25 ? 106 : 139;
    function stack(sign) {
      let offset = 0;
      const items = plates.map((weight,index) => {
        const thickness = 6 + weight*.17;
        const slide = index === added ? 34 * (1-progress)**3 : 0;
        const x = sign*(collar+offset+slide) - (sign<0 ? thickness : 0);
        offset += thickness;
        return {x,thickness,weight};
      });
      items.sort((a,b)=>b.x-a.x);
      for (const {x,thickness,weight} of items) {
        const radius = 23+Math.sqrt(weight)*9;
        cylinder(x,thickness,radius,true);
        ctx.save();
        ctx.translate(x,-radius*.53);
        ctx.scale(.5,1);
        ctx.fillStyle = light;
        ctx.font = '600 12px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(String(weight),0,0);
        ctx.restore();
      }
    }
    cylinder(collar,268-collar,10,false);
    stack(1);
    if (barWeight === 25) {
      const bends = [[-collar,0],[-76,0],[-49,14],[-21,-3],[21,-3],[49,14],[76,0],[collar,0]];
      ctx.beginPath();
      bends.forEach(([x,y],index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
      ctx.lineJoin = 'round';
      ctx.strokeStyle = edge;
      ctx.lineWidth = 12;
      ctx.stroke();
      ctx.strokeStyle = light;
      ctx.lineWidth = 6;
      ctx.stroke();
    } else {
      cylinder(-collar,collar*2,barWeight === 35 ? 5.5 : 7,false);
    }
    for (const side of barWeight === 25 ? [] : [-1,1]) {
      ctx.fillStyle = edge;
      for(let n=32;n<86;n+=3) ctx.fillRect(n*side,-3,1,6);
    }
    stack(-1);
    // Only the exposed outer sleeve is visible in front of the near plates.
    const used = plates.reduce((total,w)=>total+6+w*.17,0);
    cylinder(-268,268-collar-used,10,false);
    if (progress < 1 && added >= 0) frame = requestAnimationFrame(draw);
  }
  new ResizeObserver(()=>draw(performance.now())).observe(canvas);
  return { setPlates(next, selectedBar) {
    barWeight = selectedBar;
    cancelAnimationFrame(frame);
    const extra = next.find(w=>next.filter(v=>v===w).length>plates.filter(v=>v===w).length);
    added = !reduce.matches && extra !== undefined ? next.lastIndexOf(extra) : -1;
    plates = next;
    start = performance.now();
    draw(start);
  }};
}
