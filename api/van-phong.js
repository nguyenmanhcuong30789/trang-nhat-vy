// Trạng thái văn phòng 3D. POST: máy của chủ gửi lên (phải có chữ ký). GET: trang web đọc.
// Chỗ lưu: Upstash Redis nối trong Vercel; chưa nối thì trả {co:false}.
const {verify,createPublicKey}=require('node:crypto');
const MAY={nha:'MCowBQYDK2VwAyEAfYvyQh3aNqzLO5p9+et+Ii70Tzn15FViNQk9w7KSbgk='}; // khoá công khai của từng máy
const kho=()=>{for(const k in process.env){if(!/(KV_REST_API|REDIS_REST)_URL$/.test(k))continue;const token=process.env[k.replace(/URL$/,'TOKEN')];if(token)return{url:process.env[k],token}}};
const lenh=async(k,...a)=>{const r=await fetch(k.url,{method:'POST',headers:{Authorization:'Bearer '+k.token},body:JSON.stringify(a),signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('kho '+r.status);return(await r.json()).result};
const khoa=m=>'van-phong:'+m;
module.exports=async(req,res)=>{
 const k=kho();
 try{
  if(req.method=='GET'){
   if(!k){res.setHeader('Cache-Control','public, s-maxage=30');return res.status(200).json({co:false})}
   const l=(await lenh(k,'MGET',...Object.keys(MAY).map(khoa))).filter(Boolean).map(x=>JSON.parse(x));
   res.setHeader('Cache-Control','public, max-age=0, s-maxage=8');
   return res.status(200).json({co:true,bat:l.length>0,ds:l.flatMap(x=>x.ds)})}
  res.setHeader('Cache-Control','no-store');
  if(req.method!='POST')return res.status(405).end();
  const b=typeof req.body=='string'?req.body:'',ky=Buffer.from(String(req.headers['x-chu-ky']||''),'base64');
  if(!b||b.length>8000||ky.length!=64)return res.status(400).end();
  const may=Object.keys(MAY).find(m=>verify(null,Buffer.from(b),createPublicKey({key:Buffer.from(MAY[m],'base64'),format:'der',type:'spki'}),ky));
  if(!may)return res.status(403).end();
  const d=JSON.parse(b);if(Math.abs(Date.now()-d.t)>120000)return res.status(403).end();
  if(!k)return res.status(503).json({loi:'chua noi kho'});
  await lenh(k,'SET',khoa(may),JSON.stringify({ds:d.ds.slice(0,40)}),'EX',180);
  return res.status(200).json({ok:true})
 }catch(e){console.error(e.message);res.setHeader('Cache-Control','no-store');return res.status(502).json({loi:'tam loi'})}
};
