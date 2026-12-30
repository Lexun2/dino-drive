importScripts('./vision.js')
let model,face
self.onmessage=async({data})=>{
 const {bitmap,now}=data
 try{
  if(!bitmap){
   face=data.face
   const files=await Vision.FilesetResolver.forVisionTasks(new URL('./wasm',self.location.href).href)
   const task=face?Vision.FaceLandmarker:Vision.HandLandmarker
   model=await task.createFromOptions(files,{
    baseOptions:{modelAssetPath:face?'./face.task':'./hand.task'},
    runningMode:'VIDEO',...(face?{outputFaceBlendshapes:true}:{numHands:2})
   })
   postMessage({ready:true})
   return
  }
  const result=model.detectForVideo(bitmap,now)
  if(!face){
   postMessage({landmarks:result.landmarks,worldLandmarks:result.worldLandmarks})
   return
  }
  const p=result.faceLandmarks[0]
  if(!p){postMessage(null);return}
 const scores=Object.fromEntries(result.faceBlendshapes[0].categories.map(x=>[x.categoryName,x.score]))
 const distance=(a,b)=>Math.hypot((p[a].x-p[b].x)*bitmap.width,(p[a].y-p[b].y)*bitmap.height)
 const gap=distance(14,13)/Math.max(1,distance(61,291))
 const value=Math.max(gap,scores.jawOpen*.75)
  postMessage({value,duck:scores.eyeBlinkLeft>.45&&scores.eyeBlinkRight>.45})
 }catch(e){postMessage({error:e.message})}
 finally{bitmap?.close()}
}
