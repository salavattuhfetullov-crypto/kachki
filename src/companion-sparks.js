import * as T from '../vendor/three.module.min.js';

// One optional batch for all sparkles. No shader patches, textures or timers.
// Creating the buffer is deferred until the first visible spark.
export function sparks(root,capacity) {
  let batch=null, used=0;
  const matrix=new T.Matrix4(),scale=new T.Vector3(),color=new T.Color();
  function begin(){used=0}
  function put(x,y,z,w,h,d,angle,tone) {
    if(used===capacity || w<=.0001 || h<=.0001)return;
    if(!batch) {
      batch=new T.InstancedMesh(new T.OctahedronGeometry(1,0),
        new T.MeshBasicMaterial({toneMapped:false,fog:false}),capacity);
      batch.name='Companion light';
      batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
      batch.frustumCulled=false;
      root.add(batch);
    }
    matrix.makeRotationZ(angle).scale(scale.set(w,h,d)).setPosition(x,y,z);
    batch.setMatrixAt(used,matrix);
    batch.setColorAt(used,color.setHex(tone));
    used++;
  }
  function star(x,y,z,r,angle,tone) {
    put(x,y,z,r*.31,r,r*.31,angle,tone);
    put(x,y,z,r*.18,r*.82,r*.18,angle+Math.PI*.5,0xfffcdd);
  }
  function end() {
    if(!batch)return;
    batch.visible=used>0;
    batch.count=used;
    if(used){
      batch.instanceMatrix.needsUpdate=true;
      batch.instanceColor.needsUpdate=true;
    }
  }
  function dispose() {
    if(!batch)return;
    batch.removeFromParent();
    batch.dispose(); batch.material.dispose(); batch.geometry.dispose();
    batch=null;
  }
  return {begin,put,star,end,dispose};
}
