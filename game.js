(()=>{var ff=Object.defineProperty;var Ga=(n,e)=>()=>(n&&(e=n(n=0)),e);var mf=(n,e)=>{for(var t in e)ff(n,t,{get:e[t],enumerable:!0})};function fs(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Bt[255&n]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&i]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Lf(n,e){return(n%e+e)%e}function kl(n,e,t){return(1-t)*n+t*e}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}function sp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function If(){let n=Oo("canvas");return n.style.display="block",n}function Po(n){n in qu||(qu[n]=!0,console.warn(n))}function Qr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Hl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}function Vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Wl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){lr.fromArray(n,s);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}function Wf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function ho(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,so),n.getVertexPosition(l,ao),n.getVertexPosition(c,oo);let h=(function(d,u,p,f,v,g,m,y){let _;if(_=u.side===Jt?f.intersectTriangle(m,g,v,!0,y):f.intersectTriangle(v,g,m,u.side===Fn,y),_===null)return null;co.copy(y),co.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(co);return x<p.near||x>p.far?null:{distance:x,point:co.clone(),object:d}})(n,e,t,i,so,ao,oo,od);if(h){let d=new B;On.getBarycoord(od,so,ao,oo,d),r&&(h.uv=On.getInterpolatedAttribute(r,o,l,c,d,new de)),s&&(h.uv1=On.getInterpolatedAttribute(s,o,l,c,d,new de)),a&&(h.normal=On.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};On.getNormal(so,ao,oo,u.normal),h.face=u,h.barycoord=d}return h}function os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=os(n[t]);for(let r in i)e[r]=i[r]}return e}function op(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}function lp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Yf(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}function Jf(n,e,t,i,r,s,a){let o=new Ie(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(g){let m=g.isScene===!0?g.background:null;return m&&m.isTexture&&(m=(g.backgroundBlurriness>0?t:e).get(m)),m}function v(g,m){g.getRGB(po,op(n)),i.buffers.color.setClear(po.r,po.g,po.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,v(o,h)},render:function(g){let m=!1,y=f(g);y===null?v(o,h):y&&y.isColor&&(v(y,1),m=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(g,m){let y=f(m);y&&(y.isCubeTexture||y.mapping===ol)?(c===void 0&&(c=new vt(new as(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:os(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,x,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ur.copy(m.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(ur)),c.material.toneMapped=Ye.getTransfer(y.colorSpace)!==nt,d===y&&u===y.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new vt(new _r(2,2),new nn({name:"BackgroundMaterial",uniforms:os(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(y.colorSpace)!==nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function Kf(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(m){return n.bindVertexArray(m)}function l(m){return n.deleteVertexArray(m)}function c(m){let y=[],_=[],x=[];for(let C=0;C<t;C++)y[C]=0,_[C]=0,x[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let y=0,_=m.length;y<_;y++)m[y]=0}function d(m){u(m,0)}function u(m,y){let _=s.newAttributes,x=s.enabledAttributes,C=s.attributeDivisors;_[m]=1,x[m]===0&&(n.enableVertexAttribArray(m),x[m]=1),C[m]!==y&&(n.vertexAttribDivisor(m,y),C[m]=y)}function p(){let m=s.newAttributes,y=s.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==m[_]&&(n.disableVertexAttribArray(_),y[_]=0)}function f(m,y,_,x,C,A,b){b===!0?n.vertexAttribIPointer(m,y,_,C,A):n.vertexAttribPointer(m,y,_,x,C,A)}function v(){g(),a=!0,s!==r&&(s=r,o(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,y,_,x,C){let A=!1,b=(function(T,S,P){let R=P.wireframe===!0,D=i[T.id];D===void 0&&(D={},i[T.id]=D);let V=D[S.id];V===void 0&&(V={},D[S.id]=V);let G=V[R];return G===void 0&&(G=c(n.createVertexArray()),V[R]=G),G})(x,_,y);s!==b&&(s=b,o(s.object)),A=(function(T,S,P,R){let D=s.attributes,V=S.attributes,G=0,X=P.getAttributes();for(let J in X)if(X[J].location>=0){let $=D[J],ne=V[J];if(ne===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),$===void 0||$.attribute!==ne||ne&&$.data!==ne.data)return!0;G++}return s.attributesNum!==G||s.index!==R})(m,x,_,C),A&&(function(T,S,P,R){let D={},V=S.attributes,G=0,X=P.getAttributes();for(let J in X)if(X[J].location>=0){let $=V[J];$===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&($=T.instanceColor));let ne={};ne.attribute=$,$&&$.data&&(ne.data=$.data),D[J]=ne,G++}s.attributes=D,s.attributesNum=G,s.index=R})(m,x,_,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,(function(T,S,P,R){h();let D=R.attributes,V=P.getAttributes(),G=S.defaultAttributeValues;for(let X in V){let J=V[X];if(J.location>=0){let $=D[X];if($===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){let ne=$.normalized,oe=$.itemSize,ve=e.get($);if(ve===void 0)continue;let K=ve.buffer,re=ve.type,ce=ve.bytesPerElement,me=re===n.INT||re===n.UNSIGNED_INT||$.gpuType===Jh;if($.isInterleavedBufferAttribute){let O=$.data,w=O.stride,F=$.offset;if(O.isInstancedInterleavedBuffer){for(let Y=0;Y<J.locationSize;Y++)u(J.location+Y,O.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Y=0;Y<J.locationSize;Y++)d(J.location+Y);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Y=0;Y<J.locationSize;Y++)f(J.location+Y,oe/J.locationSize,re,ne,w*ce,(F+oe/J.locationSize*Y)*ce,me)}else{if($.isInstancedBufferAttribute){for(let O=0;O<J.locationSize;O++)u(J.location+O,$.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let O=0;O<J.locationSize;O++)d(J.location+O);n.bindBuffer(n.ARRAY_BUFFER,K);for(let O=0;O<J.locationSize;O++)f(J.location+O,oe/J.locationSize,re,ne,oe*ce,oe/J.locationSize*O*ce,me)}}else if(G!==void 0){let ne=G[X];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(J.location,ne);break;case 3:n.vertexAttrib3fv(J.location,ne);break;case 4:n.vertexAttrib4fv(J.location,ne);break;default:n.vertexAttrib1fv(J.location,ne)}}}}p()})(m,y,_,x),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in i){let y=i[m];for(let _ in y){let x=y[_];for(let C in x)l(x[C].object),delete x[C];delete y[_]}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let y=i[m.id];for(let _ in y){let x=y[_];for(let C in x)l(x[C].object),delete x[C];delete y[_]}delete i[m.id]},releaseStatesOfProgram:function(m){for(let y in i){let _=i[y];if(_[m.id]===void 0)continue;let x=_[m.id];for(let C in x)l(x[C].object),delete x[C];delete _[m.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Qf(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d];for(let d=0;d<l.length;d++)t.update(h,i,l[d])}}}function em(n,e,t,i){let r;function s(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(c===!0){let u=e.get("EXT_clip_control");u.clipControlEXT(u.LOWER_LEFT_EXT,u.ZERO_TO_ONE_EXT)}let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===Ni||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===_a&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==bn&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==en&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function tm(n){let e=this,t=null,i=0,r=!1,s=!1,a=new si,o=new Be,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let g=u+4*f,m=d.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let y=0,_=u;y!==f;++y,_+=4)a.copy(h[y]).applyMatrix4(m,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=s?0:i,y=4*m,_=g.clippingState||null;l.value=_,_=c(p,d,y,u);for(let x=0;x!==y;++x)_[x]=t[x];g.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=m}}}function im(n){let e=new WeakMap;function t(r,s){return s===bc?r.mapping=ts:s===Mc&&(r.mapping=is),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===bc||s===Mc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new nh(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function pd(n,e,t){let i=new Mn(n,e,t);return i.texture.mapping=ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function fd(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function md(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function su(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nm(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===bc||s===Mc,o=s===ts||s===is;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Go(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Go(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function rm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function sm(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let g=0,m=v.length;g<m;g+=3){let y=v[g+0],_=v[g+1],x=v[g+2];c.push(y,_,_,x,x,y)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let g=0,m=v.length/3-1;g<m;g+=3){let y=g+0,_=g+1,x=g+2;c.push(y,_,_,x,x,y)}}}let p=new(sp(c)?zo:ko)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function am(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p];for(let p=0;p<h.length;p++)t.update(u,i,h[p])}}}function om(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function lm(n,e,t){let i=new WeakMap,r=new ht;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let T=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),f===!0&&(y=3);let _=a.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*x*4*h),A=new Fo(C,_,x,h);A.type=en,A.needsUpdate=!0;let b=4*y;for(let S=0;S<h;S++){let P=v[S],R=g[S],D=m[S],V=_*x*4*S;for(let G=0;G<P.count;G++){let X=G*b;u===!0&&(r.fromBufferAttribute(P,G),C[V+X+0]=r.x,C[V+X+1]=r.y,C[V+X+2]=r.z,C[V+X+3]=0),p===!0&&(r.fromBufferAttribute(R,G),C[V+X+4]=r.x,C[V+X+5]=r.y,C[V+X+6]=r.z,C[V+X+7]=0),f===!0&&(r.fromBufferAttribute(D,G),C[V+X+8]=r.x,C[V+X+9]=r.y,C[V+X+10]=r.z,C[V+X+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new de(_,x)},i.set(a,d),a.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function cm(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}function ms(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=vd[r];if(s===void 0&&(s=new Float32Array(r),vd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cl(n,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function um(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function dm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function pm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function fm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),Tt(t,i)}}function mm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;xd.set(i),n.uniformMatrix3fv(this.addr,!1,xd),Tt(t,i)}}function gm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),Tt(t,i)}}function vm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ym(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function _m(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function xm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function bm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function Sm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function wm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function Tm(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(gd.compareFunction=rp,s=gd):s=cp,t.setTexture2D(e||s,r)}function Em(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||up,r)}function Am(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||dp,r)}function Cm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hp,r)}function Rm(n,e){n.uniform1fv(this.addr,e)}function Pm(n,e){let t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function Lm(n,e){let t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function Im(n,e){let t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function Dm(n,e){let t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Um(n,e){let t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nm(n,e){let t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Om(n,e){n.uniform1iv(this.addr,e)}function Bm(n,e){n.uniform2iv(this.addr,e)}function Fm(n,e){n.uniform3iv(this.addr,e)}function km(n,e){n.uniform4iv(this.addr,e)}function zm(n,e){n.uniform1uiv(this.addr,e)}function Hm(n,e){n.uniform2uiv(this.addr,e)}function Vm(n,e){n.uniform3uiv(this.addr,e)}function Gm(n,e){n.uniform4uiv(this.addr,e)}function Wm(n,e,t){let i=this.cache,r=e.length,s=cl(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||cp,s[a])}function jm(n,e,t){let i=this.cache,r=e.length,s=cl(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||up,s[a])}function Xm(n,e,t){let i=this.cache,r=e.length,s=cl(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||dp,s[a])}function qm(n,e,t){let i=this.cache,r=e.length,s=cl(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||hp,s[a])}function Md(n,e){n.seq.push(e),n.map[e.id]=e}function $m(n,e,t){let i=n.name,r=i.length;for(dc.lastIndex=0;;){let s=dc.exec(i),a=dc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Md(t,c===void 0?new rh(o,n,e):new sh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new ah(o),Md(t,h)),t=h}}}function Sd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function wd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function Jm(n,e){let t=(function(i){let r=Ye.getPrimaries(Ye.workingColorSpace),s=Ye.getPrimaries(i),a;switch(r===s?a="":r===Uo&&s===Do?a="LinearDisplayP3ToLinearSRGB":r===Do&&s===Uo&&(a="LinearSRGBToLinearDisplayP3"),i){case Hn:case ll:return[a,"LinearTransferOETF"];case Zt:case ru:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Km(n,e){let t;switch(e){case Sf:t="Linear";break;case wf:t="Reinhard";break;case Tf:t="Cineon";break;case Ef:t="ACESFilmic";break;case Cf:t="AgX";break;case Rf:t="Neutral";break;case Af:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qm(){return Ye.getLuminanceCoefficients(mo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${mo.x.toFixed(4)}, ${mo.y.toFixed(4)}, ${mo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ea(n){return n!==""}function Td(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function oh(n){return n.replace(e0,i0)}function i0(n,e){let t=Oe[e];if(t===void 0){let i=t0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return oh(t)}function Ad(n){return n.replace(n0,r0)}function r0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function s0(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(R){let D="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===jd?D="SHADOWMAP_TYPE_PCF":R.shadowMapType===xf?D="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===xn&&(D="SHADOWMAP_TYPE_VSM"),D})(t),c=(function(R){let D="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case ts:case is:D="ENVMAP_TYPE_CUBE";break;case ol:D="ENVMAP_TYPE_CUBE_UV"}return D})(t),h=(function(R){let D="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===is&&(D="ENVMAP_MODE_REFRACTION"),D})(t),d=(function(R){let D="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Zh:D="ENVMAP_BLENDING_MULTIPLY";break;case bf:D="ENVMAP_BLENDING_MIX";break;case Mf:D="ENVMAP_BLENDING_ADD"}return D})(t),u=(function(R){let D=R.envMapCubeUVHeight;if(D===null)return null;let V=Math.log2(D)-2,G=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:G,maxMip:V}})(t),p=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",R.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)})(t),f=(function(R){let D=[];for(let V in R){let G=R[V];G!==!1&&D.push("#define "+V+" "+G)}return D.join(`
`)})(s),v=r.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(g=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Km("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Jm("linearToOutputTexel",t.outputColorSpace),Qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=oh(a),a=Td(a,t),a=Ed(a,t),o=oh(o),o=Td(o,t),o=Ed(o,t),a=Ad(a),o=Ad(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+a,x=y+m+o,C=Sd(r,r.VERTEX_SHADER,_),A=Sd(r,r.FRAGMENT_SHADER,x);function b(R){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(v).trim(),V=r.getShaderInfoLog(C).trim(),G=r.getShaderInfoLog(A).trim(),X=!0,J=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,A);else{let $=wd(r,C,"vertex"),ne=wd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+ne)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):V!==""&&G!==""||(J=!1);J&&(R.diagnostics={runnable:X,programLog:D,vertexShader:{log:V,prefix:g},fragmentShader:{log:G,prefix:m}})}r.deleteShader(C),r.deleteShader(A),T=new es(r,v),S=(function(D,V){let G={},X=D.getProgramParameter(V,D.ACTIVE_ATTRIBUTES);for(let J=0;J<X;J++){let $=D.getActiveAttrib(V,J),ne=$.name,oe=1;$.type===D.FLOAT_MAT2&&(oe=2),$.type===D.FLOAT_MAT3&&(oe=3),$.type===D.FLOAT_MAT4&&(oe=4),G[ne]={type:$.type,location:D.getAttribLocation(V,ne),locationSize:oe}}return G})(r,v)}let T,S;r.attachShader(v,C),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return T===void 0&&b(this),T},this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,Ym)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}function o0(n,e,t,i,r,s,a){let o=new ca,l=new lh,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.reverseDepthBuffer,p=r.vertexTextures,f=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,y,_,x,C){let A=x.fog,b=C.geometry,T=m.isMeshStandardMaterial?x.environment:null,S=(m.isMeshStandardMaterial?t:e).get(m.envMap||T),P=S&&S.mapping===ol?S.image.height:null,R=v[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let D=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,V=D!==void 0?D.length:0,G,X,J,$,ne=0;if(b.morphAttributes.position!==void 0&&(ne=1),b.morphAttributes.normal!==void 0&&(ne=2),b.morphAttributes.color!==void 0&&(ne=3),R){let $t=Ki[R];G=$t.vertexShader,X=$t.fragmentShader}else G=m.vertexShader,X=m.fragmentShader,l.update(m),J=l.getVertexShaderID(m),$=l.getFragmentShaderID(m);let oe=n.getRenderTarget(),ve=C.isInstancedMesh===!0,K=C.isBatchedMesh===!0,re=!!m.map,ce=!!m.matcap,me=!!S,O=!!m.aoMap,w=!!m.lightMap,F=!!m.bumpMap,Y=!!m.normalMap,L=!!m.displacementMap,z=!!m.emissiveMap,E=!!m.metalnessMap,j=!!m.roughnessMap,k=m.anisotropy>0,se=m.clearcoat>0,M=m.dispersion>0,U=m.iridescence>0,H=m.sheen>0,N=m.transmission>0,Z=k&&!!m.anisotropyMap,W=se&&!!m.clearcoatMap,ee=se&&!!m.clearcoatNormalMap,le=se&&!!m.clearcoatRoughnessMap,ue=U&&!!m.iridescenceMap,pe=U&&!!m.iridescenceThicknessMap,he=H&&!!m.sheenColorMap,be=H&&!!m.sheenRoughnessMap,xe=!!m.specularMap,je=!!m.specularColorMap,we=!!m.specularIntensityMap,Pe=N&&!!m.transmissionMap,Fe=N&&!!m.thicknessMap,Ot=!!m.gradientMap,ot=!!m.alphaMap,ut=m.alphaTest>0,dt=!!m.alphaHash,qt=!!m.extensions,q=Bn;m.toneMapped&&(oe!==null&&oe.isXRRenderTarget!==!0||(q=n.toneMapping));let qi={shaderID:R,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:X,defines:m.defines,customVertexShaderID:J,customFragmentShaderID:$,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:K,batchingColor:K&&C._colorsTexture!==null,instancing:ve,instancingColor:ve&&C.instanceColor!==null,instancingMorph:ve&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Hn,alphaToCoverage:!!m.alphaToCoverage,map:re,matcap:ce,envMap:me,envMapMode:me&&S.mapping,envMapCubeUVHeight:P,aoMap:O,lightMap:w,bumpMap:F,normalMap:Y,displacementMap:p&&L,emissiveMap:z,normalMapObjectSpace:Y&&m.normalMapType===1,normalMapTangentSpace:Y&&m.normalMapType===0,metalnessMap:E,roughnessMap:j,anisotropy:k,anisotropyMap:Z,clearcoat:se,clearcoatMap:W,clearcoatNormalMap:ee,clearcoatRoughnessMap:le,dispersion:M,iridescence:U,iridescenceMap:ue,iridescenceThicknessMap:pe,sheen:H,sheenColorMap:he,sheenRoughnessMap:be,specularMap:xe,specularColorMap:je,specularIntensityMap:we,transmission:N,transmissionMap:Pe,thicknessMap:Fe,gradientMap:Ot,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:ot,alphaTest:ut,alphaHash:dt,combine:m.combine,mapUv:re&&g(m.map.channel),aoMapUv:O&&g(m.aoMap.channel),lightMapUv:w&&g(m.lightMap.channel),bumpMapUv:F&&g(m.bumpMap.channel),normalMapUv:Y&&g(m.normalMap.channel),displacementMapUv:L&&g(m.displacementMap.channel),emissiveMapUv:z&&g(m.emissiveMap.channel),metalnessMapUv:E&&g(m.metalnessMap.channel),roughnessMapUv:j&&g(m.roughnessMap.channel),anisotropyMapUv:Z&&g(m.anisotropyMap.channel),clearcoatMapUv:W&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:ee&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(m.sheenRoughnessMap.channel),specularMapUv:xe&&g(m.specularMap.channel),specularColorMapUv:je&&g(m.specularColorMap.channel),specularIntensityMapUv:we&&g(m.specularIntensityMap.channel),transmissionMapUv:Pe&&g(m.transmissionMap.channel),thicknessMapUv:Fe&&g(m.thicknessMap.channel),alphaMapUv:ot&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Y||k),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!b.attributes.uv&&(re||ot),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:C.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:re&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===nt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:qt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&m.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return qi.vertexUv1s=c.has(1),qi.vertexUv2s=c.has(2),qi.vertexUv3s=c.has(3),c.clear(),qi},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)y.push(_),y.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)})(y,m),(function(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.alphaToCoverage&&o.enable(20),_.push(o.mask)})(y,m),y.push(n.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=v[m.type],_;if(y){let x=Ki[y];_=Xf.clone(x.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,y){let _;for(let x=0,C=h.length;x<C;x++){let A=h[x];if(A.cacheKey===y){_=A,++_.usedTimes;break}}return _===void 0&&(_=new s0(n,y,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function l0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function c0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pd(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},n[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||c0),i.length>1&&i.sort(o||Rd),r.length>1&&r.sort(o||Rd)}}}function h0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Pd,n.set(e,[r])):t>=i.length?(r=new Pd,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function u0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ie};break;case"SpotLight":t={position:new B,direction:new B,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new B,halfWidth:new B,halfHeight:new B}}return n[e.id]=t,t}}}function p0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function f0(n){let e=new u0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new B);let r=new B,s=new Re,a=new Re;return{setup:function(o){let l=0,c=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,u=0,p=0,f=0,v=0,g=0,m=0,y=0,_=0,x=0,C=0;o.sort(p0);for(let b=0,T=o.length;b<T;b++){let S=o[b],P=S.color,R=S.intensity,D=S.distance,V=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)l+=P.r*R,c+=P.g*R,h+=P.b*R;else if(S.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(S.sh.coefficients[G],R);C++}else if(S.isDirectionalLight){let G=e.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,J=t.get(S);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=S.shadow.matrix,g++}i.directional[d]=G,d++}else if(S.isSpotLight){let G=e.get(S);G.position.setFromMatrixPosition(S.matrixWorld),G.color.copy(P).multiplyScalar(R),G.distance=D,G.coneCos=Math.cos(S.angle),G.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),G.decay=S.decay,i.spot[p]=G;let X=S.shadow;if(S.map&&(i.spotLightMap[_]=S.map,_++,X.updateMatrices(S),S.castShadow&&x++),i.spotLightMatrix[p]=X.matrix,S.castShadow){let J=t.get(S);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[p]=J,i.spotShadowMap[p]=V,y++}p++}else if(S.isRectAreaLight){let G=e.get(S);G.color.copy(P).multiplyScalar(R),G.halfWidth.set(.5*S.width,0,0),G.halfHeight.set(0,.5*S.height,0),i.rectArea[f]=G,f++}else if(S.isPointLight){let G=e.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),G.distance=S.distance,G.decay=S.decay,S.castShadow){let X=S.shadow,J=t.get(S);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[u]=J,i.pointShadowMap[u]=V,i.pointShadowMatrix[u]=S.shadow.matrix,m++}i.point[u]=G,u++}else if(S.isHemisphereLight){let G=e.get(S);G.skyColor.copy(S.color).multiplyScalar(R),G.groundColor.copy(S.groundColor).multiplyScalar(R),i.hemi[v]=G,v++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let A=i.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===p&&A.rectAreaLength===f&&A.hemiLength===v&&A.numDirectionalShadows===g&&A.numPointShadows===m&&A.numSpotShadows===y&&A.numSpotMaps===_&&A.numLightProbes===C||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=y+_-x,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=C,A.directionalLength=d,A.pointLength=u,A.spotLength=p,A.rectAreaLength=f,A.hemiLength=v,A.numDirectionalShadows=g,A.numPointShadows=m,A.numSpotShadows=y,A.numSpotMaps=_,A.numLightProbes=C,i.version=d0++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let v=0,g=o.length;v<g;v++){let m=o[v];if(m.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),c++}else if(m.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),d++}else if(m.isRectAreaLight){let y=i.rectArea[u];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(m.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(.5*m.width,0,0),y.halfHeight.set(0,.5*m.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),u++}else if(m.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(f),h++}else if(m.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(f),p++}}},state:i}}function Ld(n){let e=new f0(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function m0(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new Ld(n),e.set(t,[s])):i>=r.length?(s=new Ld(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function g0(n,e,t){let i=new ls,r=new de,s=new de,a=new ht,o=new hh({depthPacking:3201}),l=new uh,c={},h=t.maxTextureSize,d={[Fn]:Jt,[Jt]:Fn,2:2},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new rt;f.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let m=this.type;function y(A,b){let T=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,T,u,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,T,p,v,null)}function _(A,b,T,S){let P=null,R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)P=R;else if(P=T.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let D=P.uuid,V=b.uuid,G=c[D];G===void 0&&(G={},c[D]=G);let X=G[V];X===void 0&&(X=P.clone(),G[V]=X,b.addEventListener("dispose",C)),P=X}return P.visible=b.visible,P.wireframe=b.wireframe,P.side=S===xn?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(n.properties.get(P).light=T),P}function x(A,b,T,S,P){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===xn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let D=e.update(A),V=A.material;if(Array.isArray(V)){let G=D.groups;for(let X=0,J=G.length;X<J;X++){let $=G[X],ne=V[$.materialIndex];if(ne&&ne.visible){let oe=_(A,ne,S,P);A.onBeforeShadow(n,A,b,T,D,oe,$),n.renderBufferDirect(T,null,D,oe,A,$),A.onAfterShadow(n,A,b,T,D,oe,$)}}}else if(V.visible){let G=_(A,V,S,P);A.onBeforeShadow(n,A,b,T,D,G,null),n.renderBufferDirect(T,null,D,G,A,null),A.onAfterShadow(n,A,b,T,D,G,null)}}let R=A.children;for(let D=0,V=R.length;D<V;D++)x(R[D],b,T,S,P)}function C(A){A.target.removeEventListener("dispose",C);for(let b in c){let T=c[b],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}this.render=function(A,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(0),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=m!==xn&&this.type===xn,G=m===xn&&this.type!==xn;for(let X=0,J=A.length;X<J;X++){let $=A[X],ne=$.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;r.copy(ne.mapSize);let oe=ne.getFrameExtents();if(r.multiply(oe),s.copy(ne.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,ne.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,ne.mapSize.y=s.y)),ne.map===null||V===!0||G===!0){let K=this.type!==xn?{minFilter:bi,magFilter:bi}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Mn(r.x,r.y,K),ne.map.texture.name=$.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();let ve=ne.getViewportCount();for(let K=0;K<ve;K++){let re=ne.getViewport(K);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),D.viewport(a),ne.updateMatrices($,K),i=ne.getFrustum(),x(b,T,ne.camera,$,this.type)}ne.isPointLightShadow!==!0&&this.type===xn&&y(ne,T),ne.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,P,R)}}function y0(n){let e=new function(){let E=!1,j=new ht,k=null,se=new ht(0,0,0,0);return{setMask:function(M){k===M||E||(n.colorMask(M,M,M,M),k=M)},setLocked:function(M){E=M},setClear:function(M,U,H,N,Z){Z===!0&&(M*=N,U*=N,H*=N),j.set(M,U,H,N),se.equals(j)===!1&&(n.clearColor(M,U,H,N),se.copy(j))},reset:function(){E=!1,k=null,se.set(-1,0,0,0)}}},t=new function(){let E=!1,j=!1,k=null,se=null,M=null;return{setReversed:function(U){j=U},setTest:function(U){U?ce(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(U){k===U||E||(n.depthMask(U),k=U)},setFunc:function(U){if(j&&(U=v0[U]),se!==U){switch(U){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}se=U}},setLocked:function(U){E=U},setClear:function(U){M!==U&&(n.clearDepth(U),M=U)},reset:function(){E=!1,k=null,se=null,M=null}}},i=new function(){let E=!1,j=null,k=null,se=null,M=null,U=null,H=null,N=null,Z=null;return{setTest:function(W){E||(W?ce(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(W){j===W||E||(n.stencilMask(W),j=W)},setFunc:function(W,ee,le){k===W&&se===ee&&M===le||(n.stencilFunc(W,ee,le),k=W,se=ee,M=le)},setOp:function(W,ee,le){U===W&&H===ee&&N===le||(n.stencilOp(W,ee,le),U=W,H=ee,N=le)},setLocked:function(W){E=W},setClear:function(W){Z!==W&&(n.clearStencil(W),Z=W)},reset:function(){E=!1,j=null,k=null,se=null,M=null,U=null,H=null,N=null,Z=null}}},r=new WeakMap,s=new WeakMap,a={},o={},l=new WeakMap,c=[],h=null,d=!1,u=null,p=null,f=null,v=null,g=null,m=null,y=null,_=new Ie(0,0,0),x=0,C=!1,A=null,b=null,T=null,S=null,P=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=V>=2);let X=null,J={},$=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),oe=new ht().fromArray($),ve=new ht().fromArray(ne);function K(E,j,k,se){let M=new Uint8Array(4),U=n.createTexture();n.bindTexture(E,U),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<k;H++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,M):n.texImage2D(j+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,M);return U}let re={};function ce(E){a[E]!==!0&&(n.enable(E),a[E]=!0)}function me(E){a[E]!==!1&&(n.disable(E),a[E]=!1)}re[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),i.setClear(0),ce(n.DEPTH_TEST),t.setFunc(3),Y(!1),L(1),ce(n.CULL_FACE),F(0);let O={[fr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};O[103]=n.MIN,O[104]=n.MAX;let w={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[_c]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[xc]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function F(E,j,k,se,M,U,H,N,Z,W){if(E!==0){if(d===!1&&(ce(n.BLEND),d=!0),E===5)M=M||j,U=U||k,H=H||se,j===p&&M===g||(n.blendEquationSeparate(O[j],O[M]),p=j,g=M),k===f&&se===v&&U===m&&H===y||(n.blendFuncSeparate(w[k],w[se],w[U],w[H]),f=k,v=se,m=U,y=H),N.equals(_)!==!1&&Z===x||(n.blendColor(N.r,N.g,N.b,Z),_.copy(N),x=Z),u=E,C=!1;else if(E!==u||W!==C){if(p===fr&&g===fr||(n.blendEquation(n.FUNC_ADD),p=fr,g=fr),W)switch(E){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}f=null,v=null,m=null,y=null,_.set(0,0,0),x=0,u=E,C=W}}else d===!0&&(me(n.BLEND),d=!1)}function Y(E){A!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),A=E)}function L(E){E!==0?(ce(n.CULL_FACE),E!==b&&(E===1?n.cullFace(n.BACK):E===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),b=E}function z(E,j,k){E?(ce(n.POLYGON_OFFSET_FILL),S===j&&P===k||(n.polygonOffset(j,k),S=j,P=k)):me(n.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:i},enable:ce,disable:me,bindFramebuffer:function(E,j){return o[E]!==j&&(n.bindFramebuffer(E,j),o[E]=j,E===n.DRAW_FRAMEBUFFER&&(o[n.FRAMEBUFFER]=j),E===n.FRAMEBUFFER&&(o[n.DRAW_FRAMEBUFFER]=j),!0)},drawBuffers:function(E,j){let k=c,se=!1;if(E){k=l.get(j),k===void 0&&(k=[],l.set(j,k));let M=E.textures;if(k.length!==M.length||k[0]!==n.COLOR_ATTACHMENT0){for(let U=0,H=M.length;U<H;U++)k[U]=n.COLOR_ATTACHMENT0+U;k.length=M.length,se=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,se=!0);se&&n.drawBuffers(k)},useProgram:function(E){return h!==E&&(n.useProgram(E),h=E,!0)},setBlending:F,setMaterial:function(E,j){E.side===2?me(n.CULL_FACE):ce(n.CULL_FACE);let k=E.side===Jt;j&&(k=!k),Y(k),E.blending===1&&E.transparent===!1?F(0):F(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),t.setFunc(E.depthFunc),t.setTest(E.depthTest),t.setMask(E.depthWrite),e.setMask(E.colorWrite);let se=E.stencilWrite;i.setTest(se),se&&(i.setMask(E.stencilWriteMask),i.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),i.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),z(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Y,setCullFace:L,setLineWidth:function(E){E!==T&&(D&&n.lineWidth(E),T=E)},setPolygonOffset:z,setScissorTest:function(E){E?ce(n.SCISSOR_TEST):me(n.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=n.TEXTURE0+R-1),X!==E&&(n.activeTexture(E),X=E)},bindTexture:function(E,j,k){k===void 0&&(k=X===null?n.TEXTURE0+R-1:X);let se=J[k];se===void 0&&(se={type:void 0,texture:void 0},J[k]=se),se.type===E&&se.texture===j||(X!==k&&(n.activeTexture(k),X=k),n.bindTexture(E,j||re[E]),se.type=E,se.texture=j)},unbindTexture:function(){let E=J[X];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,j){let k=s.get(j);k===void 0&&(k=new WeakMap,s.set(j,k));let se=k.get(E);se===void 0&&(se=n.getUniformBlockIndex(j,E.name),k.set(E,se))},uniformBlockBinding:function(E,j){let k=s.get(j).get(E);r.get(j)!==k&&(n.uniformBlockBinding(j,k,E.__bindingPointIndex),r.set(j,k))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){oe.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),oe.copy(E))},viewport:function(E){ve.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),ve.copy(E))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},X=null,J={},o={},l=new WeakMap,c=[],h=null,d=!1,u=null,p=null,f=null,v=null,g=null,m=null,y=null,_=new Ie(0,0,0),x=0,C=!1,A=null,b=null,T=null,S=null,P=null,oe.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),e.reset(),t.reset(),i.reset()}}}function Id(n,e,t,i){let r=(function(s){switch(s){case bn:case Yd:return{byteLength:1,components:1};case oa:case Zd:case _a:return{byteLength:2,components:1};case Kh:case Qh:return{byteLength:2,components:4};case vr:case Jh:case en:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Kd:case ep:return n*e;case tp:return n*e*2;case eu:case tu:return n*e/r.components*r.byteLength;case ip:case iu:return n*e*2/r.components*r.byteLength;case Qd:return n*e*3/r.components*r.byteLength;case Ni:case nu:return n*e*4/r.components*r.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(n,8)*Math.max(e,8)/2;case Rc:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Co:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case np:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,w){return p?new OffscreenCanvas(O,w):Oo("canvas")}function v(O,w,F){let Y=1,L=me(O);if((L.width>F||L.height>F)&&(Y=F/Math.max(L.width,L.height)),Y<1){if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let z=Math.floor(Y*L.width),E=Math.floor(Y*L.height);d===void 0&&(d=f(z,E));let j=w?f(z,E):d;return j.width=z,j.height=E,j.getContext("2d").drawImage(O,0,0,z,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+z+"x"+E+")."),j}return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),O}return O}function g(O){return O.generateMipmaps&&O.minFilter!==bi&&O.minFilter!==Qi}function m(O){n.generateMipmap(O)}function y(O,w,F,Y,L=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let z=w;if(w===n.RED&&(F===n.FLOAT&&(z=n.R32F),F===n.HALF_FLOAT&&(z=n.R16F),F===n.UNSIGNED_BYTE&&(z=n.R8)),w===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.R8UI),F===n.UNSIGNED_SHORT&&(z=n.R16UI),F===n.UNSIGNED_INT&&(z=n.R32UI),F===n.BYTE&&(z=n.R8I),F===n.SHORT&&(z=n.R16I),F===n.INT&&(z=n.R32I)),w===n.RG&&(F===n.FLOAT&&(z=n.RG32F),F===n.HALF_FLOAT&&(z=n.RG16F),F===n.UNSIGNED_BYTE&&(z=n.RG8)),w===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RG8UI),F===n.UNSIGNED_SHORT&&(z=n.RG16UI),F===n.UNSIGNED_INT&&(z=n.RG32UI),F===n.BYTE&&(z=n.RG8I),F===n.SHORT&&(z=n.RG16I),F===n.INT&&(z=n.RG32I)),w===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RGB8UI),F===n.UNSIGNED_SHORT&&(z=n.RGB16UI),F===n.UNSIGNED_INT&&(z=n.RGB32UI),F===n.BYTE&&(z=n.RGB8I),F===n.SHORT&&(z=n.RGB16I),F===n.INT&&(z=n.RGB32I)),w===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),F===n.UNSIGNED_INT&&(z=n.RGBA32UI),F===n.BYTE&&(z=n.RGBA8I),F===n.SHORT&&(z=n.RGBA16I),F===n.INT&&(z=n.RGBA32I)),w===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),w===n.RGBA){let E=L?Io:Ye.getTransfer(Y);F===n.FLOAT&&(z=n.RGBA32F),F===n.HALF_FLOAT&&(z=n.RGBA16F),F===n.UNSIGNED_BYTE&&(z=E===nt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return z!==n.R16F&&z!==n.R32F&&z!==n.RG16F&&z!==n.RG32F&&z!==n.RGBA16F&&z!==n.RGBA32F||e.get("EXT_color_buffer_float"),z}function _(O,w){let F;return O?w===null||w===vr||w===ns?F=n.DEPTH24_STENCIL8:w===en?F=n.DEPTH32F_STENCIL8:w===oa&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===vr||w===ns?F=n.DEPTH_COMPONENT24:w===en?F=n.DEPTH_COMPONENT32F:w===oa&&(F=n.DEPTH_COMPONENT16),F}function x(O,w){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==bi&&O.minFilter!==Qi?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function C(O){let w=O.target;w.removeEventListener("dispose",C),(function(F){let Y=i.get(F);if(Y.__webglInit===void 0)return;let L=F.source,z=u.get(L);if(z){let E=z[Y.__cacheKey];E.usedTimes--,E.usedTimes===0&&b(F),Object.keys(z).length===0&&u.delete(L)}i.remove(F)})(w),w.isVideoTexture&&h.delete(w)}function A(O){let w=O.target;w.removeEventListener("dispose",A),(function(F){let Y=i.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(Y.__webglFramebuffer[z]))for(let E=0;E<Y.__webglFramebuffer[z].length;E++)n.deleteFramebuffer(Y.__webglFramebuffer[z][E]);else n.deleteFramebuffer(Y.__webglFramebuffer[z]);Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer[z])}else{if(Array.isArray(Y.__webglFramebuffer))for(let z=0;z<Y.__webglFramebuffer.length;z++)n.deleteFramebuffer(Y.__webglFramebuffer[z]);else n.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let z=0;z<Y.__webglColorRenderbuffer.length;z++)Y.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(Y.__webglColorRenderbuffer[z]);Y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}let L=F.textures;for(let z=0,E=L.length;z<E;z++){let j=i.get(L[z]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(L[z])}i.remove(F)})(w)}function b(O){let w=i.get(O);n.deleteTexture(w.__webglTexture);let F=O.source;delete u.get(F)[w.__cacheKey],a.memory.textures--}let T=0;function S(O,w){let F=i.get(O);if(O.isVideoTexture&&(function(Y){let L=a.render.frame;h.get(Y)!==L&&(h.set(Y,L),Y.update())})(O),O.isRenderTargetTexture===!1&&O.version>0&&F.__version!==O.version){let Y=O.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Y.complete!==!1)return void X(F,O,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+w)}let P={[Sc]:n.REPEAT,[aa]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},R={[bi]:n.NEAREST,[Pf]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[Qi]:n.LINEAR,[Bl]:n.LINEAR_MIPMAP_NEAREST,[Jr]:n.LINEAR_MIPMAP_LINEAR},D={512:n.NEVER,519:n.ALWAYS,513:n.LESS,[rp]:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function V(O,w){if(w.type!==en||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Qi&&w.magFilter!==Bl&&w.magFilter!==$a&&w.magFilter!==Jr&&w.minFilter!==Qi&&w.minFilter!==Bl&&w.minFilter!==$a&&w.minFilter!==Jr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,P[w.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,P[w.wrapT]),O!==n.TEXTURE_3D&&O!==n.TEXTURE_2D_ARRAY||n.texParameteri(O,n.TEXTURE_WRAP_R,P[w.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,R[w.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,R[w.minFilter]),w.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,D[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bi||w.minFilter!==$a&&w.minFilter!==Jr||w.type===en&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function G(O,w){let F=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",C));let Y=w.source,L=u.get(Y);L===void 0&&(L={},u.set(Y,L));let z=(function(E){let j=[];return j.push(E.wrapS),j.push(E.wrapT),j.push(E.wrapR||0),j.push(E.magFilter),j.push(E.minFilter),j.push(E.anisotropy),j.push(E.internalFormat),j.push(E.format),j.push(E.type),j.push(E.generateMipmaps),j.push(E.premultiplyAlpha),j.push(E.flipY),j.push(E.unpackAlignment),j.push(E.colorSpace),j.join()})(w);if(z!==O.__cacheKey){L[z]===void 0&&(L[z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),L[z].usedTimes++;let E=L[O.__cacheKey];E!==void 0&&(L[O.__cacheKey].usedTimes--,E.usedTimes===0&&b(w)),O.__cacheKey=z,O.__webglTexture=L[z].texture}return F}function X(O,w,F){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);let L=G(O,w),z=w.source;t.bindTexture(Y,O.__webglTexture,n.TEXTURE0+F);let E=i.get(z);if(z.version!==E.__version||L===!0){t.activeTexture(n.TEXTURE0+F);let j=Ye.getPrimaries(Ye.workingColorSpace),k=w.colorSpace===Zr?null:Ye.getPrimaries(w.colorSpace),se=w.colorSpace===Zr||j===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let M=v(w.image,!1,r.maxTextureSize);M=ce(w,M);let U=s.convert(w.format,w.colorSpace),H=s.convert(w.type),N,Z=y(w.internalFormat,U,H,w.colorSpace,w.isVideoTexture);V(Y,w);let W=w.mipmaps,ee=w.isVideoTexture!==!0,le=E.__version===void 0||L===!0,ue=z.dataReady,pe=x(w,M);if(w.isDepthTexture)Z=_(w.format===rs,w.type),le&&(ee?t.texStorage2D(n.TEXTURE_2D,1,Z,M.width,M.height):t.texImage2D(n.TEXTURE_2D,0,Z,M.width,M.height,0,U,H,null));else if(w.isDataTexture)if(W.length>0){ee&&le&&t.texStorage2D(n.TEXTURE_2D,pe,Z,W[0].width,W[0].height);for(let he=0,be=W.length;he<be;he++)N=W[he],ee?ue&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,N.width,N.height,U,H,N.data):t.texImage2D(n.TEXTURE_2D,he,Z,N.width,N.height,0,U,H,N.data);w.generateMipmaps=!1}else ee?(le&&t.texStorage2D(n.TEXTURE_2D,pe,Z,M.width,M.height),ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,U,H,M.data)):t.texImage2D(n.TEXTURE_2D,0,Z,M.width,M.height,0,U,H,M.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ee&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Z,W[0].width,W[0].height,M.depth);for(let he=0,be=W.length;he<be;he++)if(N=W[he],w.format!==Ni)if(U!==null)if(ee){if(ue)if(w.layerUpdates.size>0){let xe=Id(N.width,N.height,w.format,w.type);for(let je of w.layerUpdates){let we=N.data.subarray(je*xe/N.data.BYTES_PER_ELEMENT,(je+1)*xe/N.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,je,N.width,N.height,1,U,we,0,0)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,N.width,N.height,M.depth,U,N.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Z,N.width,N.height,M.depth,0,N.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,N.width,N.height,M.depth,U,H,N.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Z,N.width,N.height,M.depth,0,U,H,N.data)}else{ee&&le&&t.texStorage2D(n.TEXTURE_2D,pe,Z,W[0].width,W[0].height);for(let he=0,be=W.length;he<be;he++)N=W[he],w.format!==Ni?U!==null?ee?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,N.width,N.height,U,N.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Z,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ue&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,N.width,N.height,U,H,N.data):t.texImage2D(n.TEXTURE_2D,he,Z,N.width,N.height,0,U,H,N.data)}else if(w.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Z,M.width,M.height,M.depth),ue)if(w.layerUpdates.size>0){let he=Id(M.width,M.height,w.format,w.type);for(let be of w.layerUpdates){let xe=M.data.subarray(be*he/M.data.BYTES_PER_ELEMENT,(be+1)*he/M.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,M.width,M.height,1,U,H,xe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,U,H,M.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,M.width,M.height,M.depth,0,U,H,M.data);else if(w.isData3DTexture)ee?(le&&t.texStorage3D(n.TEXTURE_3D,pe,Z,M.width,M.height,M.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,U,H,M.data)):t.texImage3D(n.TEXTURE_3D,0,Z,M.width,M.height,M.depth,0,U,H,M.data);else if(w.isFramebufferTexture){if(le)if(ee)t.texStorage2D(n.TEXTURE_2D,pe,Z,M.width,M.height);else{let he=M.width,be=M.height;for(let xe=0;xe<pe;xe++)t.texImage2D(n.TEXTURE_2D,xe,Z,he,be,0,U,H,null),he>>=1,be>>=1}}else if(W.length>0){if(ee&&le){let he=me(W[0]);t.texStorage2D(n.TEXTURE_2D,pe,Z,he.width,he.height)}for(let he=0,be=W.length;he<be;he++)N=W[he],ee?ue&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,U,H,N):t.texImage2D(n.TEXTURE_2D,he,Z,U,H,N);w.generateMipmaps=!1}else if(ee){if(le){let he=me(M);t.texStorage2D(n.TEXTURE_2D,pe,Z,he.width,he.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,U,H,M)}else t.texImage2D(n.TEXTURE_2D,0,Z,U,H,M);g(w)&&m(Y),E.__version=z.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function J(O,w,F,Y,L,z){let E=s.convert(F.format,F.colorSpace),j=s.convert(F.type),k=y(F.internalFormat,E,j,F.colorSpace);if(!i.get(w).__hasExternalTextures){let se=Math.max(1,w.width>>z),M=Math.max(1,w.height>>z);L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?t.texImage3D(L,z,k,se,M,w.depth,0,E,j,null):t.texImage2D(L,z,k,se,M,0,E,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),re(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,L,i.get(F).__webglTexture,0,K(w)):(L===n.TEXTURE_2D||L>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,L,i.get(F).__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(O,w,F){if(n.bindRenderbuffer(n.RENDERBUFFER,O),w.depthBuffer){let Y=w.depthTexture,L=Y&&Y.isDepthTexture?Y.type:null,z=_(w.stencilBuffer,L),E=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=K(w);re(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,z,w.width,w.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,O)}else{let Y=w.textures;for(let L=0;L<Y.length;L++){let z=Y[L],E=s.convert(z.format,z.colorSpace),j=s.convert(z.type),k=y(z.internalFormat,E,j,z.colorSpace),se=K(w);F&&re(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,k,w.width,w.height):re(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,k,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,k,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(O){let w=i.get(O),F=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){let Y=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let L=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",L)};Y.addEventListener("dispose",L),w.__depthDisposeCallback=L}w.__boundDepthTexture=Y}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(Y,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,Y),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(L.depthTexture).__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),S(L.depthTexture,0);let z=i.get(L.depthTexture).__webglTexture,E=K(L);if(L.depthTexture.format===la)re(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,E):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else{if(L.depthTexture.format!==rs)throw new Error("Unknown depthTexture format");re(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,E):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0)}})(w.__webglFramebuffer,O)}else if(F){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),$(w.__webglDepthbuffer[Y],O,!1);else{let L=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$(w.__webglDepthbuffer,O,!1);else{let Y=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,L)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let oe=[],ve=[];function K(O){return Math.min(r.maxSamples,O.samples)}function re(O){let w=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(O,w){let F=O.colorSpace,Y=O.format,L=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||F!==Hn&&F!==Zr&&(Ye.getTransfer(F)===nt?Y===Ni&&L===bn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}function me(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=function(){let O=T;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),T+=1,O},this.resetTextureUnits=function(){T=0},this.setTexture2D=S,this.setTexture2DArray=function(O,w){let F=i.get(O);O.version>0&&F.__version!==O.version?X(F,O,w):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(O,w){let F=i.get(O);O.version>0&&F.__version!==O.version?X(F,O,w):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(O,w){let F=i.get(O);O.version>0&&F.__version!==O.version?(function(Y,L,z){if(L.image.length!==6)return;let E=G(Y,L),j=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+z);let k=i.get(j);if(j.version!==k.__version||E===!0){t.activeTexture(n.TEXTURE0+z);let se=Ye.getPrimaries(Ye.workingColorSpace),M=L.colorSpace===Zr?null:Ye.getPrimaries(L.colorSpace),U=L.colorSpace===Zr||se===M?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let H=L.isCompressedTexture||L.image[0].isCompressedTexture,N=L.image[0]&&L.image[0].isDataTexture,Z=[];for(let we=0;we<6;we++)Z[we]=H||N?N?L.image[we].image:L.image[we]:v(L.image[we],!0,r.maxCubemapSize),Z[we]=ce(L,Z[we]);let W=Z[0],ee=s.convert(L.format,L.colorSpace),le=s.convert(L.type),ue=y(L.internalFormat,ee,le,L.colorSpace),pe=L.isVideoTexture!==!0,he=k.__version===void 0||E===!0,be=j.dataReady,xe,je=x(L,W);if(V(n.TEXTURE_CUBE_MAP,L),H){pe&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,ue,W.width,W.height);for(let we=0;we<6;we++){xe=Z[we].mipmaps;for(let Pe=0;Pe<xe.length;Pe++){let Fe=xe[Pe];L.format!==Ni?ee!==null?pe?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe,0,0,Fe.width,Fe.height,ee,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe,ue,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe,0,0,Fe.width,Fe.height,ee,le,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe,ue,Fe.width,Fe.height,0,ee,le,Fe.data)}}}else{if(xe=L.mipmaps,pe&&he){xe.length>0&&je++;let we=me(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,ue,we.width,we.height)}for(let we=0;we<6;we++)if(N){pe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Z[we].width,Z[we].height,ee,le,Z[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ue,Z[we].width,Z[we].height,0,ee,le,Z[we].data);for(let Pe=0;Pe<xe.length;Pe++){let Fe=xe[Pe].image[we].image;pe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe+1,0,0,Fe.width,Fe.height,ee,le,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe+1,ue,Fe.width,Fe.height,0,ee,le,Fe.data)}}else{pe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ee,le,Z[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ue,ee,le,Z[we]);for(let Pe=0;Pe<xe.length;Pe++){let Fe=xe[Pe];pe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe+1,0,0,ee,le,Fe.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe+1,ue,ee,le,Fe.image[we])}}}g(L)&&m(n.TEXTURE_CUBE_MAP),k.__version=j.version,L.onUpdate&&L.onUpdate(L)}Y.__version=L.version})(F,O,w):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(O,w,F){let Y=i.get(O);w!==void 0&&J(Y.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ne(O)},this.setupRenderTarget=function(O){let w=O.texture,F=i.get(O),Y=i.get(w);O.addEventListener("dispose",A);let L=O.textures,z=O.isWebGLCubeRenderTarget===!0,E=L.length>1;if(E||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,a.memory.textures++),z){F.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[j]=[];for(let k=0;k<w.mipmaps.length;k++)F.__webglFramebuffer[j][k]=n.createFramebuffer()}else F.__webglFramebuffer[j]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)F.__webglFramebuffer[j]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(E)for(let j=0,k=L.length;j<k;j++){let se=i.get(L[j]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&re(O)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let j=0;j<L.length;j++){let k=L[j];F.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[j]);let se=s.convert(k.format,k.colorSpace),M=s.convert(k.type),U=y(k.internalFormat,se,M,k.colorSpace,O.isXRRenderTarget===!0),H=K(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,U,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,F.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),$(F.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),V(n.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)J(F.__webglFramebuffer[j][k],O,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,k);else J(F.__webglFramebuffer[j],O,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);g(w)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(E){for(let j=0,k=L.length;j<k;j++){let se=L[j],M=i.get(se);t.bindTexture(n.TEXTURE_2D,M.__webglTexture),V(n.TEXTURE_2D,se),J(F.__webglFramebuffer,O,se,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,0),g(se)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(j=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,Y.__webglTexture),V(j,w),w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)J(F.__webglFramebuffer[k],O,w,n.COLOR_ATTACHMENT0,j,k);else J(F.__webglFramebuffer,O,w,n.COLOR_ATTACHMENT0,j,0);g(w)&&m(j),t.unbindTexture()}O.depthBuffer&&ne(O)},this.updateRenderTargetMipmap=function(O){let w=O.textures;for(let F=0,Y=w.length;F<Y;F++){let L=w[F];if(g(L)){let z=O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,E=i.get(L).__webglTexture;t.bindTexture(z,E),m(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(O){if(O.samples>0){if(re(O)===!1){let w=O.textures,F=O.width,Y=O.height,L=n.COLOR_BUFFER_BIT,z=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=i.get(O),j=w.length>1;if(j)for(let k=0;k<w.length;k++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let k=0;k<w.length;k++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(L|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(L|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,E.__webglColorRenderbuffer[k]);let se=i.get(w[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,F,Y,0,0,F,Y,L,n.NEAREST),l===!0&&(oe.length=0,ve.length=0,oe.push(n.COLOR_ATTACHMENT0+k),O.depthBuffer&&O.resolveDepthBuffer===!1&&(oe.push(z),ve.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let k=0;k<w.length;k++){t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,E.__webglColorRenderbuffer[k]);let se=i.get(w[k]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let w=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=J,this.useMultisampledRTT=re}function x0(n,e){return{convert:function(t,i=""){let r,s=Ye.getTransfer(i);if(t===bn)return n.UNSIGNED_BYTE;if(t===Kh)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Qh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Yd)return n.BYTE;if(t===Zd)return n.SHORT;if(t===oa)return n.UNSIGNED_SHORT;if(t===Jh)return n.INT;if(t===vr)return n.UNSIGNED_INT;if(t===en)return n.FLOAT;if(t===_a)return n.HALF_FLOAT;if(t===Kd)return n.ALPHA;if(t===Qd)return n.RGB;if(t===Ni)return n.RGBA;if(t===ep)return n.LUMINANCE;if(t===tp)return n.LUMINANCE_ALPHA;if(t===la)return n.DEPTH_COMPONENT;if(t===rs)return n.DEPTH_STENCIL;if(t===eu)return n.RED;if(t===tu)return n.RED_INTEGER;if(t===ip)return n.RG;if(t===iu)return n.RG_INTEGER;if(t===nu)return n.RGBA_INTEGER;if(t===wo||t===To||t===Eo||t===Ao)if(s===nt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Tc||t===Ec||t===Ac||t===Cc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Rc||t===Pc||t===Lc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Rc||t===Pc)return s===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Lc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ic||t===Dc||t===Uc||t===Nc||t===Oc||t===Bc||t===Fc||t===kc||t===zc||t===Hc||t===Vc||t===Gc||t===Wc||t===jc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Ic)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Dc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Nc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Oc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Bc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Fc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===kc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===zc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Hc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Vc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Gc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Wc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===jc)return s===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Co||t===Xc||t===qc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Co)return s===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===np||t===$c||t===Yc||t===Zc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(t===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ns?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}function S0(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Jt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Jt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,dr.copy(l),dr.x*=-1,dr.y*=-1,dr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),r.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(dr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,op(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function w0(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let v=d.value,g=u+"_"+p;if(f[g]===void 0)return f[g]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let m=f[g];if(typeof v=="number"||typeof v=="boolean"){if(m!==v)return f[g]=v,!0}else if(m.equals(v)===!1)return m.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(g){let m=g.uniforms,y=0,_=16;for(let C=0,A=m.length;C<A;C++){let b=Array.isArray(m[C])?m[C]:[m[C]];for(let T=0,S=b.length;T<S;T++){let P=b[T],R=Array.isArray(P.value)?P.value:[P.value];for(let D=0,V=R.length;D<V;D++){let G=c(R[D]),X=y%_,J=X%G.boundary,$=X+J;y+=J,$!==0&&_-$<G.storage&&(y+=_-$),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=G.storage}}}let x=y%_;x>0&&(y+=_-x),g.__size=y,g.__cache={}})(d),p=(function(g){let m=(function(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=m;let y=n.createBuffer(),_=g.__size,x=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,y),y})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let v=e.render.frame;s[d.id]!==v&&((function(g){let m=r[g.id],y=g.uniforms,_=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let x=0,C=y.length;x<C;x++){let A=Array.isArray(y[x])?y[x]:[y[x]];for(let b=0,T=A.length;b<T;b++){let S=A[b];if(l(S,x,b,_)===!0){let P=S.__offset,R=Array.isArray(S.value)?S.value:[S.value],D=0;for(let V=0;V<R.length;V++){let G=R[V],X=c(G);typeof G=="number"||typeof G=="boolean"?(S.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,P+D,S.__data)):G.isMatrix3?(S.__data[0]=G.elements[0],S.__data[1]=G.elements[1],S.__data[2]=G.elements[2],S.__data[3]=0,S.__data[4]=G.elements[3],S.__data[5]=G.elements[4],S.__data[6]=G.elements[5],S.__data[7]=0,S.__data[8]=G.elements[6],S.__data[9]=G.elements[7],S.__data[10]=G.elements[8],S.__data[11]=0):(G.toArray(S.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),s[d.id]=v)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);a=[],r={},s={}}}}function au(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}function Nd(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function ra(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function sa(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}function Od(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Bd(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Bd(s,n[s],n[s+1],a);return a&&hl(a,a.next)&&(ga(a),a=a.next),a}function br(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!hl(i,i.next)&&ft(i.prev,i,i.next)!==0)i=i.next;else{if(ga(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function fa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=Eh(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let g,m,y,_,x,C,A,b,T=1;do{for(m=v,v=null,x=null,C=0;m;){for(C++,y=m,A=0,g=0;g<T&&(A++,y=y.nextZ,y);g++);for(b=T;A>0||b>0&&y;)A!==0&&(b===0||!y||m.z<=y.z)?(_=m,m=m.nextZ,A--):(_=y,y=y.nextZ,b--),x?x.nextZ=_:v=_,_.prevZ=x,x=_;m=y}x.nextZ=null,T*=2}while(C>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?C0(n,i,r,s):A0(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),ga(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?fa(n=R0(br(n),e,t),e,t,i,r,s,2):a===2&&P0(n,e,t,i,r,s):fa(br(n),e,t,i,r,s,1);break}}function A0(n){let e=n.prev,t=n,i=n.next;if(ft(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Kr(r,o,s,l,a,c,f.x,f.y)&&ft(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function C0(n,e,t,i){let r=n.prev,s=n,a=n.next;if(ft(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=Eh(p,f,e,t,i),y=Eh(v,g,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=g&&_!==r&&_!==a&&Kr(o,h,l,d,c,u,_.x,_.y)&&ft(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=f&&x.y<=g&&x!==r&&x!==a&&Kr(o,h,l,d,c,u,x.x,x.y)&&ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=g&&_!==r&&_!==a&&Kr(o,h,l,d,c,u,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=g&&x!==r&&x!==a&&Kr(o,h,l,d,c,u,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function R0(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!hl(r,s)&&pp(r,i,i.next,s)&&ma(r,s)&&ma(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ga(i),ga(i.next),i=n=s),i=i.next}while(i!==n);return br(i)}function P0(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N0(a,o)){let l=fp(a,o);return a=br(a,a.next),l=br(l,l.next),fa(a,e,t,i,r,s,0),void fa(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function L0(n,e){return n.x-e.x}function I0(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let g=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(g<=c&&g>l&&(l=g,a=o.x<o.next.x?o:o.next,g===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Kr(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),ma(o,r)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&D0(a,o)))&&(a=o,v=f)),o=o.next;while(o!==d);return a})(n,e);if(!t)return e;let i=fp(t,n);return br(i,i.next),br(t,t.next)}function D0(n,e){return ft(n.prev,n,e.prev)<0&&ft(e.next,n,n.next)<0}function Eh(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function U0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Kr(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function N0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&pp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(ma(n,e)&&ma(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(ft(n.prev,n,e.prev)||ft(n,e.prev,e))||hl(n,e)&&ft(n.prev,n,n.next)>0&&ft(e.prev,e,e.next)>0)}function ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function hl(n,e){return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){let r=Mo(ft(n,e,t)),s=Mo(ft(n,e,i)),a=Mo(ft(t,i,n)),o=Mo(ft(t,i,e));return r!==s&&a!==o||!(r!==0||!bo(n,t,e))||!(s!==0||!bo(n,i,e))||!(a!==0||!bo(t,n,i))||!(o!==0||!bo(t,e,i))}function bo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mo(n){return n>0?1:n<0?-1:0}function ma(n,e){return ft(n.prev,n,n.next)<0?ft(n,e,n.next)>=0&&ft(n,n.prev,e)>=0:ft(n,e,n.prev)<0||ft(n,n.next,e)<0}function fp(n,e){let t=new Ah(n.i,n.x,n.y),i=new Ah(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Bd(n,e,t,i){let r=new Ah(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ga(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ah(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function zd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}function So(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function B0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wd(n,e){return n.distance-e.distance}function Yh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Yh(s[a],e,t,!0)}}var jd,xf,xn,Fn,Jt,Xd,qd,fr,_c,xc,Zh,bf,Mf,Bn,Sf,wf,Tf,Ef,Af,Cf,Rf,$d,ts,is,bc,Mc,ol,Sc,aa,wc,bi,Pf,$a,Qi,Bl,Jr,bn,Yd,Zd,oa,Jh,vr,en,_a,Kh,Qh,ns,Jd,Kd,Qd,Ni,ep,tp,la,rs,eu,tu,ip,iu,nu,wo,To,Eo,Ao,Tc,Ec,Ac,Cc,Rc,Pc,Lc,Ic,Dc,Uc,Nc,Oc,Bc,Fc,kc,zc,Hc,Vc,Gc,Wc,jc,Co,Xc,qc,np,$c,Yc,Zc,Lo,Jc,Fl,Vu,Gu,Wu,Zr,Zt,Hn,ru,ll,Io,nt,Do,Uo,Or,rp,ju,Xu,ss,No,kn,Bt,Ro,Kc,de,Be,zl,qu,$u,Yu,$s,Df,Ye,Br,Qc,Uf,Bo,Nf,Kt,ht,eh,Mn,Fo,th,tn,B,Gl,Zu,Fi,mn,Ii,Ya,Fr,kr,zr,Pn,Ln,or,Ys,Za,Ja,lr,Of,Zs,jl,ki,gn,Xl,Ka,In,ql,Qa,$l,yr,Re,Hr,Di,Bf,Ff,Dn,eo,ni,Ju,Ku,li,ca,kf,Qu,Vr,vn,to,Js,zf,Hf,ed,td,id,nd,Vf,Gr,Yl,Dt,Ui,yn,Zl,_n,Wr,jr,rd,Jl,Kl,Ql,ec,tc,ic,On,ap,Un,io,Ie,Ft,Gf,zn,ci,Yg,Mt,no,oi,ko,zo,Ae,jf,xi,rc,Xr,ri,Ks,Ct,rt,sd,cr,ro,ad,so,ao,oo,sc,lo,od,co,vt,as,Xf,nn,ha,Nn,ld,cd,It,qr,ih,Ho,nh,ac,qf,$f,si,hr,uo,ls,_r,Oe,_e,Ki,po,ur,Zf,Vo,hd,Qs,oc,ud,lc,cc,hc,uc,pr,$r,dd,Go,Wo,cp,gd,hp,up,dp,vd,yd,_d,xd,bd,rh,sh,ah,dc,es,Ym,Zm,mo,e0,t0,n0,a0,lh,ch,d0,hh,uh,v0,dh,ai,b0,na,ph,fh,dr,M0,jo,Xo,Zg,Jg,Kg,Qg,e1,t1,i1,n1,r1,s1,a1,o1,l1,c1,h1,u1,d1,p1,f1,m1,g1,v1,y1,_1,mh,x1,b1,qo,Yr,Dd,go,Ud,T0,ta,ia,$o,gh,M1,S1,w1,T1,E1,A1,C1,R1,P1,L1,I1,D1,U1,N1,O1,B1,F1,k1,z1,H1,V1,G1,W1,j1,X1,q1,cs,Mi,ua,vh,vo,pc,fc,mc,yh,Yo,_h,Zo,xh,Jo,Ko,Qo,el,bh,da,tl,Mh,pa,hs,Sh,xr,wh,yo,_o,gc,xo,Th,il,E0,Oi,Ch,O0,Rh,Ph,va,Lh,Ih,Dh,Uh,Nh,Oh,Bh,$1,nl,ya,us,Fh,kh,zh,Bi,mr,Hh,Vh,Gh,rl,gr,Wh,jh,F0,Xh,sl,al,vc,Hd,Vd,qh,Y1,Z1,J1,$h,ds,K1,Q1,ev,tv,iv,nv,rv,sv,av,ov,lv,ou,k0,yc,z0,H0,V0,ct,cv,Gd,ps,hv,uv,dv,pv,fv,mv,gv,vv,yv,_v,xv,bv,Mv,Sv,wv,Tv,Ev,gs=Ga(()=>{jd=1,xf=2,xn=3,Fn=0,Jt=1,Xd=2,qd=2,fr=100,_c=204,xc=205,Zh=0,bf=1,Mf=2,Bn=0,Sf=1,wf=2,Tf=3,Ef=4,Af=5,Cf=6,Rf=7,$d=300,ts=301,is=302,bc=303,Mc=304,ol=306,Sc=1e3,aa=1001,wc=1002,bi=1003,Pf=1004,$a=1005,Qi=1006,Bl=1007,Jr=1008,bn=1009,Yd=1010,Zd=1011,oa=1012,Jh=1013,vr=1014,en=1015,_a=1016,Kh=1017,Qh=1018,ns=1020,Jd=35902,Kd=1021,Qd=1022,Ni=1023,ep=1024,tp=1025,la=1026,rs=1027,eu=1028,tu=1029,ip=1030,iu=1031,nu=1033,wo=33776,To=33777,Eo=33778,Ao=33779,Tc=35840,Ec=35841,Ac=35842,Cc=35843,Rc=36196,Pc=37492,Lc=37496,Ic=37808,Dc=37809,Uc=37810,Nc=37811,Oc=37812,Bc=37813,Fc=37814,kc=37815,zc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,jc=37821,Co=36492,Xc=36494,qc=36495,np=36283,$c=36284,Yc=36285,Zc=36286,Lo=2300,Jc=2301,Fl=2302,Vu=2400,Gu=2401,Wu=2402,Zr="",Zt="srgb",Hn="srgb-linear",ru="display-p3",ll="display-p3-linear",Io="linear",nt="srgb",Do="rec709",Uo="p3",Or=7680,rp=515,ju=35044,Xu="300 es",ss=2e3,No=2001,kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ro=Math.PI/180,Kc=180/Math.PI;de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],v=r[0],g=r[3],m=r[6],y=r[1],_=r[4],x=r[7],C=r[2],A=r[5],b=r[8];return s[0]=a*v+o*y+l*C,s[3]=a*g+o*_+l*A,s[6]=a*m+o*x+l*b,s[1]=c*v+h*y+d*C,s[4]=c*g+h*_+d*A,s[7]=c*m+h*x+d*b,s[2]=u*v+p*y+f*C,s[5]=u*g+p*_+f*A,s[8]=u*m+p*x+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=u*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zl.makeScale(e,t)),this}rotate(e){return this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Be;qu={};$u=new Be().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yu=new Be().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$s={[Hn]:{transfer:Io,primaries:Do,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Zt]:{transfer:nt,primaries:Do,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ll]:{transfer:Io,primaries:Uo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Yu),fromReference:n=>n.applyMatrix3($u)},[ru]:{transfer:nt,primaries:Uo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Yu),fromReference:n=>n.applyMatrix3($u).convertLinearToSRGB()}},Df=new Set([Hn,ll]),Ye={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Df.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=$s[e].toReference;return(0,$s[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return $s[n].primaries},getTransfer:function(n){return n===Zr?Io:$s[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray($s[e].luminanceCoefficients)}};Qc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Br===void 0&&(Br=Oo("canvas")),Br.width=e.width,Br.height=e.height;let i=Br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Qr(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Qr(t[i]/255)):t[i]=Qr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uf=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Vl(r[a].image)):s.push(Vl(r[a]))}else s=Vl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Nf=0,Kt=class n extends kn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=Ni,l=bn,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=fs(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sc:e.x=e.x-Math.floor(e.x);break;case aa:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Sc:e.y=e.y-Math.floor(e.y);break;case aa:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=$d,Kt.DEFAULT_ANISOTROPY=1;ht=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,C=(m+1)/2,A=(h+u)/4,b=(d+v)/4,T=(f+g)/4;return _>x&&_>C?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=b/i):x>C?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=T/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=b/s,r=T/s),this.set(i,r,s,t),this}let y=Math.sqrt((g-f)*(g-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends kn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Kt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends eh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fo=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},th=class extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==f){let g=1-o,m=l*u+c*p+h*f+d*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),A=Math.atan2(C,m*y);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C}let x=o*y;if(l=l*g+u*x,c=c*g+p*x,h=h*g+f*x,d=d*g+v*x,g===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new B,Zu=new tn,Fi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(s,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Za.subVectors(this.max,Ys),Fr.subVectors(e.a,Ys),kr.subVectors(e.b,Ys),zr.subVectors(e.c,Ys),Pn.subVectors(kr,Fr),Ln.subVectors(zr,kr),or.subVectors(Fr,zr);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-or.z,or.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,or.z,0,-or.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-or.y,or.x,0];return!!Wl(t,Fr,kr,zr,Za)&&(t=[1,0,0,0,1,0,0,0,1],!!Wl(t,Fr,kr,zr,Za)&&(Ja.crossVectors(Pn,Ln),t=[Ja.x,Ja.y,Ja.z],Wl(t,Fr,kr,zr,Za)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ii).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mn=[new B,new B,new B,new B,new B,new B,new B,new B],Ii=new B,Ya=new Fi,Fr=new B,kr=new B,zr=new B,Pn=new B,Ln=new B,or=new B,Ys=new B,Za=new B,Ja=new B,lr=new B;Of=new Fi,Zs=new B,jl=new B,ki=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Of.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Zs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(jl)),this.expandByPoint(Zs.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new B,Xl=new B,Ka=new B,In=new B,ql=new B,Qa=new B,$l=new B,yr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xl.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Xl);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ka),o=In.dot(this.direction),l=-In.dot(Ka),c=In.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Xl).addScaledVector(Ka,u),p}intersectSphere(e,t){gn.subVectors(e.center,this.origin);let i=gn.dot(this.direction),r=gn.dot(gn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,r,s){ql.subVectors(t,e),Qa.subVectors(i,e),$l.crossVectors(ql,Qa);let a,o=this.direction.dot($l);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}In.subVectors(this.origin,e);let l=a*this.direction.dot(Qa.crossVectors(In,Qa));if(l<0)return null;let c=a*this.direction.dot(ql.cross(In));if(c<0||l+c>o)return null;let h=-a*In.dot($l);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(e,t,i,r,s,a,o,l,c,h,d,u,p,f,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,v,g)}set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),s=1/Hr.setFromMatrixColumn(e,1).length(),a=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,Ff)}lookAt(e,t,i){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Dn.crossVectors(i,ni),Dn.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Dn.crossVectors(i,ni)),Dn.normalize(),eo.crossVectors(ni,Dn),r[0]=Dn.x,r[4]=eo.x,r[8]=ni.x,r[1]=Dn.y,r[5]=eo.y,r[9]=ni.y,r[2]=Dn.z,r[6]=eo.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],v=i[6],g=i[10],m=i[14],y=i[3],_=i[7],x=i[11],C=i[15],A=r[0],b=r[4],T=r[8],S=r[12],P=r[1],R=r[5],D=r[9],V=r[13],G=r[2],X=r[6],J=r[10],$=r[14],ne=r[3],oe=r[7],ve=r[11],K=r[15];return s[0]=a*A+o*P+l*G+c*ne,s[4]=a*b+o*R+l*X+c*oe,s[8]=a*T+o*D+l*J+c*ve,s[12]=a*S+o*V+l*$+c*K,s[1]=h*A+d*P+u*G+p*ne,s[5]=h*b+d*R+u*X+p*oe,s[9]=h*T+d*D+u*J+p*ve,s[13]=h*S+d*V+u*$+p*K,s[2]=f*A+v*P+g*G+m*ne,s[6]=f*b+v*R+g*X+m*oe,s[10]=f*T+v*D+g*J+m*ve,s[14]=f*S+v*V+g*$+m*K,s[3]=y*A+_*P+x*G+C*ne,s[7]=y*b+_*R+x*X+C*oe,s[11]=y*T+_*D+x*J+C*ve,s[15]=y*S+_*V+x*$+C*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*u+i*c*u+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],g=e[14],m=e[15],y=d*g*c-v*u*c+v*l*p-o*g*p-d*l*m+o*u*m,_=f*u*c-h*g*c-f*l*p+a*g*p+h*l*m-a*u*m,x=h*v*c-f*d*c+f*o*p-a*v*p-h*o*m+a*d*m,C=f*d*l-h*v*l-f*o*u+a*v*u+h*o*g-a*d*g,A=t*y+i*_+r*x+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=y*b,e[1]=(v*u*s-d*g*s-v*r*p+i*g*p+d*r*m-i*u*m)*b,e[2]=(o*g*s-v*l*s+v*r*c-i*g*c-o*r*m+i*l*m)*b,e[3]=(d*l*s-o*u*s-d*r*c+i*u*c+o*r*p-i*l*p)*b,e[4]=_*b,e[5]=(h*g*s-f*u*s+f*r*p-t*g*p-h*r*m+t*u*m)*b,e[6]=(f*l*s-a*g*s-f*r*c+t*g*c+a*r*m-t*l*m)*b,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*b,e[8]=x*b,e[9]=(f*d*s-h*v*s-f*i*p+t*v*p+h*i*m-t*d*m)*b,e[10]=(a*v*s-f*o*s+f*i*c-t*v*c-a*i*m+t*o*m)*b,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*b,e[12]=C*b,e[13]=(h*v*r-f*d*r+f*i*u-t*v*u-h*i*g+t*d*g)*b,e[14]=(f*o*r-a*v*r-f*i*l+t*v*l+a*i*g-t*o*g)*b,e[15]=(a*d*r-h*o*r+h*i*l-t*d*l-a*i*u+t*o*u)*b,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,v=a*h,g=a*d,m=o*d,y=l*c,_=l*h,x=l*d,C=i.x,A=i.y,b=i.z;return r[0]=(1-(v+m))*C,r[1]=(p+x)*C,r[2]=(f-_)*C,r[3]=0,r[4]=(p-x)*A,r[5]=(1-(u+m))*A,r[6]=(g+y)*A,r[7]=0,r[8]=(f+_)*b,r[9]=(g-y)*b,r[10]=(1-(u+v))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Hr.set(r[0],r[1],r[2]).length(),a=Hr.set(r[4],r[5],r[6]).length(),o=Hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Di.copy(this);let l=1/s,c=1/a,h=1/o;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=c,Di.elements[5]*=c,Di.elements[6]*=c,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,t.setFromRotationMatrix(Di),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,f;if(o===ss)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==No)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),d=1/(a-s),u=(t+e)*c,p=(i+r)*h,f,v;if(o===ss)f=(a+s)*d,v=-2*d;else{if(o!==No)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hr=new B,Di=new Re,Bf=new B(0,0,0),Ff=new B(1,1,1),Dn=new B,eo=new B,ni=new B,Ju=new Re,Ku=new tn,li=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},kf=0,Qu=new B,Vr=new tn,vn=new Re,to=new B,Js=new B,zf=new B,Hf=new tn,ed=new B(1,0,0),td=new B(0,1,0),id=new B(0,0,1),nd={type:"added"},Vf={type:"removed"},Gr={type:"childadded",child:null},Yl={type:"childremoved",child:null},Dt=class n extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new li,i=new tn,r=new B(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new Be}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Js,to,this.up):vn.lookAt(to,Js,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(vn),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vf),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,zf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Dt.DEFAULT_UP=new B(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ui=new B,yn=new B,Zl=new B,_n=new B,Wr=new B,jr=new B,rd=new B,Jl=new B,Kl=new B,Ql=new B,ec=new ht,tc=new ht,ic=new ht,On=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ui.subVectors(e,t),r.cross(Ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ui.subVectors(r,t),yn.subVectors(i,t),Zl.subVectors(e,t);let a=Ui.dot(Ui),o=Ui.dot(yn),l=Ui.dot(Zl),c=yn.dot(yn),h=yn.dot(Zl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,_n)!==null&&_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ec.setScalar(0),tc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ec,s.x),a.addScaledVector(tc,s.y),a.addScaledVector(ic,s.z),a}static isFrontFacing(e,t,i,r){return Ui.subVectors(i,t),yn.subVectors(e,t),Ui.cross(yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),.5*Ui.cross(yn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Wr.subVectors(r,i),jr.subVectors(s,i),Jl.subVectors(e,i);let l=Wr.dot(Jl),c=jr.dot(Jl);if(l<=0&&c<=0)return t.copy(i);Kl.subVectors(e,r);let h=Wr.dot(Kl),d=jr.dot(Kl);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Wr,a);Ql.subVectors(e,s);let p=Wr.dot(Ql),f=jr.dot(Ql);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(jr,o);let g=h*f-p*d;if(g<=0&&d-h>=0&&p-f>=0)return rd.subVectors(s,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(rd,o);let m=1/(g+v+u);return a=v*m,o=u*m,t.copy(i).addScaledVector(Wr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},io={h:0,s:0,l:0};Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=Lf(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=nc(a,s,e+1/3),this.g=nc(a,s,e),this.b=nc(a,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}copyLinearToSRGB(e){return this.r=Hl(e.r),this.g=Hl(e.g),this.b=Hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Ye.fromWorkingColorSpace(Ft.copy(this),e),65536*Math.round(Lt(255*Ft.r,0,255))+256*Math.round(Lt(255*Ft.g,0,255))+Math.round(Lt(255*Ft.b,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Ft.copy(this),t);let i=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Zt){Ye.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,r=Ft.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(io);let i=kl(Un.h,io.h,t),r=kl(Un.s,io.s,t),s=kl(Un.l,io.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Ie;Ie.NAMES=ap;Gf=0,zn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=1,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=xc,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_c&&(i.blendSrc=this.blendSrc),this.blendDst!==xc&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ci=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yg=Wf();Mt=new B,no=new de,oi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),i=Yt(i,this.array),r=Yt(r,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ju&&(e.usage=this.usage),e}},ko=class extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},zo=class extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ae=class extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},jf=0,xi=new Re,rc=new Dt,Xr=new B,ri=new Fi,Ks=new Fi,Ct=new B,rt=class n extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?zo:ko)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ae(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new B,1/0);if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(ri.min,Ks.min),ri.expandByPoint(Ct),Ct.addVectors(ri.max,Ks.max),ri.expandByPoint(Ct)):(ri.expandByPoint(Ks.min),ri.expandByPoint(Ks.max))}ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ct));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ct.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(e,c),Ct.add(Xr)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new B,l[T]=new B;let c=new B,h=new B,d=new B,u=new de,p=new de,f=new de,v=new B,g=new B;function m(T,S,P){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,P),u.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),f.fromBufferAttribute(s,P),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let R=1/(p.x*f.y-f.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(R),o[T].add(v),o[S].add(v),o[P].add(v),l[T].add(g),l[S].add(g),l[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,S=y.length;T<S;++T){let P=y[T],R=P.start;for(let D=R,V=R+P.count;D<V;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new B,x=new B,C=new B,A=new B;function b(T){C.fromBufferAttribute(r,T),A.copy(C);let S=o[T];_.copy(S),_.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(A,S);let P=x.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,P)}for(let T=0,S=y.length;T<S;++T){let P=y[T],R=P.start;for(let D=R,V=R+P.count;D<V;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oi(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,g=l.length;v<g;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let m=0;m<h;m++)u[f++]=c[p++]}return new oi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new Re,cr=new yr,ro=new ki,ad=new B,so=new B,ao=new B,oo=new B,sc=new B,lo=new B,od=new B,co=new B,vt=class extends Dt{constructor(e=new rt,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(sc.fromBufferAttribute(d,e),a?lo.addScaledVector(sc,h):lo.addScaledVector(sc.sub(t),h))}t.add(lo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),cr.copy(e.ray).recast(e.near),ro.containsPoint(cr.origin)===!1&&(cr.intersectSphere(ro,ad)===null||cr.origin.distanceToSquared(ad)>(e.far-e.near)**2))return;sd.copy(s).invert(),cr.copy(e.ray).applyMatrix4(sd),i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,cr)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let g=u[f],m=a[g.materialIndex];for(let y=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));y<_;y+=3)r=ho(this,m,e,i,c,h,d,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=ho(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let g=u[f],m=a[g.materialIndex];for(let y=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));y<_;y+=3)r=ho(this,m,e,i,c,h,d,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)r=ho(this,a,e,i,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};as=class n extends rt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(v,g,m,y,_,x,C,A,b,T,S){let P=x/b,R=C/T,D=x/2,V=C/2,G=A/2,X=b+1,J=T+1,$=0,ne=0,oe=new B;for(let ve=0;ve<J;ve++){let K=ve*R-V;for(let re=0;re<X;re++){let ce=re*P-D;oe[v]=ce*y,oe[g]=K*_,oe[m]=G,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[m]=A>0?1:-1,h.push(oe.x,oe.y,oe.z),d.push(re/b),d.push(1-ve/T),$+=1}}for(let ve=0;ve<T;ve++)for(let K=0;K<b;K++){let re=u+K+X*ve,ce=u+K+X*(ve+1),me=u+(K+1)+X*(ve+1),O=u+(K+1)+X*ve;l.push(re,ce,O),l.push(ce,me,O),ne+=6}o.addGroup(p,ne,S),p+=ne,u+=$}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Xf={clone:os,merge:Wt},nn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ha=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new B,ld=new de,cd=new de,It=class extends ha{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Kc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ro*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Kc*Math.atan(Math.tan(.5*Ro*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ro*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,ih=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(qr,1,e,t);r.layers=this.layers,this.add(r);let s=new It(qr,1,e,t);s.layers=this.layers,this.add(s);let a=new It(qr,1,e,t);a.layers=this.layers,this.add(a);let o=new It(qr,1,e,t);o.layers=this.layers,this.add(o);let l=new It(qr,1,e,t);l.layers=this.layers,this.add(l);let c=new It(qr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ss)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==No)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Ho=class extends Kt{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ts,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nh=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ho(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new as(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:0});s.uniforms.tEquirect.value=t;let a=new vt(r,s),o=t.minFilter;return t.minFilter===Jr&&(t.minFilter=Qi),new ih(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},ac=new B,qf=new B,$f=new Be,si=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ac.subVectors(i,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ac),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$f.getNormalMatrix(e),r=this.coplanarPoint(ac).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new ki,uo=new B,ls=class{constructor(e=new si,t=new si,i=new si,r=new si,s=new si,a=new si){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],f=r[9],v=r[10],g=r[11],m=r[12],y=r[13],_=r[14],x=r[15];if(i[0].setComponents(l-s,u-c,g-p,x-m).normalize(),i[1].setComponents(l+s,u+c,g+p,x+m).normalize(),i[2].setComponents(l+a,u+h,g+f,x+y).normalize(),i[3].setComponents(l-a,u-h,g-f,x-y).normalize(),i[4].setComponents(l-o,u-d,g-v,x-_).normalize(),t===ss)i[5].setComponents(l+o,u+d,g+v,x+_).normalize();else{if(t!==No)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(uo.x=r.normal.x>0?e.max.x:e.min.x,uo.y=r.normal.y>0?e.max.y:e.min.y,uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};_r=class n extends rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let _=0;_<c;_++){let x=_*d-s;f.push(x,-y,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,x=y+c*(m+1),C=y+1+c*(m+1),A=y+1+c*m;p.push(_,x,A),p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},_e={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ki={basic:{uniforms:Wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Wt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Wt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Wt([_e.points,_e.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Wt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Wt([_e.common,_e.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Wt([_e.sprite,_e.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Wt([_e.common,_e.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Wt([_e.lights,_e.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Ki.physical={uniforms:Wt([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};po={r:0,b:0,g:0},ur=new li,Zf=new Re;Vo=class extends ha{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hd=[.125,.215,.35,.446,.526,.582],Qs=20,oc=new Vo,ud=new Ie,lc=null,cc=0,hc=0,uc=!1,pr=(1+Math.sqrt(5))/2,$r=1/pr,dd=[new B(-pr,$r,0),new B(pr,$r,0),new B(-$r,0,pr),new B($r,0,pr),new B(0,pr,-$r),new B(0,pr,$r),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,hc),this._renderer.xr.enabled=uc,e.scissorTest=!1,fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:_a,format:Ni,colorSpace:Hn,depthBuffer:!1},r=pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+hd.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=hd[u-a+4-1]:u===0&&(f=0),c.push(f);let v=1/(p-2),g=-v,m=1+v,y=[g,g,m,g,m,m,g,g,m,m,g,m],_=6,x=6,C=3,A=2,b=1,T=new Float32Array(C*x*_),S=new Float32Array(A*x*_),P=new Float32Array(b*x*_);for(let D=0;D<_;D++){let V=D%3*2/3-1,G=D>2?0:-1,X=[V,G,0,V+2/3,G,0,V+2/3,G+1,0,V,G,0,V+2/3,G+1,0,V,G+1,0];T.set(X,C*x*D),S.set(y,A*x*D);let J=[D,D,D,D,D,D];P.set(J,b*x*D)}let R=new rt;R.setAttribute("position",new oi(T,C)),R.setAttribute("uv",new oi(S,A)),R.setAttribute("faceIndex",new oi(P,b)),o.push(R),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Qs),h=new B(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,i,r){let s=new It(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(ud),l.toneMapping=Bn,l.autoClear=!1;let d=new ci({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),u=new vt(new as,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(ud),p=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):g===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let m=this._cubeSize;fo(r,g*m,v>2?m:0,m,m),l.setRenderTarget(r),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ts||e.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;fo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,oc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=dd[(r-s-1)%dd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new vt(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):Qs;v>Qs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let g=[],m=0;for(let x=0;x<Qs;++x){let C=x/f,A=Math.exp(-C*C/2);g.push(A),x===0?m+=A:x<v&&(m+=2*A)}for(let x=0;x<g.length;x++)g[x]=g[x]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let _=this._sizeLods[r];fo(t,3*_*(r>y-4?r-y+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,oc)}};Wo=class extends Kt{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==la&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===la&&(i=vr),i===void 0&&h===rs&&(i=ns),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cp=new Kt,gd=new Wo(1,1),hp=new Fo,up=new th,dp=new Ho,vd=[],yd=[],_d=new Float32Array(16),xd=new Float32Array(9),bd=new Float32Array(4);rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return pm;case 35674:return fm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return ym;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return bm;case 36294:return Mm;case 36295:return Sm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Cm}})(t.type)}},sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Rm;case 35664:return Pm;case 35665:return Lm;case 35666:return Im;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return Fm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}})(t.type)}},ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},dc=/(\w+)(\])?(\[|\.)?/g;es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);$m(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};Ym=37297,Zm=0;mo=new B;e0=/^[ \t]*#include +<([\w\d./]+)>/gm;t0=new Map;n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;a0=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ch(e),t.set(e,i)),i}},ch=class{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}};d0=0;hh=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};v0={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};dh=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ai=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Kt;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new _r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends kn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,v=new ph,g=t.getContextAttributes(),m=null,y=null,_=[],x=[],C=new de,A=null,b=new It;b.layers.enable(1),b.viewport=new ht;let T=new It;T.layers.enable(2),T.viewport=new ht;let S=[b,T],P=new dh;P.layers.enable(1),P.layers.enable(2);let R=null,D=null;function V(K){let re=x.indexOf(K.inputSource);if(re===-1)return;let ce=_[re];ce!==void 0&&(ce.update(K.inputSource,K.frame,c||a),ce.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",X);for(let K=0;K<_.length;K++){let re=x[K];re!==null&&(x[K]=null,_[K].disconnect(re))}R=null,D=null,v.reset(),e.setRenderTarget(m),p=null,u=null,d=null,r=null,y=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function X(K){for(let re=0;re<K.removed.length;re++){let ce=K.removed[re],me=x.indexOf(ce);me>=0&&(x[me]=null,_[me].disconnect(ce))}for(let re=0;re<K.added.length;re++){let ce=K.added[re],me=x.indexOf(ce);if(me===-1){for(let w=0;w<_.length;w++){if(w>=x.length){x.push(ce),me=w;break}if(x[w]===null){x[w]=ce,me=w;break}}if(me===-1)break}let O=_[me];O&&O.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=_[K];return re===void 0&&(re=new na,_[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=_[K];return re===void 0&&(re=new na,_[K]=re),re.getGripSpace()},this.getHand=function(K){let re=_[K];return re===void 0&&(re=new na,_[K]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Ni,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,ce=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?rs:la,ce=g.stencil?ns:vr);let O={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(O),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Mn(u.textureWidth,u.textureHeight,{format:Ni,type:bn,depthTexture:new Wo(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let J=new B,$=new B;function ne(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let re=K.near,ce=K.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),P.near=T.near=b.near=re,P.far=T.far=b.far=ce,R===P.near&&D===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,D=P.far);let me=K.parent,O=P.cameras;ne(P,me);for(let w=0;w<O.length;w++)ne(O[w],me);O.length===2?(function(w,F,Y){J.setFromMatrixPosition(F.matrixWorld),$.setFromMatrixPosition(Y.matrixWorld);let L=J.distanceTo($),z=F.projectionMatrix.elements,E=Y.projectionMatrix.elements,j=z[14]/(z[10]-1),k=z[14]/(z[10]+1),se=(z[9]+1)/z[5],M=(z[9]-1)/z[5],U=(z[8]-1)/z[0],H=(E[8]+1)/E[0],N=j*U,Z=j*H,W=L/(-U+H),ee=W*-U;if(F.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ee),w.translateZ(W),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),z[10]===-1)w.projectionMatrix.copy(F.projectionMatrix),w.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let le=j+W,ue=k+W,pe=N-ee,he=Z+(L-ee),be=se*k/ue*le,xe=M*k/ue*le;w.projectionMatrix.makePerspective(pe,he,be,xe,le,ue),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(P,b,T):P.projectionMatrix.copy(b.projectionMatrix),(function(w,F,Y){Y===null?w.matrix.copy(F.matrixWorld):(w.matrix.copy(Y.matrixWorld),w.matrix.invert(),w.matrix.multiply(F.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(F.projectionMatrix),w.projectionMatrixInverse.copy(F.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Kc*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(K,P,me)},this.getCamera=function(){return P},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)};let oe=null,ve=new lp;ve.setAnimationLoop((function(K,re){if(h=re.getViewerPose(c||a),f=re,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let me=!1;ce.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let w=0;w<ce.length;w++){let F=ce[w],Y=null;if(p!==null)Y=p.getViewport(F);else{let z=d.getViewSubImage(u,F);Y=z.viewport,w===0&&(e.setRenderTargetTextures(y,z.colorTexture,u.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(y))}let L=S[w];L===void 0&&(L=new It,L.layers.enable(w),L.viewport=new ht,S[w]=L),L.matrix.fromArray(F.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(F.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(Y.x,Y.y,Y.width,Y.height),w===0&&(P.matrix.copy(L.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(L)}let O=r.enabledFeatures;if(O&&O.includes("depth-sensing")){let w=d.getDepthInformation(ce[0]);w&&w.isValid&&w.texture&&v.init(e,w,r.renderState)}}for(let ce=0;ce<_.length;ce++){let me=x[ce],O=_[ce];me!==null&&O!==void 0&&O.update(me,re,c||a)}oe&&oe(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),f=null})),this.setAnimationLoop=function(K){oe=K},this.dispose=function(){}}},dr=new li,M0=new Re;jo=class{constructor(e={}){let{canvas:t=If(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),f=new Int32Array(4),v=null,g=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=Bn,this.toneMappingExposure=1;let _=this,x=!1,C=0,A=0,b=null,T=-1,S=null,P=new ht,R=new ht,D=null,V=new Ie(0),G=0,X=t.width,J=t.height,$=1,ne=null,oe=null,ve=new ht(0,0,X,J),K=new ht(0,0,X,J),re=!1,ce=new ls,me=!1,O=!1,w=new Re,F=new Re,Y=new B,L=new ht,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function j(){return b===null?$:1}let k,se,M,U,H,N,Z,W,ee,le,ue,pe,he,be,xe,je,we,Pe,Fe,Ot,ot,ut,dt,qt,q=i;function qi(I,Q){return t.getContext(I,Q)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",zs,!1),t.addEventListener("webglcontextrestored",er,!1),t.addEventListener("webglcontextcreationerror",tr,!1),q===null){let Q="webgl2";if(q=qi(Q,I),q===null)throw qi(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function $t(){k=new rm(q),k.init(),ut=new x0(q,k),se=new em(q,k,e,ut),M=new y0(q),se.reverseDepthBuffer&&M.buffers.depth.setReversed(!0),U=new om(q),H=new l0,N=new _0(q,k,M,H,se,ut,U),Z=new im(_),W=new nm(_),ee=new Yf(q),dt=new Kf(q,ee),le=new sm(q,ee,U,dt),ue=new cm(q,le,ee,U),Fe=new lm(q,se,N),je=new tm(H),pe=new o0(_,Z,W,k,se,dt,je),he=new S0(_,H),be=new h0,xe=new m0(k),Pe=new Jf(_,Z,W,M,ue,u,l),we=new g0(_,ue,se),qt=new w0(q,U,se,M),Ot=new Qf(q,k,U),ot=new am(q,k,U),U.programs=pe.programs,_.capabilities=se,_.extensions=k,_.properties=H,_.renderLists=be,_.shadowMap=we,_.state=M,_.info=U}$t();let pt=new fh(_,q);function zs(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function er(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let I=U.autoReset,Q=we.enabled,ie=we.autoUpdate,ae=we.needsUpdate,te=we.type;$t(),U.autoReset=I,we.enabled=Q,we.autoUpdate=ie,we.needsUpdate=ae,we.type=te}function tr(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $i(I){let Q=I.target;Q.removeEventListener("dispose",$i),(function(ie){(function(ae){let te=H.get(ae).programs;te!==void 0&&(te.forEach((function(fe){pe.releaseProgram(fe)})),ae.isShaderMaterial&&pe.releaseShaderCache(ae))})(ie),H.remove(ie)})(Q)}function gi(I,Q,ie){I.transparent===!0&&I.side===2&&I.forceSinglePass===!1?(I.side=Jt,I.needsUpdate=!0,Ir(I,Q,ie),I.side=Fn,I.needsUpdate=!0,Ir(I,Q,ie),I.side=2):Ir(I,Q,ie)}this.xr=pt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let I=k.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=k.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(I){I!==void 0&&($=I,this.setSize(X,J,!1))},this.getSize=function(I){return I.set(X,J)},this.setSize=function(I,Q,ie=!0){pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=I,J=Q,t.width=Math.floor(I*$),t.height=Math.floor(Q*$),ie===!0&&(t.style.width=I+"px",t.style.height=Q+"px"),this.setViewport(0,0,I,Q))},this.getDrawingBufferSize=function(I){return I.set(X*$,J*$).floor()},this.setDrawingBufferSize=function(I,Q,ie){X=I,J=Q,$=ie,t.width=Math.floor(I*ie),t.height=Math.floor(Q*ie),this.setViewport(0,0,I,Q)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(ve)},this.setViewport=function(I,Q,ie,ae){I.isVector4?ve.set(I.x,I.y,I.z,I.w):ve.set(I,Q,ie,ae),M.viewport(P.copy(ve).multiplyScalar($).round())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,Q,ie,ae){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,Q,ie,ae),M.scissor(R.copy(K).multiplyScalar($).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(I){M.setScissorTest(re=I)},this.setOpaqueSort=function(I){ne=I},this.setTransparentSort=function(I){oe=I},this.getClearColor=function(I){return I.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(I=!0,Q=!0,ie=!0){let ae=0;if(I){let te=!1;if(b!==null){let fe=b.texture.format;te=fe===nu||fe===iu||fe===tu}if(te){let fe=b.texture.type,Se=fe===bn||fe===vr||fe===oa||fe===ns||fe===Kh||fe===Qh,Te=Pe.getClearColor(),ye=Pe.getClearAlpha(),Me=Te.r,Ce=Te.g,Ee=Te.b;Se?(p[0]=Me,p[1]=Ce,p[2]=Ee,p[3]=ye,q.clearBufferuiv(q.COLOR,0,p)):(f[0]=Me,f[1]=Ce,f[2]=Ee,f[3]=ye,q.clearBufferiv(q.COLOR,0,f))}else ae|=q.COLOR_BUFFER_BIT}Q&&(ae|=q.DEPTH_BUFFER_BIT,q.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ie&&(ae|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",zs,!1),t.removeEventListener("webglcontextrestored",er,!1),t.removeEventListener("webglcontextcreationerror",tr,!1),be.dispose(),xe.dispose(),H.dispose(),Z.dispose(),W.dispose(),ue.dispose(),dt.dispose(),qt.dispose(),pe.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Ci),pt.removeEventListener("sessionend",Fa),pn.stop()},this.renderBufferDirect=function(I,Q,ie,ae,te,fe){Q===null&&(Q=z);let Se=te.isMesh&&te.matrixWorld.determinant()<0,Te=(function(ze,Xe,_t,De,Le){Xe.isScene!==!0&&(Xe=z),N.resetTextureUnits();let ii=Xe.fog,Gs=De.isMeshStandardMaterial?Xe.environment:null,nr=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Hn,Cn=(De.isMeshStandardMaterial?W:Z).get(De.envMap||Gs),Rn=De.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,rr=!!_t.attributes.tangent&&(!!De.normalMap||De.anisotropy>0),sr=!!_t.morphAttributes.position,Dr=!!_t.morphAttributes.normal,Yi=!!_t.morphAttributes.color,Ri=Bn;De.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Ri=_.toneMapping));let Pi=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Zi=Pi!==void 0?Pi.length:0,Ne=H.get(De),Ur=g.state.lights;if(me===!0&&(O===!0||ze!==S)){let _i=ze===S&&De.id===T;je.setState(De,ze,_i)}let xt=!1;De.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Ur.state.version||Ne.outputColorSpace!==nr||Le.isBatchedMesh&&Ne.batching===!1?xt=!0:Le.isBatchedMesh||Ne.batching!==!0?Le.isBatchedMesh&&Ne.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&Ne.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&Ne.instancing===!1?xt=!0:Le.isInstancedMesh||Ne.instancing!==!0?Le.isSkinnedMesh&&Ne.skinning===!1?xt=!0:Le.isSkinnedMesh||Ne.skinning!==!0?Le.isInstancedMesh&&Ne.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&Ne.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&Ne.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&Ne.instancingMorph===!1&&Le.morphTexture!==null||Ne.envMap!==Cn||De.fog===!0&&Ne.fog!==ii?xt=!0:Ne.numClippingPlanes===void 0||Ne.numClippingPlanes===je.numPlanes&&Ne.numIntersection===je.numIntersection?(Ne.vertexAlphas!==Rn||Ne.vertexTangents!==rr||Ne.morphTargets!==sr||Ne.morphNormals!==Dr||Ne.morphColors!==Yi||Ne.toneMapping!==Ri||Ne.morphTargetsCount!==Zi)&&(xt=!0):xt=!0:xt=!0:xt=!0:xt=!0:(xt=!0,Ne.__version=De.version);let Pt=Ne.currentProgram;xt===!0&&(Pt=Ir(De,Xe,Le));let vi=!1,fn=!1,Nr=!1,qe=Pt.getUniforms(),yi=Ne.uniforms;if(M.useProgram(Pt.program)&&(vi=!0,fn=!0,Nr=!0),De.id!==T&&(T=De.id,fn=!0),vi||S!==ze){se.reverseDepthBuffer?(w.copy(ze.projectionMatrix),(function(ar){let lt=ar.elements;lt[2]=.5*lt[2]+.5*lt[3],lt[6]=.5*lt[6]+.5*lt[7],lt[10]=.5*lt[10]+.5*lt[11],lt[14]=.5*lt[14]+.5*lt[15]})(w),(function(ar){let lt=ar.elements;lt[11]===-1?(lt[10]=-lt[10]-1,lt[14]=-lt[14]):(lt[10]=-lt[10],lt[14]=1-lt[14])})(w),qe.setValue(q,"projectionMatrix",w)):qe.setValue(q,"projectionMatrix",ze.projectionMatrix),qe.setValue(q,"viewMatrix",ze.matrixWorldInverse);let _i=qe.map.cameraPosition;_i!==void 0&&_i.setValue(q,Y.setFromMatrixPosition(ze.matrixWorld)),se.logarithmicDepthBuffer&&qe.setValue(q,"logDepthBufFC",2/(Math.log(ze.far+1)/Math.LN2)),(De.isMeshPhongMaterial||De.isMeshToonMaterial||De.isMeshLambertMaterial||De.isMeshBasicMaterial||De.isMeshStandardMaterial||De.isShaderMaterial)&&qe.setValue(q,"isOrthographic",ze.isOrthographicCamera===!0),S!==ze&&(S=ze,fn=!0,Nr=!0)}if(Le.isSkinnedMesh){qe.setOptional(q,Le,"bindMatrix"),qe.setOptional(q,Le,"bindMatrixInverse");let _i=Le.skeleton;_i&&(_i.boneTexture===null&&_i.computeBoneTexture(),qe.setValue(q,"boneTexture",_i.boneTexture,N))}Le.isBatchedMesh&&(qe.setOptional(q,Le,"batchingTexture"),qe.setValue(q,"batchingTexture",Le._matricesTexture,N),qe.setOptional(q,Le,"batchingIdTexture"),qe.setValue(q,"batchingIdTexture",Le._indirectTexture,N),qe.setOptional(q,Le,"batchingColorTexture"),Le._colorsTexture!==null&&qe.setValue(q,"batchingColorTexture",Le._colorsTexture,N));let Cl=_t.morphAttributes;Cl.position===void 0&&Cl.normal===void 0&&Cl.color===void 0||Fe.update(Le,_t,Pt),(fn||Ne.receiveShadow!==Le.receiveShadow)&&(Ne.receiveShadow=Le.receiveShadow,qe.setValue(q,"receiveShadow",Le.receiveShadow)),De.isMeshGouraudMaterial&&De.envMap!==null&&(yi.envMap.value=Cn,yi.flipEnvMap.value=Cn.isCubeTexture&&Cn.isRenderTargetTexture===!1?-1:1),De.isMeshStandardMaterial&&De.envMap===null&&Xe.environment!==null&&(yi.envMapIntensity.value=Xe.environmentIntensity),fn&&(qe.setValue(q,"toneMappingExposure",_.toneMappingExposure),Ne.needsLights&&(Li=Nr,(Ji=yi).ambientLightColor.needsUpdate=Li,Ji.lightProbe.needsUpdate=Li,Ji.directionalLights.needsUpdate=Li,Ji.directionalLightShadows.needsUpdate=Li,Ji.pointLights.needsUpdate=Li,Ji.pointLightShadows.needsUpdate=Li,Ji.spotLights.needsUpdate=Li,Ji.spotLightShadows.needsUpdate=Li,Ji.rectAreaLights.needsUpdate=Li,Ji.hemisphereLights.needsUpdate=Li),ii&&De.fog===!0&&he.refreshFogUniforms(yi,ii),he.refreshMaterialUniforms(yi,De,$,J,g.state.transmissionRenderTarget[ze.id]),es.upload(q,Vs(Ne),yi,N));var Ji,Li;if(De.isShaderMaterial&&De.uniformsNeedUpdate===!0&&(es.upload(q,Vs(Ne),yi,N),De.uniformsNeedUpdate=!1),De.isSpriteMaterial&&qe.setValue(q,"center",Le.center),qe.setValue(q,"modelViewMatrix",Le.modelViewMatrix),qe.setValue(q,"normalMatrix",Le.normalMatrix),qe.setValue(q,"modelMatrix",Le.matrixWorld),De.isShaderMaterial||De.isRawShaderMaterial){let _i=De.uniformsGroups;for(let ar=0,lt=_i.length;ar<lt;ar++){let Fu=_i[ar];qt.update(Fu,Pt),qt.bind(Fu,Pt)}}return Pt})(I,Q,ie,ae,te);M.setMaterial(ae,Se);let ye=ie.index,Me=1;if(ae.wireframe===!0){if(ye=le.getWireframeAttribute(ie),ye===void 0)return;Me=2}let Ce=ie.drawRange,Ee=ie.attributes.position,ke=Ce.start*Me,Ze=(Ce.start+Ce.count)*Me;fe!==null&&(ke=Math.max(ke,fe.start*Me),Ze=Math.min(Ze,(fe.start+fe.count)*Me)),ye!==null?(ke=Math.max(ke,0),Ze=Math.min(Ze,ye.count)):Ee!=null&&(ke=Math.max(ke,0),Ze=Math.min(Ze,Ee.count));let it=Ze-ke;if(it<0||it===1/0)return;let bt;dt.setup(te,ae,Te,ie,ye);let Je=Ot;if(ye!==null&&(bt=ee.get(ye),Je=ot,Je.setIndex(bt)),te.isMesh)ae.wireframe===!0?(M.setLineWidth(ae.wireframeLinewidth*j()),Je.setMode(q.LINES)):Je.setMode(q.TRIANGLES);else if(te.isLine){let ze=ae.linewidth;ze===void 0&&(ze=1),M.setLineWidth(ze*j()),te.isLineSegments?Je.setMode(q.LINES):te.isLineLoop?Je.setMode(q.LINE_LOOP):Je.setMode(q.LINE_STRIP)}else te.isPoints?Je.setMode(q.POINTS):te.isSprite&&Je.setMode(q.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Je.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))Je.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let ze=te._multiDrawStarts,Xe=te._multiDrawCounts,_t=te._multiDrawCount,De=ye?ee.get(ye).bytesPerElement:1,Le=H.get(ae).currentProgram.getUniforms();for(let ii=0;ii<_t;ii++)Le.setValue(q,"_gl_DrawID",ii),Je.render(ze[ii]/De,Xe[ii])}else if(te.isInstancedMesh)Je.renderInstances(ke,it,te.count);else if(ie.isInstancedBufferGeometry){let ze=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Xe=Math.min(ie.instanceCount,ze);Je.renderInstances(ke,it,Xe)}else Je.render(ke,it)},this.compile=function(I,Q,ie=null){ie===null&&(ie=I),g=xe.get(ie),g.init(Q),y.push(g),ie.traverseVisible((function(te){te.isLight&&te.layers.test(Q.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))})),I!==ie&&I.traverseVisible((function(te){te.isLight&&te.layers.test(Q.layers)&&(g.pushLight(te),te.castShadow&&g.pushShadow(te))})),g.setupLights();let ae=new Set;return I.traverse((function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let fe=te.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let Te=fe[Se];gi(Te,ie,te),ae.add(Te)}else gi(fe,ie,te),ae.add(fe)})),y.pop(),g=null,ae},this.compileAsync=function(I,Q,ie=null){let ae=this.compile(I,Q,ie);return new Promise((te=>{function fe(){ae.forEach((function(Se){H.get(Se).currentProgram.isReady()&&ae.delete(Se)})),ae.size!==0?setTimeout(fe,10):te(I)}k.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let ir=null;function Ci(){pn.stop()}function Fa(){pn.start()}let pn=new lp;function Hs(I,Q,ie,ae){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)ie=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ce.intersectsSprite(I)){ae&&L.setFromMatrixPosition(I.matrixWorld).applyMatrix4(F);let fe=ue.update(I),Se=I.material;Se.visible&&v.push(I,fe,Se,ie,L.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ce.intersectsObject(I))){let fe=ue.update(I),Se=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),L.copy(I.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),L.copy(fe.boundingSphere.center)),L.applyMatrix4(I.matrixWorld).applyMatrix4(F)),Array.isArray(Se)){let Te=fe.groups;for(let ye=0,Me=Te.length;ye<Me;ye++){let Ce=Te[ye],Ee=Se[Ce.materialIndex];Ee&&Ee.visible&&v.push(I,fe,Ee,ie,L.z,Ce)}}else Se.visible&&v.push(I,fe,Se,ie,L.z,null)}}let te=I.children;for(let fe=0,Se=te.length;fe<Se;fe++)Hs(te[fe],Q,ie,ae)}function ka(I,Q,ie,ae){let te=I.opaque,fe=I.transmissive,Se=I.transparent;g.setupLightsView(ie),me===!0&&je.setGlobalState(_.clippingPlanes,ie),ae&&M.viewport(P.copy(ae)),te.length>0&&Lr(te,Q,ie),fe.length>0&&Lr(fe,Q,ie),Se.length>0&&Lr(Se,Q,ie),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function za(I,Q,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new Mn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?_a:bn,minFilter:Jr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let te=g.state.transmissionRenderTarget[ae.id],fe=ae.viewport||P;te.setSize(fe.z,fe.w);let Se=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(V),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),E&&Pe.render(ie);let Te=_.toneMapping;_.toneMapping=Bn;let ye=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),me===!0&&je.setGlobalState(_.clippingPlanes,ae),Lr(I,ie,ae),N.updateMultisampleRenderTarget(te),N.updateRenderTargetMipmap(te),k.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ce=0,Ee=Q.length;Ce<Ee;Ce++){let ke=Q[Ce],Ze=ke.object,it=ke.geometry,bt=ke.material,Je=ke.group;if(bt.side===2&&Ze.layers.test(ae.layers)){let ze=bt.side;bt.side=Jt,bt.needsUpdate=!0,Ha(Ze,ie,ae,it,bt,Je),bt.side=ze,bt.needsUpdate=!0,Me=!0}}Me===!0&&(N.updateMultisampleRenderTarget(te),N.updateRenderTargetMipmap(te))}_.setRenderTarget(Se),_.setClearColor(V,G),ye!==void 0&&(ae.viewport=ye),_.toneMapping=Te}function Lr(I,Q,ie){let ae=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,fe=I.length;te<fe;te++){let Se=I[te],Te=Se.object,ye=Se.geometry,Me=ae===null?Se.material:ae,Ce=Se.group;Te.layers.test(ie.layers)&&Ha(Te,Q,ie,ye,Me,Ce)}}function Ha(I,Q,ie,ae,te,fe){I.onBeforeRender(_,Q,ie,ae,te,fe),I.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(_,Q,ie,ae,I,fe),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1?(te.side=Jt,te.needsUpdate=!0,_.renderBufferDirect(ie,Q,ae,te,I,fe),te.side=Fn,te.needsUpdate=!0,_.renderBufferDirect(ie,Q,ae,te,I,fe),te.side=2):_.renderBufferDirect(ie,Q,ae,te,I,fe),I.onAfterRender(_,Q,ie,ae,te,fe)}function Ir(I,Q,ie){Q.isScene!==!0&&(Q=z);let ae=H.get(I),te=g.state.lights,fe=g.state.shadowsArray,Se=te.state.version,Te=pe.getParameters(I,te.state,fe,Q,ie),ye=pe.getProgramCacheKey(Te),Me=ae.programs;ae.environment=I.isMeshStandardMaterial?Q.environment:null,ae.fog=Q.fog,ae.envMap=(I.isMeshStandardMaterial?W:Z).get(I.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,Me===void 0&&(I.addEventListener("dispose",$i),Me=new Map,ae.programs=Me);let Ce=Me.get(ye);if(Ce!==void 0){if(ae.currentProgram===Ce&&ae.lightsStateVersion===Se)return Va(I,Te),Ce}else Te.uniforms=pe.getUniforms(I),I.onBeforeCompile(Te,_),Ce=pe.acquireProgram(Te,ye),Me.set(ye,Ce),ae.uniforms=Te.uniforms;let Ee=ae.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(Ee.clippingPlanes=je.uniform),Va(I,Te),ae.needsLights=(function(ke){return ke.isMeshLambertMaterial||ke.isMeshToonMaterial||ke.isMeshPhongMaterial||ke.isMeshStandardMaterial||ke.isShadowMaterial||ke.isShaderMaterial&&ke.lights===!0})(I),ae.lightsStateVersion=Se,ae.needsLights&&(Ee.ambientLightColor.value=te.state.ambient,Ee.lightProbe.value=te.state.probe,Ee.directionalLights.value=te.state.directional,Ee.directionalLightShadows.value=te.state.directionalShadow,Ee.spotLights.value=te.state.spot,Ee.spotLightShadows.value=te.state.spotShadow,Ee.rectAreaLights.value=te.state.rectArea,Ee.ltc_1.value=te.state.rectAreaLTC1,Ee.ltc_2.value=te.state.rectAreaLTC2,Ee.pointLights.value=te.state.point,Ee.pointLightShadows.value=te.state.pointShadow,Ee.hemisphereLights.value=te.state.hemi,Ee.directionalShadowMap.value=te.state.directionalShadowMap,Ee.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ee.spotShadowMap.value=te.state.spotShadowMap,Ee.spotLightMatrix.value=te.state.spotLightMatrix,Ee.spotLightMap.value=te.state.spotLightMap,Ee.pointShadowMap.value=te.state.pointShadowMap,Ee.pointShadowMatrix.value=te.state.pointShadowMatrix),ae.currentProgram=Ce,ae.uniformsList=null,Ce}function Vs(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=es.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Va(I,Q){let ie=H.get(I);ie.outputColorSpace=Q.outputColorSpace,ie.batching=Q.batching,ie.batchingColor=Q.batchingColor,ie.instancing=Q.instancing,ie.instancingColor=Q.instancingColor,ie.instancingMorph=Q.instancingMorph,ie.skinning=Q.skinning,ie.morphTargets=Q.morphTargets,ie.morphNormals=Q.morphNormals,ie.morphColors=Q.morphColors,ie.morphTargetsCount=Q.morphTargetsCount,ie.numClippingPlanes=Q.numClippingPlanes,ie.numIntersection=Q.numClipIntersection,ie.vertexAlphas=Q.vertexAlphas,ie.vertexTangents=Q.vertexTangents,ie.toneMapping=Q.toneMapping}pn.setAnimationLoop((function(I){ir&&ir(I)})),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(I){ir=I,pt.setAnimationLoop(I),I===null?pn.stop():pn.start()},pt.addEventListener("sessionstart",Ci),pt.addEventListener("sessionend",Fa),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Q),Q=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Q,b),g=xe.get(I,y.length),g.init(Q),y.push(g),F.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ce.setFromProjectionMatrix(F),O=this.localClippingEnabled,me=je.init(this.clippingPlanes,O),v=be.get(I,m.length),v.init(),m.push(v),pt.enabled===!0&&pt.isPresenting===!0){let fe=_.xr.getDepthSensingMesh();fe!==null&&Hs(fe,Q,-1/0,_.sortObjects)}Hs(I,Q,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ne,oe),E=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,E&&Pe.addToRenderList(v,I),this.info.render.frame++,me===!0&&je.beginShadows();let ie=g.state.shadowsArray;we.render(ie,I,Q),me===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=v.opaque,te=v.transmissive;if(g.setupLights(),Q.isArrayCamera){let fe=Q.cameras;if(te.length>0)for(let Se=0,Te=fe.length;Se<Te;Se++)za(ae,te,I,fe[Se]);E&&Pe.render(I);for(let Se=0,Te=fe.length;Se<Te;Se++){let ye=fe[Se];ka(v,I,ye,ye.viewport)}}else te.length>0&&za(ae,te,I,Q),E&&Pe.render(I),ka(v,I,Q);b!==null&&(N.updateMultisampleRenderTarget(b),N.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(_,I,Q),dt.resetDefaultState(),T=-1,S=null,y.pop(),y.length>0?(g=y[y.length-1],me===!0&&je.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,m.pop(),v=m.length>0?m[m.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,Q,ie){H.get(I.texture).__webglTexture=Q,H.get(I.depthTexture).__webglTexture=ie;let ae=H.get(I);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ie===void 0,ae.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Q){let ie=H.get(I);ie.__webglFramebuffer=Q,ie.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,ie=0){b=I,C=Q,A=ie;let ae=!0,te=null,fe=!1,Se=!1;if(I){let Te=H.get(I);if(Te.__useDefaultFramebuffer!==void 0)M.bindFramebuffer(q.FRAMEBUFFER,null),ae=!1;else if(Te.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Te.__hasExternalTextures)N.rebindTextures(I,H.get(I.texture).__webglTexture,H.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ce=I.depthTexture;if(Te.__boundDepthTexture!==Ce){if(Ce!==null&&H.has(Ce)&&(I.width!==Ce.image.width||I.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}let ye=I.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(Se=!0);let Me=H.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(te=Array.isArray(Me[Q])?Me[Q][ie]:Me[Q],fe=!0):te=I.samples>0&&N.useMultisampledRTT(I)===!1?H.get(I).__webglMultisampledFramebuffer:Array.isArray(Me)?Me[ie]:Me,P.copy(I.viewport),R.copy(I.scissor),D=I.scissorTest}else P.copy(ve).multiplyScalar($).floor(),R.copy(K).multiplyScalar($).floor(),D=re;if(M.bindFramebuffer(q.FRAMEBUFFER,te)&&ae&&M.drawBuffers(I,te),M.viewport(P),M.scissor(R),M.setScissorTest(D),fe){let Te=H.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te.__webglTexture,ie)}else if(Se){let Te=H.get(I.texture),ye=Q||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Te.__webglTexture,ie||0,ye)}T=-1},this.readRenderTargetPixels=function(I,Q,ie,ae,te,fe,Se){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){M.bindFramebuffer(q.FRAMEBUFFER,Te);try{let ye=I.texture,Me=ye.format,Ce=ye.type;if(!se.textureFormatReadable(Me))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Q>=0&&Q<=I.width-ae&&ie>=0&&ie<=I.height-te&&q.readPixels(Q,ie,ae,te,ut.convert(Me),ut.convert(Ce),fe)}finally{let ye=b!==null?H.get(b).__webglFramebuffer:null;M.bindFramebuffer(q.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(I,Q,ie,ae,te,fe,Se){if(!I||!I.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){let ye=I.texture,Me=ye.format,Ce=ye.type;if(!se.textureFormatReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=I.width-ae&&ie>=0&&ie<=I.height-te){M.bindFramebuffer(q.FRAMEBUFFER,Te);let Ee=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ee),q.bufferData(q.PIXEL_PACK_BUFFER,fe.byteLength,q.STREAM_READ),q.readPixels(Q,ie,ae,te,ut.convert(Me),ut.convert(Ce),0);let ke=b!==null?H.get(b).__webglFramebuffer:null;M.bindFramebuffer(q.FRAMEBUFFER,ke);let Ze=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await(function(it,bt,Je){return new Promise((function(ze,Xe){setTimeout((function _t(){switch(it.clientWaitSync(bt,it.SYNC_FLUSH_COMMANDS_BIT,0)){case it.WAIT_FAILED:Xe();break;case it.TIMEOUT_EXPIRED:setTimeout(_t,Je);break;default:ze()}}),Je)}))})(q,Ze,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ee),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,fe),q.deleteBuffer(Ee),q.deleteSync(Ze),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Q=null,ie=0){I.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1]);let ae=Math.pow(2,-ie),te=Math.floor(I.image.width*ae),fe=Math.floor(I.image.height*ae),Se=Q!==null?Q.x:0,Te=Q!==null?Q.y:0;N.setTexture2D(I,0),q.copyTexSubImage2D(q.TEXTURE_2D,ie,0,0,Se,Te,te,fe),M.unbindTexture()},this.copyTextureToTexture=function(I,Q,ie=null,ae=null,te=0){let fe,Se,Te,ye,Me,Ce;I.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,I=arguments[1],Q=arguments[2],te=arguments[3]||0,ie=null),ie!==null?(fe=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Te=ie.min.x,ye=ie.min.y):(fe=I.image.width,Se=I.image.height,Te=0,ye=0),ae!==null?(Me=ae.x,Ce=ae.y):(Me=0,Ce=0);let Ee=ut.convert(Q.format),ke=ut.convert(Q.type);N.setTexture2D(Q,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ze=q.getParameter(q.UNPACK_ROW_LENGTH),it=q.getParameter(q.UNPACK_IMAGE_HEIGHT),bt=q.getParameter(q.UNPACK_SKIP_PIXELS),Je=q.getParameter(q.UNPACK_SKIP_ROWS),ze=q.getParameter(q.UNPACK_SKIP_IMAGES),Xe=I.isCompressedTexture?I.mipmaps[te]:I.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,Xe.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Xe.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Te),q.pixelStorei(q.UNPACK_SKIP_ROWS,ye),I.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,te,Me,Ce,fe,Se,Ee,ke,Xe.data):I.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,te,Me,Ce,Xe.width,Xe.height,Ee,Xe.data):q.texSubImage2D(q.TEXTURE_2D,te,Me,Ce,fe,Se,Ee,ke,Xe),q.pixelStorei(q.UNPACK_ROW_LENGTH,Ze),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,it),q.pixelStorei(q.UNPACK_SKIP_PIXELS,bt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Je),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ze),te===0&&Q.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),M.unbindTexture()},this.copyTextureToTexture3D=function(I,Q,ie=null,ae=null,te=0){let fe,Se,Te,ye,Me,Ce,Ee,ke,Ze;I.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ae=arguments[1]||null,I=arguments[2],Q=arguments[3],te=arguments[4]||0);let it=I.isCompressedTexture?I.mipmaps[te]:I.image;ie!==null?(fe=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Te=ie.max.z-ie.min.z,ye=ie.min.x,Me=ie.min.y,Ce=ie.min.z):(fe=it.width,Se=it.height,Te=it.depth,ye=0,Me=0,Ce=0),ae!==null?(Ee=ae.x,ke=ae.y,Ze=ae.z):(Ee=0,ke=0,Ze=0);let bt=ut.convert(Q.format),Je=ut.convert(Q.type),ze;if(Q.isData3DTexture)N.setTexture3D(Q,0),ze=q.TEXTURE_3D;else{if(!Q.isDataArrayTexture&&!Q.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");N.setTexture2DArray(Q,0),ze=q.TEXTURE_2D_ARRAY}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let Xe=q.getParameter(q.UNPACK_ROW_LENGTH),_t=q.getParameter(q.UNPACK_IMAGE_HEIGHT),De=q.getParameter(q.UNPACK_SKIP_PIXELS),Le=q.getParameter(q.UNPACK_SKIP_ROWS),ii=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,it.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,it.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ye),q.pixelStorei(q.UNPACK_SKIP_ROWS,Me),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ce),I.isDataTexture||I.isData3DTexture?q.texSubImage3D(ze,te,Ee,ke,Ze,fe,Se,Te,bt,Je,it.data):Q.isCompressedArrayTexture?q.compressedTexSubImage3D(ze,te,Ee,ke,Ze,fe,Se,Te,bt,it.data):q.texSubImage3D(ze,te,Ee,ke,Ze,fe,Se,Te,bt,Je,it),q.pixelStorei(q.UNPACK_ROW_LENGTH,Xe),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,_t),q.pixelStorei(q.UNPACK_SKIP_PIXELS,De),q.pixelStorei(q.UNPACK_SKIP_ROWS,Le),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ii),te===0&&Q.generateMipmaps&&q.generateMipmap(ze),M.unbindTexture()},this.initRenderTarget=function(I){H.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),M.unbindTexture()},this.resetState=function(){C=0,A=0,b=null,M.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ru?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===ll?"display-p3":"srgb"}},Xo=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zg=new B,Jg=new B,Kg=new B,Qg=new B,e1=new de,t1=new de,i1=new Re,n1=new B,r1=new B,s1=new B,a1=new de,o1=new de,l1=new de,c1=new B,h1=new B,u1=new B,d1=new ht,p1=new ht,f1=new B,m1=new Re,g1=new B,v1=new ki,y1=new Re,_1=new yr,mh=class extends Kt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x1=new Re,b1=new Re,qo=class extends oi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new Re,Dd=new Re,go=[],Ud=new Fi,T0=new Re,ta=new vt,ia=new ki,$o=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,T0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),Ud.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),ia.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),e.ray.intersectsSphere(ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Yr),Dd.multiplyMatrices(i,Yr),ta.matrixWorld=Dd,ta.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=s,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mh(new Float32Array(r*this.count),r,this.count,eu,en));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},gh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];s.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t,a.index=i}reset(){this.list.length=0,this.index=0}},M1=new Re,S1=new Re,w1=new Re,T1=new Ie(1,1,1),E1=new Re,A1=new ls,C1=new Fi,R1=new ki,P1=new B,L1=new B,I1=new B,D1=new gh,U1=new vt,N1=new B,O1=new B,B1=new Re,F1=new yr,k1=new ki,z1=new B,H1=new B,V1=new B,G1=new B,W1=new Re,j1=new yr,X1=new ki,q1=new B,cs=class extends Kt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new de:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new B,r=[],s=[],a=[],o=new B,l=new Re;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ua=class extends Mi{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vh=class extends ua{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};vo=new B,pc=new au,fc=new au,mc=new au,yh=class extends Mi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(vo.subVectors(r[0],r[1]).add(r[0]),o=vo);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(vo.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),pc.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,v,g),fc.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,v,g),mc.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,v,g)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),fc.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),mc.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(pc.calc(h),fc.calc(h),mc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Yo=class extends Mi{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(sa(e,r.x,s.x,a.x,o.x),sa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_h=class extends Mi{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(sa(e,r.x,s.x,a.x,o.x),sa(e,r.y,s.y,a.y,o.y),sa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Mi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Mi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Mi{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(ra(e,r.x,s.x,a.x),ra(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Mi{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(ra(e,r.x,s.x,a.x),ra(e,r.y,s.y,a.y),ra(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Nd(o,l.x,c.x,h.x,d.x),Nd(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},el=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:yh,CubicBezierCurve:Yo,CubicBezierCurve3:_h,EllipseCurve:ua,LineCurve:Zo,LineCurve3:xh,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Ko,SplineCurve:Qo}),bh=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new el[r.type]().fromJSON(r))}return this}},da=class extends bh{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zo(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Jo(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Yo(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new ua(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tl=class n extends rt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Lt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new B,u=new de,p=new B,f=new B,v=new B,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-g,p.z=0*m,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-g,p.z=0*m,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let y=0;y<=t;y++){let _=i+y*h*r,x=Math.sin(_),C=Math.cos(_);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*x,d.y=e[A].y,d.z=e[A].x*C,a.push(d.x,d.y,d.z),u.x=y/t,u.y=A/(e.length-1),o.push(u.x,u.y);let b=l[3*A+0]*x,T=l[3*A+1],S=l[3*A+0]*C;c.push(b,T,S)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,C=x,A=x+e.length,b=x+e.length+1,T=x+1;s.push(C,A,T),s.push(b,T,A)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Mh=class n extends tl{constructor(e=1,t=1,i=4,r=8){let s=new da;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},pa=class n extends rt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new B,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hs=class n extends rt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,v=[],g=i/2,m=0;function y(_){let x=f,C=new de,A=new B,b=0,T=_===!0?e:t,S=_===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),f++;let P=f;for(let R=0;R<=r;R++){let D=R/r*l+o,V=Math.cos(D),G=Math.sin(D);A.x=T*G,A.y=g*S,A.z=T*V,d.push(A.x,A.y,A.z),u.push(0,S,0),C.x=.5*V+.5,C.y=.5*G*S+.5,p.push(C.x,C.y),f++}for(let R=0;R<r;R++){let D=x+R,V=P+R;_===!0?h.push(V,V+1,D):h.push(V+1,V,D),b+=3}c.addGroup(m,b,_===!0?1:2),m+=b}(function(){let _=new B,x=new B,C=0,A=(t-e)/i;for(let b=0;b<=s;b++){let T=[],S=b/s,P=S*(t-e)+e;for(let R=0;R<=r;R++){let D=R/r,V=D*l+o,G=Math.sin(V),X=Math.cos(V);x.x=P*G,x.y=-S*i+g,x.z=P*X,d.push(x.x,x.y,x.z),_.set(G,A,X).normalize(),u.push(_.x,_.y,_.z),p.push(D,1-S),T.push(f++)}v.push(T)}for(let b=0;b<r;b++)for(let T=0;T<s;T++){let S=v[T][b],P=v[T+1][b],R=v[T+1][b+1],D=v[T][b+1];e>0&&(h.push(S,P,D),C+=3),t>0&&(h.push(P,R,D),C+=3)}c.addGroup(m,C,0),m+=C})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sh=class n extends hs{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class n extends rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(u,p,f,v){let g=v+1,m=[];for(let y=0;y<=g;y++){m[y]=[];let _=u.clone().lerp(f,y/g),x=p.clone().lerp(f,y/g),C=g-y;for(let A=0;A<=C;A++)m[y][A]=A===0&&y===g?_:_.clone().lerp(x,A/C)}for(let y=0;y<g;y++)for(let _=0;_<2*(g-y)-1;_++){let x=Math.floor(_/2);_%2==0?(l(m[y][x+1]),l(m[y+1][x]),l(m[y][x])):(l(m[y][x+1]),l(m[y+1][x+1]),l(m[y+1][x]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,v){v<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new B,f=new B,v=new B;for(let g=0;g<t.length;g+=3)c(t[g+0],p),c(t[g+1],f),c(t[g+2],v),o(p,f,v,u)})(r),(function(u){let p=new B;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let u=new B;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let v=d(u)/2/Math.PI+.5,g=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-g)}var p;(function(){let f=new B,v=new B,g=new B,m=new B,y=new de,_=new de,x=new de;for(let C=0,A=0;C<s.length;C+=9,A+=6){f.set(s[C+0],s[C+1],s[C+2]),v.set(s[C+3],s[C+4],s[C+5]),g.set(s[C+6],s[C+7],s[C+8]),y.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),m.copy(f).add(v).add(g).divideScalar(3);let b=d(m);h(y,A+0,f,b),h(_,A+2,v,b),h(x,A+4,g,b)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],g=a[f+2],m=a[f+4],y=Math.max(v,g,m),_=Math.min(v,g,m);y>.9&&_<.1&&(v<.2&&(a[f+0]+=1),g<.2&&(a[f+2]+=1),m<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},wh=class n extends xr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yo=new B,_o=new B,gc=new B,xo=new On,Th=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ro*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:g,c:m}=xo;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),xo.getNormal(gc),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=d[y],C=d[_],A=xo[h[y]],b=xo[h[_]],T=`${x}_${C}`,S=`${C}_${x}`;S in u&&u[S]?(gc.dot(u[S].normal)<=s&&(p.push(A.x,A.y,A.z),p.push(b.x,b.y,b.z)),u[S]=null):T in u||(u[T]={index0:c[y],index1:c[_],normal:gc.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:g}=u[f];yo.fromBufferAttribute(o,v),_o.fromBufferAttribute(o,g),p.push(yo.x,yo.y,yo.z),p.push(_o.x,_o.y,_o.z)}this.setAttribute("position",new Ae(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},il=class extends da{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new da().fromJSON(r))}return this}},E0=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Od(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(f,v,g,m){let y=[],_,x,C,A,b;for(_=0,x=v.length;_<x;_++)C=v[_]*m,A=_<x-1?v[_+1]*m:f.length,b=Od(f,C,A,m,!1),b===b.next&&(b.steiner=!0),y.push(U0(b));for(y.sort(L0),_=0;_<y.length;_++)g=I0(y[_],g);return g})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)d=n[f],u=n[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return fa(s,a,t,o,l,p,0),a};Oi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Fd(e),kd(i,e);let a=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,kd(i,t[l]);let o=E0(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};Ch=class n extends rt{constructor(e=new il([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:O0,_,x,C,A,b,T=!1;m&&(_=m.getSpacedPoints(h),T=!0,u=!1,x=m.computeFrenetFrames(h,!1),C=new B,A=new B,b=new B),u||(g=0,p=0,f=0,v=0);let S=o.extractPoints(c),P=S.shape,R=S.holes;if(!Oi.isClockWise(P)){P=P.reverse();for(let L=0,z=R.length;L<z;L++){let E=R[L];Oi.isClockWise(E)&&(R[L]=E.reverse())}}let D=Oi.triangulateShape(P,R),V=P;for(let L=0,z=R.length;L<z;L++){let E=R[L];P=P.concat(E)}function G(L,z,E){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(z,E)}let X=P.length,J=D.length;function $(L,z,E){let j,k,se,M=L.x-z.x,U=L.y-z.y,H=E.x-L.x,N=E.y-L.y,Z=M*M+U*U,W=M*N-U*H;if(Math.abs(W)>Number.EPSILON){let ee=Math.sqrt(Z),le=Math.sqrt(H*H+N*N),ue=z.x-U/ee,pe=z.y+M/ee,he=((E.x-N/le-ue)*N-(E.y+H/le-pe)*H)/(M*N-U*H);j=ue+M*he-L.x,k=pe+U*he-L.y;let be=j*j+k*k;if(be<=2)return new de(j,k);se=Math.sqrt(be/2)}else{let ee=!1;M>Number.EPSILON?H>Number.EPSILON&&(ee=!0):M<-Number.EPSILON?H<-Number.EPSILON&&(ee=!0):Math.sign(U)===Math.sign(N)&&(ee=!0),ee?(j=-U,k=M,se=Math.sqrt(Z)):(j=M,k=U,se=Math.sqrt(Z/2))}return new de(j/se,k/se)}let ne=[];for(let L=0,z=V.length,E=z-1,j=L+1;L<z;L++,E++,j++)E===z&&(E=0),j===z&&(j=0),ne[L]=$(V[L],V[E],V[j]);let oe=[],ve,K=ne.concat();for(let L=0,z=R.length;L<z;L++){let E=R[L];ve=[];for(let j=0,k=E.length,se=k-1,M=j+1;j<k;j++,se++,M++)se===k&&(se=0),M===k&&(M=0),ve[j]=$(E[j],E[se],E[M]);oe.push(ve),K=K.concat(ve)}for(let L=0;L<g;L++){let z=L/g,E=p*Math.cos(z*Math.PI/2),j=f*Math.sin(z*Math.PI/2)+v;for(let k=0,se=V.length;k<se;k++){let M=G(V[k],ne[k],j);me(M.x,M.y,-E)}for(let k=0,se=R.length;k<se;k++){let M=R[k];ve=oe[k];for(let U=0,H=M.length;U<H;U++){let N=G(M[U],ve[U],j);me(N.x,N.y,-E)}}}let re=f+v;for(let L=0;L<X;L++){let z=u?G(P[L],K[L],re):P[L];T?(A.copy(x.normals[0]).multiplyScalar(z.x),C.copy(x.binormals[0]).multiplyScalar(z.y),b.copy(_[0]).add(A).add(C),me(b.x,b.y,b.z)):me(z.x,z.y,0)}for(let L=1;L<=h;L++)for(let z=0;z<X;z++){let E=u?G(P[z],K[z],re):P[z];T?(A.copy(x.normals[L]).multiplyScalar(E.x),C.copy(x.binormals[L]).multiplyScalar(E.y),b.copy(_[L]).add(A).add(C),me(b.x,b.y,b.z)):me(E.x,E.y,d/h*L)}for(let L=g-1;L>=0;L--){let z=L/g,E=p*Math.cos(z*Math.PI/2),j=f*Math.sin(z*Math.PI/2)+v;for(let k=0,se=V.length;k<se;k++){let M=G(V[k],ne[k],j);me(M.x,M.y,d+E)}for(let k=0,se=R.length;k<se;k++){let M=R[k];ve=oe[k];for(let U=0,H=M.length;U<H;U++){let N=G(M[U],ve[U],j);T?me(N.x,N.y+_[h-1].y,_[h-1].x+E):me(N.x,N.y,d+E)}}}function ce(L,z){let E=L.length;for(;--E>=0;){let j=E,k=E-1;k<0&&(k=L.length-1);for(let se=0,M=h+2*g;se<M;se++){let U=X*se,H=X*(se+1);w(z+j+U,z+k+U,z+k+H,z+j+H)}}}function me(L,z,E){l.push(L),l.push(z),l.push(E)}function O(L,z,E){F(L),F(z),F(E);let j=r.length/3,k=y.generateTopUV(i,r,j-3,j-2,j-1);Y(k[0]),Y(k[1]),Y(k[2])}function w(L,z,E,j){F(L),F(z),F(j),F(z),F(E),F(j);let k=r.length/3,se=y.generateSideWallUV(i,r,k-6,k-3,k-2,k-1);Y(se[0]),Y(se[1]),Y(se[3]),Y(se[1]),Y(se[2]),Y(se[3])}function F(L){r.push(l[3*L+0]),r.push(l[3*L+1]),r.push(l[3*L+2])}function Y(L){s.push(L.x),s.push(L.y)}(function(){let L=r.length/3;if(u){let z=0,E=X*z;for(let j=0;j<J;j++){let k=D[j];O(k[2]+E,k[1]+E,k[0]+E)}z=h+2*g,E=X*z;for(let j=0;j<J;j++){let k=D[j];O(k[0]+E,k[1]+E,k[2]+E)}}else{for(let z=0;z<J;z++){let E=D[z];O(E[2],E[1],E[0])}for(let z=0;z<J;z++){let E=D[z];O(E[0]+X*h,E[1]+X*h,E[2]+X*h)}}i.addGroup(L,r.length/3-L,0)})(),(function(){let L=r.length/3,z=0;ce(V,z),z+=V.length;for(let E=0,j=R.length;E<j;E++){let k=R[E];ce(k,z),z+=k.length}i.addGroup(L,r.length/3-L,1)})()}this.setAttribute("position",new Ae(r,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new el[r.type]().fromJSON(r)),new n(i,e.options)}},O0={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new de(s,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*s],g=e[3*s+1],m=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(u,1-f),new de(v,1-m)]:[new de(o,1-l),new de(h,1-d),new de(p,1-f),new de(g,1-m)]}},Rh=class n extends xr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ph=class n extends xr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},va=class n extends rt{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new B,f=new de;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let m=s+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<r;v++){let g=v*(i+1);for(let m=0;m<i;m++){let y=m+g,_=y,x=y+i+1,C=y+i+2,A=y+1;o.push(_,x,A),o.push(x,C,A)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Lh=class n extends rt{constructor(e=new il([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Oi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=f.length;g<m;g++){let y=f[g];Oi.isClockWise(y)===!0&&(f[g]=y.reverse())}let v=Oi.triangulateShape(p,f);for(let g=0,m=f.length;g<m;g++){let y=f[g];p=p.concat(y)}for(let g=0,m=p.length;g<m;g++){let y=p[g];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){let y=v[g],_=y[0]+d,x=y[1]+d,C=y[2]+d;i.push(_,x,C),l+=3}}this.setIndex(i),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(s,3)),this.setAttribute("uv",new Ae(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Ih=class n extends rt{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,p=[],f=[],v=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let A=C/t;d.x=-e*Math.cos(r+A*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(r+A*s)*Math.sin(a+_*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+x,1-_),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],C=h[m+1][y],A=h[m+1][y+1];(m!==0||a>0)&&p.push(_,x,A),(m!==i-1||l<Math.PI)&&p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Dh=class n extends xr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Uh=class n extends rt{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new B,d=new B,u=new B;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let v=f/r*s,g=p/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,g=(r+1)*(p-1)+f-1,m=(r+1)*(p-1)+f,y=(r+1)*p+f;a.push(v,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Nh=class n extends rt{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new B,u=new B,p=new B,f=new B,v=new B,g=new B,m=new B;for(let _=0;_<=i;++_){let x=_/i*s*Math.PI*2;y(x,s,a,e,p),y(x+.01,s,a,e,f),g.subVectors(f,p),m.addVectors(f,p),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let C=0;C<=r;++C){let A=C/r*Math.PI*2,b=-t*Math.cos(A),T=t*Math.sin(A);d.x=p.x+(b*m.x+T*v.x),d.y=p.y+(b*m.y+T*v.y),d.z=p.z+(b*m.z+T*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(_/i),h.push(C/r)}}for(let _=1;_<=i;_++)for(let x=1;x<=r;x++){let C=(r+1)*(_-1)+(x-1),A=(r+1)*_+(x-1),b=(r+1)*_+x,T=(r+1)*(_-1)+x;o.push(C,A,T),o.push(A,b,T)}function y(_,x,C,A,b){let T=Math.cos(_),S=Math.sin(_),P=C/x*_,R=Math.cos(P);b.x=A*(2+R)*.5*T,b.y=A*(2+R)*S*.5,b.z=A*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Oh=class n extends rt{constructor(e=new Ko(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new de,h=new B,d=[],u=[],p=[],f=[];function v(g){h=e.getPointAt(g/t,h);let m=a.normals[g],y=a.binormals[g];for(let _=0;_<=r;_++){let x=_/r*Math.PI*2,C=Math.sin(x),A=-Math.cos(x);l.x=A*m.x+C*y.x,l.y=A*m.y+C*y.y,l.z=A*m.z+C*y.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(s===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let y=(r+1)*(g-1)+(m-1),_=(r+1)*g+(m-1),x=(r+1)*g+m,C=(r+1)*(g-1)+m;f.push(y,_,C),f.push(_,x,C)}})()})(),this.setIndex(f),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new el[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Bh=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new B,s=new B;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let g=o.getX(p+v),m=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,g),s.fromBufferAttribute(a,m),zd(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),zd(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};$1=Object.freeze({__proto__:null,BoxGeometry:as,CapsuleGeometry:Mh,CircleGeometry:pa,ConeGeometry:Sh,CylinderGeometry:hs,DodecahedronGeometry:wh,EdgesGeometry:Th,ExtrudeGeometry:Ch,IcosahedronGeometry:Rh,LatheGeometry:tl,OctahedronGeometry:Ph,PlaneGeometry:_r,PolyhedronGeometry:xr,RingGeometry:va,ShapeGeometry:Lh,SphereGeometry:Ih,TetrahedronGeometry:Dh,TorusGeometry:Uh,TorusKnotGeometry:Nh,TubeGeometry:Oh,WireframeGeometry:Bh}),nl=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};us=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fh=class extends us{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gu:s=e,o=2*t-i;break;case Wu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gu:a=e,l=2*i-t;break;case Wu:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),v=f*f,g=v*f,m=-u*g+2*u*v-u*f,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*f+1,_=(-1-p)*g+(1.5+p)*v+.5*f,x=p*g-p*v;for(let C=0;C!==o;++C)s[C]=m*a[h+C]+y*a[c+C]+_*a[l+C]+x*a[d+C];return s}},kh=class extends us{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},zh=class extends us{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case Jc:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&B0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bi.prototype.TimeBufferType=Float32Array,Bi.prototype.ValueBufferType=Float32Array,Bi.prototype.DefaultInterpolation=Jc;mr=class extends Bi{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool",mr.prototype.ValueBufferType=Array,mr.prototype.DefaultInterpolation=Lo,mr.prototype.InterpolantFactoryMethodLinear=void 0,mr.prototype.InterpolantFactoryMethodSmooth=void 0;Hh=class extends Bi{};Hh.prototype.ValueTypeName="color";Vh=class extends Bi{};Vh.prototype.ValueTypeName="number";Gh=class extends us{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(s,0,a,c-o,a,c,l);return s}},rl=class extends Bi{InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion",rl.prototype.InterpolantFactoryMethodSmooth=void 0;gr=class extends Bi{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="string",gr.prototype.ValueBufferType=Array,gr.prototype.DefaultInterpolation=Lo,gr.prototype.InterpolantFactoryMethodLinear=void 0,gr.prototype.InterpolantFactoryMethodSmooth=void 0;Wh=class extends Bi{};Wh.prototype.ValueTypeName="vector";jh=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},F0=new jh,Xh=class{constructor(e){this.manager=e!==void 0?e:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xh.DEFAULT_MATERIAL_NAME="__DEFAULT";sl=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},al=class extends sl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vc=new Re,Hd=new B,Vd=new B,qh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Y1=new Re,Z1=new B,J1=new B,$h=class extends qh{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},K1=new Re,Q1=new Re,ev=new Re,tv=new B,iv=new tn,nv=new B,rv=new B,sv=new B,av=new tn,ov=new B,lv=new B,ou="\\[\\]\\.:\\/",k0=new RegExp("["+ou+"]","g"),yc="[^"+ou+"]",z0="[^"+ou.replace("\\.","")+"]",H0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",yc)+/(WCOD+)?/.source.replace("WCOD",z0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc)+"$"),V0=["material","materials","bones","map"],ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=H0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);V0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(n,e,t){let i=t||ct.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];cv=new Float32Array(1),Gd=new Re,ps=class{constructor(e,t,i=0,r=1/0){this.ray=new yr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(e,t=!0,i=[]){return Yh(e,this,i,t),i.sort(Wd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Yh(e[r],this,i,t);return i.sort(Wd),i}};hv=new de,uv=new B,dv=new B,pv=new B,fv=new B,mv=new Re,gv=new Re,vv=new B,yv=new Ie,_v=new Ie,xv=new B,bv=new B,Mv=new B,Sv=new B,wv=new ha,Tv=new Fi,Ev=new B;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169")});function wa(n){let e=n.power;return fg[Math.max(n.rebirth>=7?7:n.rebirth>=4?6:n.rebirth>=2?5:n.rebirth>0?4:0,e>=3e3?7:e>=1600?6:e>=900?5:e>=450?4:e>=200?3:e>=90?2:e>=25?1:0)]}function _l(n){return $e(.04*n.rebirth+Math.sqrt(n.power/St(n))*.88,0,1)}function Xi(n){return at.find(t=>Math.hypot(t.x-n.x,t.z-n.z)<1.86)?.id??-1}function xl(n){let e={},t=n&&typeof n=="object"?n:{};for(let i of["power","best","rebirth","reps","earned","coins","wins","duels","tier","combo"])e[i]=Tn(t[i]);return e.tier=Math.min(e.tier,4),e.rebirth=Math.min(e.rebirth,1e5),e.combo=Math.min(e.combo,20),e.best=Math.max(e.best,e.power),e.counts=[0,1,2,3].map(i=>Tn(t.counts?.[i])),e.claimed=Array.isArray(t.claimed)?[...new Set(t.claimed.filter(i=>typeof i=="string"&&i.length<=40||Number.isInteger(i)))].slice(0,200):[],e}function Ta(n){try{return JSON.parse(localStorage.getItem("kch.v1."+n))}catch{return null}}function _u(n,e){try{return localStorage.setItem("kch.v1."+n,JSON.stringify(e)),!0}catch{return!1}}function bl(n,e="main",t=Ta(e)){return{...xl(t),key:e,id:n,x:n?1.26:-1.26,z:2.4,vx:0,vz:0,yaw:n?-.1:.1,action:"idle",phase:0,elapsed:0,duration:0,speed:0,zone:-1,streak:0,lastRep:-1e4,target:null,auto:0,lock:0,lastTurn:0}}function Ip(n){return n.key?_u(n.key,xl(n)):!0}function Dp(n){let e=En(n);return!e||n.coins<e.price?!1:(n.tier++,n.coins-=e.price,!0)}function xu(n){return n.power<St(n)?!1:(n.power=0,n.rebirth++,n.streak=0,n.lastRep=-1e4,!0)}function Ea(n,e){n.coins=Math.min(1e12,n.coins+e)}function bu(n,e,t=0,i=!1){if(!e?.base||n.power<e.cost)return 0;let r=e.base*Rs[n.tier].rate*vl(n),s=r*(1+(t>=20?.5:t>=10?.3:t>=5?.2:0)),a=Math.max(Math.round(s),t>=5?Math.round(r)+1:1);return i?a+Math.ceil(a/4):a}function Up(n,e,t,i){let r=at[e];if(!r?.base||n.power<r.cost)return!1;let s=pi(n),a=n.power>=St(n);n.streak=t-n.lastRep<1.6?Math.min(20,n.streak+1):1,n.lastRep=t,n.combo=Math.max(n.combo,n.streak);let o=bu(n,r,n.streak,i),l=r.coins+(n.streak%5===0?1:0);return n.power+=o,n.best=Math.max(n.best,n.power),n.earned+=l,Ea(n,l),n.reps++,n.counts[e]++,{added:o,coins:l,unlock:pi(n)>s,ascend:!a&&n.power>=St(n)}}function Mu(n){return String(n||"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)}function Np(n){return[Sa(n.x),Sa(n.z),Sa(n.yaw),yu.indexOf(n.action),Sa(n.phase),Sa(n.speed),n.power,n.rebirth,n.tier,n.wins,n.streak,n.reps]}function Op(n,e){if(!Array.isArray(e)||e.length!==12||!e.every(Number.isSafeInteger)||e[0]<-760||e[0]>760||Math.abs(e[1])>555||!yu[e[3]]||e[4]<0||e[4]>100)return!1;let t=e[0]/100,i=e[1]/100;return(!n.rx||Math.hypot(n.x-t,n.z-i)>4.4)&&(n.x=t,n.z=i),n.rx={x:t,z:i,yaw:$e(e[2],-650,650)/100,action:yu[e[3]],phase:e[4]/100,speed:Tn(e[5],100)/100},n.power=Tn(e[6]),n.rebirth=Tn(e[7],1e5),n.tier=Tn(e[8],4),n.wins=Tn(e[9]),n.streak=Tn(e[10],20),n.reps=Tn(e[11]),!0}function Bp(n,e){let t=n.rx;if(!t)return;let i=1-Math.exp(-e*13);n.x+=(t.x-n.x)*i,n.z+=(t.z-n.z)*i,n.yaw+=Ls(n.yaw,t.yaw)*i,n.speed+=(t.speed-n.speed)*i,t.action!==n.action&&(n.action=t.action,n.phase=t.phase);let r=t.phase-n.phase;r<-.45&&(r+=1),n.phase=(n.phase+r*i+1)%1}function Fp(n){let e=Math.floor(n/Tr),t=$e(n/Tr-e,0,1),i=e%2===0?1-Math.abs(2*t-1):Math.abs(2*t-1),r=[.5,.65,.38,.55,.72,.28,.59,.42][$e(e,0,hn-1)];return{turn:e,aim:r,cursor:i,delta:Math.abs(i-r)}}function kp(n,e){let t=n<=.082?10:n<=.175?6:n<=.28?3:1,i=Math.min(2,Math.floor(Math.sqrt(e.power/115))+(e.rebirth>0?1:0));return t+(t>=6?i:0)}var $e,Tn,qn,ji,at,Rs,En,St,vl,yl,fg,pi,et,Ps,$n,yu,Sa,Ls,Tr,hn,Yn=Ga(()=>{$e=(n,e,t)=>Math.max(e,Math.min(t,n)),Tn=(n,e=1e12)=>Number.isFinite(n)?$e(Math.floor(n),0,e):0,qn=["#28c5ff","#ff6938"],ji=["Синий","Рыжий"],at=[{id:0,x:-5.35,z:2.4,color:"#ffca24",name:"Гантели",verb:"Подъём",short:"Гантели",action:"curl",base:1,cost:0,coins:1,icon:"dumbbell",duration:.67},{id:1,x:5.35,z:2.4,color:"#ff6639",name:"Боксёрская груша",verb:"Удар",short:"Груша",action:"punch",base:2,cost:25,coins:2,icon:"boxing",duration:.54},{id:2,x:-5.35,z:-3.25,color:"#3bcbff",name:"Жим штанги",verb:"Жим",short:"Штанга",action:"barbell",base:4,cost:90,coins:3,icon:"bolt",duration:.72},{id:3,x:5.35,z:-3.25,color:"#49efa1",name:"Приседания",verb:"Присед",short:"Присед",action:"squat",base:7,cost:200,coins:5,icon:"flame",duration:.77},{id:4,x:0,z:-3.25,color:"#be77ff",name:"Перерождение",verb:"Возродиться",short:"Портал",action:"rebirth",base:0,icon:"portal"}],Rs=[{name:"База",price:0,rate:1},{name:"Сталь",price:30,rate:1.5},{name:"Кобальт",price:100,rate:2},{name:"Огонь",price:250,rate:2.5},{name:"Титан",price:500,rate:3}],En=n=>Rs[n.tier+1],St=n=>Math.round((450+300*n.rebirth+55*n.rebirth*n.rebirth)/5)*5,vl=n=>1+n.rebirth*.5,yl=n=>String(Math.round(n*100)/100).replace(".",",")+"×",fg=["Новичок","Атлет","Силач","Качок","Чемпион","Гигант","Легенда","Титан"];pi=n=>n.power>=200?3:n.power>=90?2:n.power>=25?1:0;et=n=>n>=1e9?(Math.floor(n/1e8)/10).toString().replace(".",",")+" млрд":n>=1e6?(Math.floor(n/1e5)/10).toString().replace(".",",")+" млн":n>=1e5?(Math.floor(n/100)/10).toString().replace(".",",")+" тыс.":(""+Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g," ");Ps=n=>/^[A-HJ-NP-Z2-9]{8}$/.test(n),$n=n=>n.slice(0,4)+" "+n.slice(4),yu=["idle","walk","curl","punch","barbell","squat","win","rebirth","duel","lose","run"],Sa=n=>Math.round(n*100);Ls=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n));Tr=1.65,hn=8});function uf(){let n=new It(36,1.6,.1,95);return n.position.set(0,8.3,18.55),n.lookAt(0,1.33,.35),n.updateMatrixWorld(),n}var Ba,Du,Oa,Uu,df=Ga(()=>{gs();Ba=216,Du=10;Oa=[],Uu=[];for(let n of[0,.9]){let e={};Uu.push(e);for(let[t,i]of Object.entries({idle:1,run:6,curl:6,punch:7,squat:6,barbell:6,duel:6,win:3,lose:1,rebirth:5})){e[t]=[Oa.length,i];for(let r=0;r<i;r++)Oa.push([t,i===1?.7:(r+.45)/i,n,t==="punch"?1.09:0,t==="run"?r*.075:2+r*.065])}}Oa.push(["bag",0,0,0,0])});var Nu={};mf(Nu,{arena2D:()=>Og});async function Og(n){let[e,t,i]=await Promise.all(["hall","blue","red"].map(Ng)),r=n.getContext("2d",{alpha:!1}),s=[t,i],a=uf(),o=new B,l=new ps,c=new si(new B(0,1,0),0),h=0,d=0,u=0,p=0,f=1,v=!0,g=1,m=(b,T,S)=>(o.set(b,T,S).project(a),[(o.x+1)*1152,(1-o.y)*720]),y=(b,T,S)=>{let P=m(b,T,S);return{x:P[0]*f+u,y:P[1]*f+p,show:!0}},_=(b,T)=>(l.setFromCamera({x:(b-u)/f/1152-1,y:1-(T-p)/f/720},a),!l.ray.intersectPlane(c,o)||Math.abs(o.z)>7.55||Math.abs(o.x)>10.25?null:{x:$e(o.x,-7.55,7.55),z:$e(o.z,-5.4,5.4)});function x(b,T,S,P,R,D=0,V=!1){r.save(),r.translate(S,P),D&&r.rotate(D),V&&r.scale(-1,1),r.drawImage(s[b],T%Du*Ba,Math.floor(T/Du)*Ba,Ba,Ba,-R/2,-R/2,R,R),r.restore()}function C(b,T,S){let P=y(b.x,0,b.z),R=y(b.x,1.38,b.z),D=Math.abs(P.y-R.y)/1.3;b.growth=_l(b);let V=b.growth>.53,G=Uu[Number(V)],X=b.action==="walk"?"run":b.action,[J,$]=G[X]||G.idle,ne=X==="run"?Math.floor(T*13)%$:Math.min($-1,Math.floor($*b.phase)),oe=D*3.94*(1+.18*(b.growth-(V?.9:0)));if(r.fillStyle="#06112799",r.strokeStyle=qn[b.id],r.lineWidth=2,r.beginPath(),r.ellipse(P.x,P.y,.78*D,.27*D,0,0,6.3),r.fill(),r.stroke(),X==="punch"){let K=b.yaw<0?-1:1,re=Math.sin(Math.PI*$e((b.phase-.443)/.557,0,1)),ce=R.x+K*(1.3+b.growth*.29+re*.17)*D;r.strokeStyle="#c2daf3",r.beginPath(),r.moveTo(ce,0),r.lineTo(ce,R.y-D),r.stroke(),x(0,Oa.length-1,ce,R.y,D*3.94,.09*re*K,K===-1)}let ve=X==="punch"||X==="run"?b.yaw<0:!1;x(b.id,J+ne,R.x,R.y+(V?.025:-.03)*D,oe,0,ve)}return{project:y,locate:_,render:(b,T,S)=>{let P=n.clientWidth||innerWidth,R=n.clientHeight||innerHeight;(P!==h||R!==d)&&(h=P,d=R,g=Math.max(.65,Math.min(devicePixelRatio,1.6,Math.sqrt(1e6/(h*d)))),n.width=Math.round(h*g),n.height=Math.round(d*g),r.setTransform(g,0,0,g,0,0),v=!0);let D=b.players[b.me],V=b.players[1-b.me],G=b.both||b.fight,X=m(D.x,1,D.z),J=m(V.x,1,V.z),$=G?.5:b.seen?.5*(1-$e((Math.hypot(D.x-V.x,D.z-V.z)-2.4)/3,0,1)):0,ne=X[0]+(J[0]-X[0])*$,oe=X[1]+(J[1]-X[1])*$,ve=Math.max(d/1440,h/2304,Math.min(d/917,h/(G?Math.abs(J[0]-X[0])+365:$>.3?560:396)));G&&Math.abs(X[0]-J[0])>h/ve-220&&(ve=Math.min(ve,h/(Math.abs(J[0]-X[0])+245)));let K=v?1:1-Math.exp(-S*9);f+=K*(ve-f);let re=2304*f>h?$e(h/2-ne*f,h-2304*f,0):(h-2304*f)*.5,ce=1440*f>d?$e(d*.5-oe*f,d-1440*f,0):(d-1440*f)*.5;if(u+=(re-u)*K,p+=(ce-p)*K,v=!1,r.fillStyle="#071636",r.fillRect(0,0,h,d),r.drawImage(e,u,p,2304*f,1440*f),D.target&&!G){let me=y(D.target.x,0,D.target.z);r.strokeStyle="#ffe575",r.lineWidth=3,r.beginPath(),r.ellipse(me.x,me.y,15,7,0,0,Math.PI*2),r.stroke()}for(let me of D.z>V.z?[V,D]:[D,V])(me===D||b.seen||G)&&C(me,T,!!b.fight)},mode:"Лёгкий режим",reset(){v=!0},dispose(){n.width=1,n.height=1}}}var Ng,Ou=Ga(()=>{gs();df();Yn();Ng=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src="./art/"+n+".webp"})});var Ws=new TextEncoder,gf=new TextDecoder,Rl=n=>crypto.getRandomValues(new Uint8Array(n)),ku=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),Pl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ll=()=>Array.from(Rl(8),n=>Pl[n&31]).join(""),js=(n=10)=>ku(Rl(n));async function zu(n,e){let t=crypto.subtle,i=await t.importKey("raw",Ws.encode(n),"PBKDF2",!1,["deriveBits"]),r=new Uint8Array(await t.deriveBits({name:"PBKDF2",hash:"SHA-256",iterations:18e4,salt:Ws.encode("ironduo/1/room")},i,384)),s="ironduo/1/"+ku(r.subarray(32))+"/",a=await t.importKey("raw",r.subarray(0,32),"AES-GCM",!1,["encrypt","decrypt"]);r.fill(0);let o=s+(e?"g":"h"),l=s+(e?"h":"g"),c=Ws.encode(l),h=Ws.encode(o);return{inbound:o,outbound:l,async seal(d){let u=Rl(12),p=new Uint8Array(await t.encrypt({name:"AES-GCM",iv:u,additionalData:c},a,Ws.encode(JSON.stringify(d)))),f=new Uint8Array(u.length+p.length);return f.set(u),f.set(p,u.length),f},async read(d){if(!(d.length<32||d.length>15500))try{let u=await t.decrypt({name:"AES-GCM",iv:d.subarray(0,12),additionalData:h},a,d.subarray(12));return JSON.parse(gf.decode(u))}catch{}}}}var Hu=[{url:"wss://demo.tbmq.io/mqtt",user:"demo"},{url:"wss://broker.emqx.io:8084/mqtt"}],Il=16384,vf=new TextEncoder,Xs=n=>{let e=vf.encode(n);return[e.length>>8,e.length&255,...e]};function Dl(n,e,t=[]){let i=e.length+t.length,r=[n];do{let a=i&127;i>>>=7,r.push(a|(i?128:0))}while(i);let s=new Uint8Array(r.length+e.length+t.length);return s.set(r),s.set(e,r.length),s.set(t,r.length+e.length),s}var Wa=class{constructor(e,t,i,r,s,a,o){this.broker=e,this.id=t,this.inbound=Xs(i),this.outbound=Xs(r),this.onReady=s,this.receive=a,this.onDown=o,this.failures=this.retryAt=0,this.ready=!1}tick(e){if(!this.ws){e>=this.retryAt&&this.dial(e);return}if(this.deadline&&e>this.deadline)return this.drop();this.ready&&e>=this.nextPing&&(this.nextPing=e+18e3,this.deadline=e+9e3,this.write(new Uint8Array([192,0])))}dial(e){this.deadline=e+9500,this.buf=new Uint8Array(0),this.subscribing=!1;let{url:t,user:i}=this.broker;try{let r=this.ws=new WebSocket(t,"mqtt");r.binaryType="arraybuffer",r.onopen=()=>{r===this.ws&&this.write(Dl(16,[...Xs("MQTT"),4,i?130:2,0,36,...Xs(this.id),...i?Xs(i):[]]))},r.onmessage=s=>{r===this.ws&&this.ingest(new Uint8Array(s.data))},r.onerror=r.onclose=()=>{r===this.ws&&this.drop()}}catch{this.drop()}}write(e){let t=this.ws;if(!t||t.readyState!==1)return!1;if(t.bufferedAmount>32768)return this.drop(),!1;try{return t.send(e),!0}catch{return this.drop(),!1}}send(e){return this.ready&&e.length<Il-this.outbound.length&&this.write(Dl(48,this.outbound,e))}ingest(e){if(!e.length||e.length>Il*4)return this.drop();if(this.buf.length){let t=new Uint8Array(this.buf.length+e.length);t.set(this.buf),t.set(e,this.buf.length),e=t}for(this.buf=e;this.buf.length>=2&&this.ws;){let t=0,i=1,r;do{if(i>3)return this.drop();if(this.buf.length<=i)return;r=this.buf[i],t|=(r&127)<<7*(i++-1)}while(r&128);if(t>Il)return this.drop();if(this.buf.length<i+t)return;let s=this.buf[0],a=this.buf.subarray(i,i+t);if(this.buf=this.buf.subarray(i+t),!this.ready&&!this.subscribing&&s===32){if(t!==2||a[0]!==0||a[1]!==0)return this.drop();this.subscribing=!0,this.write(Dl(130,[0,1,...this.inbound,0]))}else if(this.subscribing&&s===144){if(t!==3||a[0]!==0||a[1]!==1||a[2]!==0)return this.drop();this.subscribing=!1,this.ready=!0,this.failures=this.deadline=0,this.nextPing=Date.now()+18e3,this.onReady(this)}else this.ready&&s===208&&t===0?this.deadline=0:this.ready&&s===48&&t>this.inbound.length&&this.inbound.every((o,l)=>o===a[l])&&this.receive(this,a.subarray(this.inbound.length))}}drop(){this.close();let e=Math.min(3e4,1150*2**Math.min(this.failures++,5));this.retryAt=Date.now()+e*(.85+Math.random()*.3),this.onDown(this)}close(){let e=this.ws;if(this.ws=null,this.ready=!1,this.buf=new Uint8Array(0),!!e){e.onmessage=e.onclose=e.onerror=e.onopen=null;try{e.readyState===1&&e.send(new Uint8Array([224,0])),e.close()}catch{}}}};var ja=class{constructor(e,t,i,r,s){this.token=e,this.signal=t,this.up=i,this.receive=r,this.down=s,this.pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.cloudflare.com:3478"}]}),this.pc.oniceconnectionstatechange=()=>{["failed","closed","disconnected"].includes(this.pc.iceConnectionState)&&this.fail()},this.pc.onconnectionstatechange=()=>{["closed","failed"].includes(this.pc.connectionState)&&this.fail()},this.pc.ondatachannel=a=>this.bind(a.channel),this.timeout=setTimeout(()=>this.fail(),17e3)}bind(e){if(this.closed||this.dc||e.label!=="iron/1")return e.close();this.dc=e,e.binaryType="arraybuffer",e.onclose=e.onerror=()=>this.fail(),e.onmessage=({data:i})=>{!this.closed&&i instanceof ArrayBuffer&&i.byteLength<=15500&&this.receive(this,new Uint8Array(i))};let t=()=>{this.closed||this.ready||e.readyState!=="open"||(clearTimeout(this.timeout),this.ready=!0,this.up(this))};e.onopen=t,t()}async start(e){try{let t=this.pc;if(e?await t.setRemoteDescription({type:"offer",sdp:e}):this.bind(t.createDataChannel("iron/1")),this.closed)return;let i=e?await t.createAnswer():await t.createOffer();if(await t.setLocalDescription(i),this.closed||(t.iceGatheringState!=="complete"&&(await new Promise(r=>{this.gathered=r,this.limit=setTimeout(r,2100),t.onicegatheringstatechange=()=>{t.iceGatheringState==="complete"&&r()}}),clearTimeout(this.limit)),this.closed))return;t.onicegatheringstatechange=null,this.signal(this,t.localDescription.sdp)}catch{this.fail()}}async answer(e){if(!(this.closed||this.answered)){this.answered=!0;try{await this.pc.setRemoteDescription({type:"answer",sdp:e})}catch{this.fail()}}}send(e){if(this.ready&&this.dc.readyState==="open"&&this.dc.bufferedAmount<32768)try{return this.dc.send(e),!0}catch{}return this.fail(),!1}fail(){this.closed||(this.close(),this.down(this))}close(){this.closed||(this.closed=!0,this.ready=!1,clearTimeout(this.timeout),clearTimeout(this.limit),this.gathered?.(),this.dc&&(this.dc.onopen=this.dc.onclose=this.dc.onerror=this.dc.onmessage=null,this.dc.close()),this.pc.ondatachannel=this.pc.onicegatheringstatechange=this.pc.onconnectionstatechange=this.pc.oniceconnectionstatechange=null,this.pc.close())}};var Gt=()=>Date.now(),Ul=n=>typeof n=="string"&&/^[0-9a-f]{20}$/.test(n),Nl=n=>Number.isSafeInteger(n)&&n>0,Xa=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),yf=2048,_f=new TextEncoder,qa=class{constructor({onStatus:e=()=>{},onMessage:t=()=>{},relayOnly:i=!1}={}){this.onStatus=e,this.onMessage=t,this.relayOnly=i}get transport(){return this.session?.transport||""}async start(e,t){this.close();let i=this.run={};if(e=String(e||"").trim().toUpperCase().replace(/[\s-]/g,""),e.length!==8||!Array.from(e).every(r=>Pl.includes(r))){this.onStatus("error","Проверь код комнаты из восьми символов");return}if(!globalThis.crypto?.subtle||!globalThis.WebSocket){this.onStatus("error","Открой игру по HTTPS в Safari или Chrome");return}this.onStatus("connecting","Подключаемся");try{let r=await zu(e,!!t);if(this.run!==i)return;this.session=new Ol(this,r,!!t),this.session.start()}catch{if(this.run!==i)return;this.close(),this.onStatus("error","Не удалось создать защищённое соединение")}}send(e){return this.session?.send(e)||!1}close(){this.run=null,this.session?.stop(!0),this.session=null}},Ol=class{constructor(e,t,i){this.room=e,this.channel=t,this.host=i,this.id=js(),this.rtc=!e.relayOnly&&typeof RTCPeerConnection=="function",this.started=Gt(),this.hiddenSince=document.hidden?this.started:0,this.expandAt=this.started+(i?5e3:2800),this.discovery=0,this.invitations=new Map,this.pending=0,this.rx=this.tx=Promise.resolve(),this.wires=Hu.map(r=>new Wa(r,"id"+js(),t.inbound,t.outbound,s=>this.up(s),(s,a)=>this.receive(s,a),s=>this.down(s))),this.tick=()=>this.update(Gt()),this.resume=()=>{if(!(this.stopped||document.hidden)){if(this.hiddenSince=0,(this.asleep||this.peer&&Gt()-this.peer.seen>5500)&&(this.pause(),this.asleep=!1,this.expandAt=this.discovery=0,this.peer&&(this.peer.nextRtc=0)),!this.relay?.ready)for(let r of this.wires)r.retryAt=0;this.tick(),this.flush(Gt(),!0)}},this.visibility=()=>{document.hidden?this.hiddenSince=Gt():this.resume()},this.pagehide=r=>{r.persisted?this.pause():this.stop(!0)},this.offline=()=>this.pause(),this.listeners=[[document,"visibilitychange",this.visibility],[window,"pageshow",this.resume],[window,"pagehide",this.pagehide],[window,"offline",this.offline],[window,"online",this.resume]]}start(){for(let[e,t,i]of this.listeners)e.addEventListener(t,i);this.timer=setInterval(this.tick,120),this.tick()}get transport(){return this.stopped||!this.connected?"":this.direct?.ready?"rtc":this.relay?.ready?"relay":""}status(e,t){this.stopped||e===this.lastStatus&&t===this.lastDetail||(this.lastStatus=e,this.lastDetail=t,this.room.onStatus(e,t))}up(e){this.relay?.ready||(this.relay=e),!this.connected&&!this.host&&(this.write(e,["join",this.id,"",this.rtc]),this.discovery=Gt()+3200),this.report(Gt())}down(e){this.relay===e?(this.relay=this.wires.find(t=>t.ready),this.expandAt=this.discovery=0,this.direct?.ready||(this.connected=!1)):this.relay||(this.expandAt=0),this.report(Gt())}report(e){if(this.transport)return this.status("connected","Вместе в зале");(!this.peer||e-this.peer.seen>2e4)&&this.relay?.ready?this.status("waiting",this.host?"Ждём друга":e-this.started<17e3?"Ищем комнату":"Проверь код. Хозяин комнаты должен быть в игре"):(this.peer||this.asleep||this.lastStatus==="waiting"||e-this.started>8500)&&this.status("reconnecting","Восстанавливаем связь")}update(e){if(this.stopped||this.asleep)return;if(this.hiddenSince&&e-this.hiddenSince>35e3)return this.pause();let t=this.peer?e-this.peer.seen:0;this.connected&&t>4900&&(this.direct?.ready&&(this.removeDirect(),this.flush(e,!0)),this.expandAt=0,t>8e3&&(this.connected=!1,this.discovery=0));for(let i of this.wires){if(this.connected&&this.relay?.ready&&t<4900){if(i!==this.relay){i.ws&&(i.ws.readyState!==0||e>=i.deadline)&&i.close();continue}}else if(i!==this.wires[0]&&e<this.expandAt)continue;if(i.tick(e),this.stopped)return}if(!this.host&&!this.connected&&e>=this.discovery){for(let i of this.wires)i.ready&&this.write(i,["join",this.id,"",this.rtc]);this.discovery=e+(e-this.started>6e4?7200:3200)}this.report(e),this.transport&&(this.host&&this.rtc&&this.peer.rtc&&!this.direct&&this.relay?.ready&&this.peer.nextRtc<=e&&t<4e3&&this.openDirect(js()),this.flush(e))}pause(){if(!(this.stopped||this.asleep)){this.asleep=!0,this.connected=!1,this.removeDirect();for(let e of this.wires)e.close();this.report(Gt())}}stop(e){if(!this.stopped){this.stopped=!0,clearInterval(this.timer);for(let[t,i,r]of this.listeners)t.removeEventListener(i,r);e&&this.peer?.bye&&(this.relay?.send(this.peer.bye),this.direct?.ready&&this.direct.send(this.peer.bye)),this.removeDirect();for(let t of this.wires)t.close();this.peer=null}}write(e,t){let i=t[2];this.tx=this.tx.then(async()=>{if(this.stopped)return;let r=await this.channel.seal(t);this.stopped||!e&&this.peer?.id!==i||(e?e.send(r):(!this.direct?.ready||!this.direct.send(r))&&this.relay?.send(r))}).catch(()=>{this.stopped||(this.stop(!1),this.room.onStatus("error","Ошибка защищённого соединения"))})}receive(e,t){this.stopped||this.pending>=25||(++this.pending,this.rx=this.rx.then(async()=>{if(this.stopped)return;let i=await this.channel.read(t);this.stopped||this.asleep||!e.ready||!Array.isArray(i)||this.read(e,i)}).catch(i=>console.error("Room callback:",i.message)).finally(()=>{--this.pending}))}read(e,[t,i,r,s,a]){let o=Gt();if(!Ul(i)||i===this.id||r!==this.id&&!(r===""&&t==="join")||t!=="game"&&t!=="leave"&&((!this.controlUntil||o>=this.controlUntil)&&(this.controlUntil=o+1500,this.controls=0),++this.controls>10))return;if(this.host&&(t==="join"||t==="accept")){if(e===this.direct)return;if(this.peer&&i!==this.peer.id&&o-this.peer.seen<15e3){this.write(e,["full",this.id,i]);return}if(t==="join"){let v=this.invitations.get(i);(!v||v.end<o)&&(this.invitations.size>=8&&this.invitations.delete(this.invitations.keys().next().value),v={code:js(),end:o+12e3},this.invitations.set(i,v)),this.write(e,["invite",this.id,i,v.code,this.rtc])}else{let v=this.invitations.get(i);if(!v||s!==v.code||o>=v.end)return;this.invitations.delete(i),this.write(e,["ready",this.id,i,s,this.rtc]),this.pair(i,a===!0,e,o)}return}if(!this.host&&!this.connected&&e!==this.direct){if(t==="full"){this.stop(!1),this.room.onStatus("full","В комнате уже двое");return}if(t==="invite"&&Ul(s)){this.invite={id:i,code:s},this.write(e,["accept",this.id,i,s,this.rtc]);return}if(t==="ready"&&this.invite?.id===i&&this.invite.code===s){this.pair(i,a===!0,e,o);return}}let l=this.peer;if(!l||i!==l.id)return;if(t==="leave"){this.invitations.clear(),this.peer=this.invite=null,this.connected=!1,this.removeDirect(),this.started=o,this.expandAt=o+4e3,this.discovery=o+600,this.report(o);return}if(t==="sdp"&&this.rtc&&l.rtc&&this.connected&&Ul(s)&&typeof a=="string"&&a.length<11e3&&/^m=application /m.test(a)&&(a.match(/^m=/gm)||[]).length===1){this.host?s===this.direct?.token&&this.direct.answer(a):!this.direct?.ready&&this.direct?.token!==s&&this.openDirect(s,a);return}if(t!=="game"||!Nl(s)||s<=l.high||!Array.isArray(a))return;let[c,h,d,u,p,f]=a;if(!(!Number.isSafeInteger(c)||c<0||c>l.sent||!Number.isSafeInteger(f)||f<0||f>l.version||h!==null&&(!Nl(p)||!Xa(h)||h.t!=="s")||!Array.isArray(u)||u.length>12||u.length&&(!Nl(d)||u.some(v=>!Xa(v)||v.t==="s")))&&(l.high=s,l.seen=o,e!==this.direct&&(this.relay=e),this.connected=!0,this.report(o),this.peer===l)){if(l.events.length&&l.events[0].i<=c){for(;l.events.length&&l.events[0].i<=c;)l.events.shift();l.events.length&&l.events[0].i>l.transmitted&&(l.urgent=!0)}f===l.version&&(l.unconfirmed=null);for(let v=0;v<u.length;++v)if(d+v===l.received+1&&(l.received++,this.room.onMessage(u[v]),this.peer!==l))return;u.length&&!l.ackAt&&(l.ackAt=o+110),h&&p>l.seenVersion&&(l.seenVersion=p,this.room.onMessage(h))}}pair(e,t,i,r){if(e!==this.peer?.id){this.removeDirect();let s=this.peer={id:e,rtc:t,nextRtc:0,high:0,seq:0,sent:0,received:0,events:[],transmitted:0,version:0,seenVersion:0,snapshot:null,nextState:0,nextEvent:0,retryAt:0,ackAt:0};this.channel.seal(["leave",this.id,e]).then(a=>{s.bye=a}).catch(()=>{})}this.peer.seen=r,this.invite=null,this.relay=i,this.connected=!0,this.report(r),this.flush(r,!0)}openDirect(e,t){this.removeDirect(),this.peer.nextRtc=Gt()+12e4;try{(this.direct=new ja(e,(r,s)=>{this.direct===r&&this.relay?.ready&&s.length<11e3&&this.write(this.relay,["sdp",this.id,this.peer.id,e,s])},()=>this.flush(Gt(),!0),(r,s)=>this.receive(r,s),r=>{r!==this.direct||this.stopped||(this.direct=null,this.relay?.ready||(this.connected=!1),this.flush(Gt(),!0),this.report(Gt()))})).start(t)}catch{this.rtc=!1}}removeDirect(){this.direct?.close(),this.direct=null}send(e){let t=this.peer;if(!t||!this.connected||this.stopped||!Xa(e))return!1;let i;try{let r=JSON.stringify(e);if(i=_f.encode(r).length,i>yf)return!1;e=JSON.parse(r)}catch{return!1}if(!Xa(e))return!1;if(e.t==="s")++t.version,t.unconfirmed=e,t.snapshot=e;else{if(t.events.length>=32)return!1;t.events.push({i:++t.sent,message:e,size:i}),t.urgent=!0}return this.flush(Gt()),!0}flush(e,t=!1){let i=this.peer;if(!i||!this.transport)return;let r=this.transport==="rtc",s=i.events.length&&(t||i.urgent&&e>=i.nextEvent||e>=i.retryAt);i.unconfirmed&&(t||e>=i.retryState)&&(i.snapshot=i.unconfirmed);let a=i.snapshot&&(t||s||e>=i.nextState);if(!t&&!s&&!a&&!(i.ackAt&&e>=i.ackAt)&&e<i.heartbeat)return;let o=[];if(s){let l=0;for(let c of i.events){if(o.length===12||l+c.size>4600)break;l+=c.size,o.push(c.message)}i.urgent=!1,i.transmitted=i.events[0].i+o.length-1,i.nextEvent=e+(r?50:220),i.retryAt=e+(r?750:1350)}this.write(null,["game",this.id,i.id,++i.seq,[i.received,a?i.snapshot:null,o.length?i.events[0].i:0,o,a?i.version:0,i.seenVersion]]),a&&(i.snapshot=null,i.retryState=e+4800,i.nextState=e+(r?120:450)),i.ackAt=0,i.heartbeat=e+2350}};gs();gs();var Mr=Math.PI,rn=2*Mr,{sin:Ke,cos:Qt,sqrt:du,abs:zi,min:jn,max:Sn}=Math,Hi=(n,e=0,t=1)=>Sn(e,jn(t,n)),Si=(n,e,t)=>n+(e-n)*t;function pl(n){return n=Hi(n),n*n*(3-2*n)}function bs(n,e,t){return pl((n-e)/(t-e))}function Vn(n,e,t,i,r){return bs(n,e,t)*(1-bs(n,i,r))}var Vi=()=>new B,mp=new Map;function G0(n){let e=mp.get(n);return e||mp.set(n,e=new Ie(n)),e}var Ms=1581377,Ss=1054511,hi=16776436,pu=14149375,Xn=16757278,cu=16772195,W0=[{skin:16754026,shadow:15041610,hair:5318946,shine:7354151,dark:2692899,top:1463542,edge:4361471,shade:733085,sign:hi,band:1075960,seam:6344447,neon:2747903,hi:10682367},{skin:16750941,shadow:14250043,hair:13709841,shine:15683095,dark:8200216,top:15933749,edge:16732729,shade:10817577,sign:16768036,band:16740365,seam:16758316,neon:16749836,hi:16772454}];function vs(n,e){return[n[0]-e[0],n[1]-e[1],n[2]-e[2]]}function ul(n,e,t){return[Si(n[0],e[0],t),Si(n[1],e[1],t),Si(n[2],e[2],t)]}function j0(n,e,t){let i=du(n*n+e*e+t*t)||1;return[n/i,e/i,t/i]}function lu(n,e){return j0(n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0])}var hu=class{p=[];n=[];c=[];ix=[];add(e,t,i,r=1){let s=G0(i),a=this.p.length/3;return this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.c.push(s.r*r,s.g*r,s.b*r),a}quad(e,t,i,r,s,a=1){let o=lu(vs(t,e),vs(r,e)),l=this.add(e,o,s,a);this.add(t,o,s,a),this.add(i,o,s,a),this.add(r,o,s,a),this.ix.push(l,l+1,l+2,l,l+2,l+3)}box(e,t,i,r,s,a,o,l=0,c=0,h=0,d=0,u=!1){let p=[s*.5,a*.5,o*.5];l=jn(l,...p.map(y=>y*.995));let f=p.map(y=>y-l),v=(c||h||d)&&new Re().makeRotationFromEuler(new li(c,h,d)).elements,g=y=>v?[v[0]*y[0]+v[4]*y[1]+v[8]*y[2],v[1]*y[0]+v[5]*y[1]+v[9]*y[2],v[2]*y[0]+v[6]*y[1]+v[10]*y[2]]:y,m=p.map((y,_)=>l?u?[-y,-y+.58*l,-f[_],f[_],y-.58*l,y]:[-y,-f[_],f[_],y]:[-y,y]);for(let y=0;y<3;y++)for(let _=-1;_<=1;_+=2){let x=(y+1)%3,C=(y+2)%3,A=m[x].length;for(let b=0;b<A;b++)for(let T=0;T<A;T++){let S=[0,0,0],P=[0,0,0];if(S[y]=_*p[y],S[x]=_*m[x][T],S[C]=m[C][b],P[y]=_,l){for(let G=0;G<3;G++){let X=Hi(S[G],-f[G],f[G]);P[G]=S[G]-X,S[G]=X}let V=1/du(P[0]**2+P[1]**2+P[2]**2);for(let G=0;G<3;G++)P[G]*=V,S[G]+=P[G]*l}let R=g(S),D=this.add([R[0]+t,R[1]+i,R[2]+r],g(P),e);T&&b&&this.ix.push(D-A-1,D-A,D,D-A-1,D,D-1)}}}sheet(e,t,i=0,r=!0){let s=e[0].length;for(let a=0;a<e.length-1;a++){let o=e[a],l=e[a+1],c=i?o.map((h,d)=>{let u=r?(d+s-1)%s:Sn(0,d-1),p=r?(d+1)%s:jn(s-1,d+1);return lu(vs(ul(o[p],l[p],.5),ul(o[u],l[u],.5)),vs(l[d],h))}):null;for(let h=0;h<s-(r?0:1);h++){let d=(h+1)%s,u=typeof t=="function"?t(a,h):t[a];if(!i){this.quad(o[h],o[d],l[d],l[h],u);continue}let p=lu(vs(o[d],o[h]),vs(l[h],o[h])),f=ul(p,c[h],i),v=ul(p,c[d],i),g=this.add(o[h],f,u);this.add(o[d],v,u),this.add(l[d],v,u),this.add(l[h],f,u),this.ix.push(g,g+1,g+2,g,g+2,g+3)}}}profile(e,t=12,i=1,r=.55,s=!1){let a=l=>Math.sign(l)*zi(l)**i,o=e.map(([l,c,h,,d=0,u=0])=>Array.from({length:t},(p,f)=>{let v=rn*(f+.5)/t,g=u+c*a(Ke(v)),m=d+h*a(Qt(v));return s?[l,-g,m]:[g,l,m]}));this.sheet(o,e.map(l=>l[3]),r);for(let l of[!1,!0]){let c=l?o.length-1:0,h=o[c],d=l?1:-1,u=s?[d,0,0]:[0,d,0],p=this.p.length/3;for(let f of h)this.add(f,u,e[c][3]);for(let f=1;f<t-1;f++)this.ix.push(p,p+f+(l?0:1),p+f+(l?1:0))}}emblem(e,t,i,r=0,s=i){let a=e.map(l=>new de(l[0],l[1]));Oi.isClockWise(a)&&a.reverse();let o=this.p.length/3;for(let l of a)this.add([l.x,l.y,t],[0,0,1],i);for(let[l,c,h]of Oi.triangulateShape(a,[]))this.ix.push(o+l,o+c,o+h);if(r)for(let l=0;l<a.length;l++){let c=a[l],h=a[(l+1)%a.length];this.quad([c.x,c.y,t-r],[h.x,h.y,t-r],[h.x,h.y,t],[c.x,c.y,t],s)}}geometry(){let e=new rt;return e.setAttribute("position",new Ae(this.p,3)),e.setAttribute("normal",new Ae(this.n,3)),e.setAttribute("color",new Ae(this.c,3)),e.setIndex(this.ix),e.computeBoundingSphere(),e}};function ys(n){let e=new hu;return n(e),e.geometry()}function fu(n,e,t,i,r,s,a){let o=[[-.24,.52],[.48,.52],[.08,.1],[.48,.1],[-.36,-.62],[-.09,-.07],[-.49,-.07]];n.emblem(o.map(([l,c])=>[e+l*r,t+c*r]),i,s,.014,a)}function X0(n,e,t){let i=t?-1:1;n.box(e.dark,0,.135,-.105,.648,.357,.391,.075),n.profile([[.167,.318,.291,e.dark],[.217,.335,.307,e.hair],[.266,.328,.289,e.hair],[.329,.261,.218,e.hair]],24,.45,.68);function r(s,a=e.hair,o=e.shine){let l=s.map(([c,h,d,u,p,f])=>{let v=s[0],g=s[s.length-1];return f??=Math.atan2(v[0]-g[0],g[1]-v[1]),f*=i,Array.from({length:8},(m,y)=>{let _=rn*(y+.5)/8,x=u*Math.sign(Ke(_))*zi(Ke(_))**.68,C=p*Math.sign(Qt(_))*zi(Qt(_))**.68;return[c*i+Qt(f)*x,h+Ke(f)*x,d+C]})});n.sheet(l,(c,h)=>h===(t?6:0)&&c>0?o:a,.41)}for(let s of[-1,1])r([[.21*s,.16,-.14,.079,.121],[.309*s,.086,-.176,.074,.131],[.361*s,.039,-.238,.003,.005]],e.dark,e.hair),r([[.109*s,.197,-.117,.096,.156],[.261*s,.219,-.119,.099,.166],[.361*s,.229,-.139,.069,.139],[.443*s,.291,-.157,.003,.004]],e.dark,e.hair),r([[.054*s,.274,-.119,.115,.121],[.155*s,.354,-.157,.116,.144],[.221*s,.395,-.193,.092,.096],[.302*s,.441,-.312,.004,.003]]),r([[.073*s,.178,-.245,.121,.061],[.081*s,.052,-.268,.102,.053],[.153*s,-.087,-.293,.003,.002]],e.dark,e.hair);r([[-.129,.256,.035,.112,.155,1.15],[-.254,.284,.067,.104,.17,1.19],[-.346,.314,.091,.065,.132,1.02],[-.438,t?.414:.359,.014,.002,.002,.9]]),r([[.192,.249,.079,.086,.13,-1.32],[.29,.281,.11,.073,.157,-1.46],[.352,.264,.151,.058,.126,-1.98],[.386,.163,.22,.002,.002,-2.54]]),r([[-.023,.263,-.085,.158,.185,.2],[-.051,.377,-.06,.147,.159,.31],[-.119,.46,-.049,.088,.133,.49],[-.186,t?.549:.52,-.12,.002,.003,.71]]),r([[-.043,.234,.101,.103,.122,.67],[-.139,.316,.124,.105,.153,.86],[-.22,.375,.135,.076,.132,.81],[-.29,t?.492:.468,.07,.003,.003,.71]]),r([[.123,.211,.109,.119,.136,-.05],[.147,.309,.121,.139,.165,.023],[.148,.392,.115,.111,.14,.209],[.102,.466,.091,.066,.096,.535],[.032,t?.557:.545,.043,.002,.002,.75]]),r([[.093,.268,.231,.069,.056,1.18],[.032,.32,.264,.066,.076,1.531],[-.048,.294,.303,.048,.063,2.098],[-.104,t?.219:.152,.346,.002,.002,2.61]])}function q0(n,e,t){n.box(e.skin,0,-.036,0,.627,.474,.55,.059,0,0,0,!0),X0(n,e,t);for(let i of[-1,1])n.box(e.skin,.318*i,-.034,.032,.095,.153,.122,.036,.09,0,.08*i),n.box(e.dark,.311*i,.068,.14,.033,.178,.069,.012,.29);n.profile([[.116,.326,.3,e.shade],[.124,.342,.318,e.band],[.202,.342,.318,e.seam],[.211,.34,.315,e.band],[.218,.326,.304,e.band]],24,.385,.82),n.box(e.band,t?.244:-.244,.166,-.306,.136,.111,.133,.036,0,.2,t?.3:-.3)}function $0(n,e,t){let i=t?1:-1;for(let r=0;r<2;r++){let s=r?e.top:e.band,a=r?[[0,0,0,.065],[.085,-.009,-.046,.078],[.19,-.081,-.085,.09],[.247,-.086,-.123,.085]]:[[0,0,0,.071],[.115,.027,-.034,.089],[.224,.018,-.047,.097],[.327,.068,-.084,.102]],o=a.map(([l,c,h,d],u)=>{let p=u===a.length-1?.033:-.012;return[[i*(l-p),c-d*.5,h+.012],[i*(l+p),c+d*.5,h+.012],[i*(l+p),c+d*.5,h-.012],[i*(l-p),c-d*.5,h-.012]]});if(i>0)for(let l of o)l.reverse();n.sheet(o,(l,c)=>c===0||c===2?s:e.seam),n.quad(...o[o.length-1],s)}}function Y0(n){for(let e of[-1,1])n.box(1445398,.111*e,0,0,.073,.099,.058,.026),n.box(461593,.111*e,-.006,.017,.06,.076,.028,.013),n.box(hi,.111*e-.009,.017,.033,.021,.022,.008,.003)}function Z0(n,e){let t=e==="laugh",i=e==="frown",r=i?.107:t?.161:.157,s=(a,o=1,l=0,c=0)=>{let h=[];for(let d=0;d<=16;d++){let u=(d/8-1)*o+l,p=Sn(.01,1-u*u),v=(i?-.13-.04*u*u:-.113+.041*u*u+u*(t?-.011:.012))-(i?.026:t?.106:.097)*p**.69*(typeof a=="function"?a(u):a);h.push([u*r,v,.279+.006*p+c])}return h};n.sheet([s(1),s(0)],[i?5186077:2952469],0,!1),!i&&(n.sheet([s(t?.425:.474,.818,-.025,.0015),s(.111,.857,-.025,.0015)],[hi],0,!1),t?n.sheet([s(.925,.475,.096,.0015),s(a=>.687+.85*(a-.096)**2,.475,.096,.0015)],[16733792],0,!1):n.sheet([s(.908,.761,-.01,.0015),s(.53,.814,-.017,.0015)],[pu],0,!1))}function J0(n,e){let t=l=>Math.sign(l)*zi(l)**.68,r=(l,c,h,d=0)=>Array.from({length:40},(u,p)=>{let f=rn*p/40,v=t(Ke(f)),g=t(Qt(f));return[l*v,typeof h=="function"?h(v,g):h,c*g+d]}),s=(l,c)=>.504-(c>0?.127:.055)*(1-Hi(zi(l)/.64)**2.45)-.035*zi(l)**9,a=[r(.244,.16,.014),r(.269,.18,.061),r(.267,.179,.104),r(.297,.194,.205),r(.343,.214,.308,.004),r(.36,.218,(l,c)=>s(l,c)-.038,.006),r(.356,.222,(l,c)=>s(l,c)-.027,.005),r(.354,.22,s,.005),r(.333,.165,(l,c)=>Si(s(l,c),.535-.033*l*l,.62)),r(.275,.096,l=>.533-.025*l*l),r(.112,.046,.54)];for(let l of[a[8],a[9]])for(let c of l){if(c[2]<=0||zi(c[0])>.195)continue;let h=Ke(Mr*zi(c[0])/.195);c[1]+=.017*h,c[2]+=.032*h}n.sheet(a,(l,c)=>{let h=zi(a[7][c][0]+a[7][(c+1)%40][0])*.5;return l>=7&&h<.215?e.skin:l<1||l===5&&h<.215?e.shade:l===6&&h<.215||h>.335&&l>3?e.edge:e.top},.82),n.profile([[.453,.165,.132,e.skin],[.512,.146,.126,e.shadow],[.598,.135,.122,e.shadow],[.665,.146,.125,e.skin]],12,.72,.62);let o=n.p.length;fu(n,0,.276,.224,.155,e.sign,e.shade);for(let l=o;l<n.p.length;l+=3)n.p[l+2]+=.148*(n.p[l+1]-.276);for(let l of[-1,1])n.box(e.edge,l*.314,.197,-.025,.02,.228,.045,.007,0,0,-.33*l),n.box(e.edge,l*.051,.349,-.22,.116,.025,.009,.004,0,0,.435*l)}function K0(n,e){n.profile([[-.097,.273,.158,Ms],[-.02,.288,.19,Ms],[.038,.269,.19,Ss],[.074,.26,.184,Ss]],16,.55),n.box(e.edge,0,.039,.187,.095,.031,.016,.006)}function Q0(n){n.profile([[-.002,.291,.195,Xn],[.014,.291,.197,Ss],[.073,.288,.196,Xn],[.083,.286,.194,Xn]],16,.54),n.box(Xn,0,.042,.202,.153,.119,.048,.026),fu(n,0,.043,.231,.081,hi,14981146)}var gp=.296,vp=.288,yp=.135,uu=.318,_p=.348;function eg(n,e,t){n.profile([[-.312,.089,.09,e.skin,.015],[-.256,.107,.118,e.skin,.014],[-.165,.109,.112,e.skin]],12,.68),n.profile([[-.235,.133,.143,e.edge],[-.219,.141,.149,e.top],[-.198,.141,.151,Ms],[-.102,.139,.154,Ms],[.019,.137,.142,Ms]],12,.56),n.box(e.top,t*.134,-.093,-.012,.012,.214,.064,.004)}function tg(n,e){n.box(e.skin,0,-.016,.017,.192,.173,.198,.062),n.profile([[-.188,.073,.071,e.skin],[-.137,.085,.087,e.skin,-.012],[-.079,.099,.107,e.skin,-.008],[.009,.086,.091,e.skin]],12,.81),n.profile([[-.29,.09,.089,pu],[-.166,.095,.103,e.top,-.01],[-.146,.102,.106,hi,-.01],[-.135,.102,.107,e.top,-.011],[-.123,.103,.109,hi,-.011],[-.105,.105,.111,hi,-.011]],12,.66)}function ig(n,e,t){n.box(Ss,0,-.113,.054,.274,.044,.415,.019),n.box(hi,0,-.079,.054,.285,.055,.42,.024),n.box(e.top,0,-.025,.05,.269,.13,.398,.052),n.box(e.shade,0,.017,-.02,.245,.135,.252,.044),n.box(e.edge,0,-.008,.135,.246,.1,.178,.037,.215),n.box(hi,0,-.034,.199,.251,.077,.105,.031,.15),n.box(e.band,t*.133,-.014,.076,.017,.051,.165,.007,.235),n.box(hi,t*.136,-.013,.042,.016,.086,.051,.005,-.52);for(let i=0;i<3;i++)n.box(hi,0,.071-.014*i,.066+.041*i,.144,.018,.022,.007,.31,(i%2-.5)*.22)}function ng(n,e){n.profile([[-uu-.061,.055,.059,e.skin],[-.332,.097,.103,e.skin],[-.262,.114,.123,e.skin,.007],[-.207,.132,.148,e.skin,.023],[-.166,.13,.141,e.skin,.021],[-.094,.111,.119,e.skin,.006]],12,.8,.39),n.profile([[-.157,.077,.081,e.skin],[-.107,.137,.146,e.skin],[-.025,.159,.167,e.skin],[.053,.142,.155,e.skin],[.112,.093,.099,e.skin],[.128,.057,.065,e.skin]],12,.79,.29)}function rg(n,e){n.profile([[-.304,.084,.091,e.skin],[-.213,.094,.101,e.skin,.002],[-.108,.114,.123,e.skin,.001],[-.054,.116,.12,e.skin],[.019,.091,.098,e.skin],[.041,.072,.077,e.skin]],12,.77,.32),n.profile([[-.302,.104,.108,e.shade],[-.283,.112,.114,e.band],[-.235,.111,.117,e.edge],[-.219,.113,.119,e.shade],[-.213,.109,.114,e.band],[-.193,.114,.12,e.band]],12,.74,.6)}function sg(n,e,t){n.box(Ss,0,-.007,-.006,.218,.171,.198,.043);for(let i=0;i<4;i++){let r=(1.5-i)*.05*t,s=i===0?-.013:i===3?-.01:.003;n.box(e.skin,r,.051+s,.036,.049,.106,.119,.02),n.box(Ms,r,.01+s,.067,.05,.088,.079,.015)}n.box(e.skin,-.089*t,.041,.073,.074,.095,.075,.027,-.2,0,-.33*t),n.box(e.shade,0,-.066,.035,.211,.037,.126,.016)}function ag(n,e,t){n.box(e.shade,0,-.05,-.018,.253,.227,.227,.084),n.box(e.top,0,.049,.008,.308,.251,.286,.091,0,0,0,!0),n.box(e.edge,0,.089,.079,.214,.127,.155,.057),n.box(e.top,-t*.127,-.015,.068,.128,.184,.154,.06,-.06,0,.35*t),n.box(Ss,0,-.11,-.012,.263,.091,.234,.032),n.box(e.sign,0,-.106,.103,.147,.045,.017,.008),fu(n,0,.043,.163,.145,e.sign,e.shade)}function xp(n,e,t,i){let o=[e.neon,e.band,e.neon,Xn,e.neon][t],l=[3160405,8229048,e.top,Xn,9784831][t],c=[2567752,3950695,e.shade,6762769,2494788][t],h=[e.hi,pu,hi,cu,cu][t],d=(i?.197:.145)+.015*t,u=i?.705:.132,p=(i?.188:.131)+t*.009,f=u+p+.058,v=i?.029:.03,g=(m,y,_=16,x=.13)=>{let C=m.map(([A,b,T])=>[y*A,b,b,T]);if(y<0){C.reverse();let A=C[0][3];for(let b=0;b<C.length-1;b++)C[b][3]=C[b+1][3];C[C.length-1][3]=A}n.profile(C,_,1,x,!0)};g([[-f,v,12834811],[f,v,12834811]],1,12,.78);for(let m of[-1,1])i&&g([[.389,.033,3950695],[.662,.033,8229048]],m,12),g([[u-.022,.037,8229048],[u-.013,d*.41,12834811],[u+p+.009,d*.41,8229048],[u+p+.022,d*.34,12834811]],m,12),g([[u,d*.88,c],[u+.013,d,l],[u+.022,d,c],[u+p*.4,d,o],[u+p*.47,d*1.017,h],[u+p*.53,d*1.017,o],[u+p*.6,d,c],[u+p-.021,d,l],[u+p-.012,d,l],[u+p,d*.89,c]],m),g([[u+p+.001,d*.745,o],[u+p+.005,d*.725,o]],m),g([[u+p+.006,d*.61,l],[u+p+.011,d*.59,c]],m),g([[u+p+.012,d*.375,12834811],[u+p+.023,d*.302,8229048],[f-.003,d*.259,12834811],[f+.003,d*.211,3950695]],m,8)}function bp(n,e,t=!1){let i=t?14:11;for(let r=0;r<i;r++){let s=rn*r/i,a=r%3*.043,o=(t?.61:.115)+a,l=o+(t?.215:.118)+a,c=r%2?.026:.041,h=o+c,d=(u,p)=>[u*Qt(s)-p*Ke(s),u*Ke(s)+p*Qt(s)];n.emblem([d(o,0),d(h,c),d(l,0),d(h,-c)],0,r%3?e.hi:hi),r%2===0&&n.emblem([d(l,.062),d(l+c,.102),d(l+c*.6,.039)],0,Xn)}}var Gn=Vi(),_s=Vi(),xs=Vi(),Wn=Vi(),Mp=Vi(),og=new Re,ba=Vi();function Sp(n,e,t,i,r,s,a){Gn.subVectors(e,n);let o=Sn(1e-4,Gn.length());Gn.multiplyScalar(1/o),_s.set(r,s,a),_s.addScaledVector(Gn,-_s.dot(Gn)),_s.lengthSq()<1e-8&&_s.set(Gn.y,-Gn.x,0);let l=Hi((o*o+t**2-i**2)/(2*o),0,o),c=t**2-l**2,h=t*.43,d=Hi(.5+.5*c/(h*h)),u=c>=h*h?du(c):h*d*d*(2-d);ba.copy(n).addScaledVector(Gn,l).addScaledVector(_s.normalize(),u)}function dl(n,e,t,i,r,s=r){Wn.subVectors(e,t);let a=Sn(1e-4,Wn.length());Wn.multiplyScalar(1/a),zi(Wn.x)>.9999?xs.set(0,0,1):xs.set(1,0,0),xs.addScaledVector(Wn,-Wn.dot(xs)).normalize(),Mp.crossVectors(xs,Wn),n.quaternion.setFromRotationMatrix(og.makeBasis(xs,Wn,Mp)),n.position.copy(e),n.scale.set(r,a/i,s)}function wp(n,e,t,i,r,s){n.position.set(-.031*t*e,.664+.008*r-.047*i-.036*t,.073*t-.032*i),n.rotation.set(.105*t-.063*i,-e*(.408*t-.19*i),.021*t*e+.013*s,"YXZ")}function Tp(n,e,t,i,r,s){let a=.312+.122*r+(.1-.071*r)*t;n.position.set(e*a,.364+.126*t-.091*i+.009*s,.388+.36*t+.058*r-.078*i),n.rotation.set(.21+.966*t,-.11*e,-.196*e,"YXZ"),n.scale.setScalar(1+.259*r)}function Ep(n){n=n===1?1:0;let e=W0[n],t=n?-1:1,i=new ai;i.name=n?"Blaze":"Volt";let r=new ya({vertexColors:!0,specular:1380896,shininess:21}),s=new ya({vertexColors:!0,specular:5002097,shininess:32}),a=new ci({vertexColors:!0,transparent:!0,depthWrite:!1,side:Xd});a.forceSinglePass=!0;let o=new Set;function l(F,Y){let L=new ai;return L.name=Y,F.add(L),L}function c(F,Y,L,z=r){let E=typeof L=="function"?ys(L):L,j=new vt(E,z);return j.name=Y,F.add(j),o.add(E),j}let h=l(i,"Stance"),d=l(h,"Spine"),u=l(d,"Neck"),p=c(d,"Singlet",F=>J0(F,e)),f=c(h,"Shorts",F=>K0(F,e)),v=c(d,"Champion",Q0,s),g=l(u,"Head");g.position.y=.236,c(g,"Quiff",F=>q0(F,e,n));let m=c(g,"Ribbons",F=>$0(F,e,n));m.position.set(-t*.244,.166,-.303);let y=c(g,"Eyes",Y0);y.position.set(0,-.021,.257);let _=["grin","laugh","frown"].map(F=>c(g,F,Y=>Z0(Y,F))),x=[-1,0,1].map(F=>c(g,"Rank",Y=>{let L=Array.from({length:10},(z,E)=>{let j=rn*E/10,k=E%2?.016:.036;return[Ke(j)*k,Qt(j)*k]});Y.emblem(L,.322,F===0?cu:Xn,.012,12810515)},s)),C=-1,A=new rt,b=c(d,"Bar",A,s),T=c(h,"Power",F=>bp(F,e),a),S=c(h,"Level",F=>bp(F,e,!0),a),P=ys(F=>tg(F,e)),R=ys(F=>ng(F,e)),D=ys(F=>rg(F,e)),V=[-1,1].map(F=>{let Y=c(g,"Brow",L=>{let z=[[-.107,.026],[.09,.038],[.107,-.028],[-.086,-.022]];L.emblem(z.map(([E,j])=>[F*E,j]),.306,2430230,.041,1510936)});return{s:F,brow:Y,hip:Vi(),ankle:Vi(),origin:Vi(),target:Vi(),thigh:c(h,"Thigh",L=>eg(L,e,F)),calf:c(h,"Shin",P),foot:c(h,"Sneaker",L=>ig(L,e,F)),arm:c(d,"Deltoid",R),forearm:c(d,"Wrist",D),hand:c(d,"Grip",L=>sg(L,e,F)),glove:c(d,"Glove",L=>ag(L,e,F)),weight:c(d,"Dumbbell",A,s)}});function G(F){if(F===C)return;C=F;for(let L of[V[0].weight.geometry,b.geometry])o.delete(L)&&L.dispose();let Y=ys(L=>xp(L,e,F,!1));b.geometry=ys(L=>xp(L,e,F,!0)),o.add(Y),o.add(b.geometry);for(let L of V)L.weight.geometry=Y}let X="",J=0,$=t,ne=.25*n,oe=0,ve=0,K=0,re=new Dt;function ce(F){return F.set(0,.1745,.038),Tp(re,$,1,0,oe,ve),re.updateMatrix(),F.applyMatrix4(re.matrix),wp(re,$,1,0,K,ve),re.scale.setScalar(1),re.updateMatrix(),F.applyMatrix4(re.matrix)}function me(F=Vi(),Y=!0){return!Y&&X==="punch"?V[$>0?1:0].glove.localToWorld(F.set(0,.1745,.038)):h.localToWorld(ce(F))}function O(F={},Y=0,L=0){let z=F.action||"idle",E=!!F.reduced,j=Sn(0,Number(F.power)||0),k=Hi(F.growth??j/(j+150)),se=Sn(0,F.rebirth|0),M=Hi(F.phase||0),U=Hi(F.speed??1),H=z==="walk",N=z==="run",Z=H||N,W=z==="curl",ee=z==="duel",le=z==="punch",ue=F.outerLift?-t:t,pe=z==="barbell",he=z==="squat",be=z==="win",xe=z==="lose",je=z==="rebirth",we=Hi(F.tier|0,0,4);(W||ee||he||pe)&&G(we),X==="punch"&&J>.38&&(!le||J>M+.34)&&($*=-1);let Pe=E?0:Y+n*.83,Fe=Ke(Pe*3.2),Ot=Ke(Pe*2.1);K=Fe,ve=Ot,oe=k;let ot=W||ee||pe?Vn(M,.015,.475,.542,.99):0,ut=he?Vn(M,.01,.46,.525,.965):0,dt=pe?ot:0,qt=le?Vn(M,.17,.45,.482,.845):0,q=le?Vn(M,0,.165,.21,.351):0,qi=N?1.55+U*.77:.85+U*.76;Z&&(L<=0?ne=(Y*qi+.25*n)%1:ne=(ne+qi*jn(.1,L))%1);let $t=N?.69+.31*U:H?.38+.62*U:0,pt=N?.377:.58,zs=rn*(ne-pt*.5),er=-Ke(zs)*$t,tr=(N?-1:1)*Qt(2*zs)*$t,$i=be?.77+.23*Ke(Pe*6.8):0,gi=je?Vn(M,.075,.455,.545,.925):0,ir=E?0:be?.089*Sn(0,Ke(Pe*6.8))**2:.231*gi,Ci=Sn(ot,ut,qt,gi),Fa=pe?Vn(M,0,.084,.097,.24):0;h.scale.setScalar(1+.205*k+.023*jn(1,se)+(E?0:.049*gi)),h.rotation.y=je&&!E?rn*bs(M,.055,.912):0,wp(d,$,qt,q,Fe,Ot),Z&&(d.position.x=-.028*Ke(rn*ne)*$t),d.position.y+=ir-.282*ut-.064*Fa-.094*xe+(N?.014+tr*.041:tr*.017),d.position.z-=.224*ut+.043*xe,d.rotation.x+=.261*ut+.142*xe+(N?.184:.045*$t)-.048*ot*(W||ee)-.064*$i,d.rotation.y+=(N?.216:.146)*er+(ee?-.097*ue*ot:0),d.rotation.z+=.025*er-.046*xe;let{x:pn,y:Hs,z:ka}=d.position,{x:za,y:Lr,z:Ha}=d.rotation;f.position.copy(d.position),f.rotation.y=-.069*er,f.scale.set(1+.29*k,1+.065*k,1+.155*k);let Ir=1+.391*k,Vs=1+.043*k+.019*Fe+.092*dt;p.scale.set(Ir,Vs,1+.254*k+.038*Ci+.012*Fe),v.scale.set(1+.285*k,1,1+.188*k),v.visible=se>0,u.position.set(0,(he?.626:.611)+.022*k+.011*Fe-.029*xe-.027*dt,(he?.089:0)-.072*dt+.013*ot),u.rotation.set(-.127-za*.68-.096*dt+.056*ut+.276*xe-.116*$i+.011*Ot,-.77*Lr+.034*Ot,-.52*Ha+.015*Fe,"YXZ"),g.scale.setScalar(1+.026*k),m.rotation.set(.15*Ke(Pe*5.2)+.175*tr,.11*Ot-t*.39*$t,t*(.079*Ke(Pe*5.9)-.17*tr+.065*ot));let Va=(Pe+.75)%3.97,I=1-.952*Vn(Va,0,.055,.092,.166);y.scale.y=I*(1-.136*Ci-.34*xe);let Q=xe?2:be||je||n&&Ci<.75?1:0;for(let ye=0;ye<_.length;ye++)_[ye].visible=Q===ye;let ie=_[Q];ie.scale.y=1+.083*$i-.105*Ci,ie.position.y=.124*(ie.scale.y-1);for(let ye=0;ye<3;ye++)x[ye].visible=se>ye,x[ye].position.set((ye-.5*(jn(se,3)-1))*.076,.164,0);let ae=.378+.144*k,te=.431*Vs+.075*dt-.038*xe+.019*Ci,fe=.561+.135*k,Se=pe?.427+1.017*dt+.053*k:.479+.017*k,Te=pe?.329+.049*k+.102*Ke(Mr*dt)-.323*bs(dt,.797,1):-.154-.03*k;b.visible=pe||he,b.visible&&(b.position.set(0,Se,Te),b.scale.set(1+.233*k,1+.075*k,1+.075*k)),T.visible=!1,S.visible=!E&&je&&gi>.01,S.visible&&(S.position.set(0,1.122+ir,-.17),S.rotation.set(-.2,-h.rotation.y,.64*M,"YXZ"),S.scale.setScalar(.71+M*.94),a.opacity=jn(1,1.5*gi));for(let ye of V){let Me=ye.s;ye.brow.position.set(Me*.128,.057-.013*Ci+.015*$i+.007*xe,0),ye.brow.rotation.z=Me*(.399+.071*Ci-.169*$i-.746*xe);let Ce=(ne+(Me<0?.5:0))%1,Ee=er*Me,ke=Hi(Ce/pt),Ze=Hi((Ce-pt)/(1-pt)),it=Ze>0?-Qt(Mr*Ze)-.17*Ke(rn*Ze):1-2*ke,bt=Z?Ke(Mr*Ze):0,Je=N?.31:.194,ze=-.139,Xe=$t*(Ze>0?Si(Je,ze,pl(Ze))+(N?.391:.165)*Ke(rn*Ze):ze*(1-bs(ke,0,.158))+Je*bs(ke,.779,1)),_t=1+.155*k,De=Xe>0?.2615:-.1535,Le=(yp*Qt(Xe)+De*Ke(Xe)-.018*(Qt(Xe)+zi(Ke(Xe))-1))*_t,ii=Z?(N?.304:.229)*it*$t+(yp*Ke(Xe)+De*(1-Qt(Xe)))*_t:le?-.106*t*Me:.023*Me*t;ye.ankle.set(Me*(.184+.06*k+(he?.065:le?.043:0)),Le+ir+bt*(N?.163:.061)*$t,ii),ye.foot.position.copy(ye.ankle),ye.foot.rotation.set(Xe,Me*(Z?.036:.139+.154*ut),0,"YXZ"),ye.foot.scale.setScalar(_t),ye.hip.set(pn+Me*(.151+.047*k),Hs,ka+.013*Ee),Sp(ye.hip,ye.ankle,gp,vp,Me*(.15+.24*ut),0,1),dl(ye.thigh,ye.hip,ba,gp,1+.277*k),dl(ye.calf,ba,ye.ankle,vp,1+.191*k);let Gs=Me===$,nr=W||ee&&Me===ue,{origin:Cn,target:Rn,hand:rr,glove:sr,weight:Dr}=ye;Cn.set(Me*ae,te,0);let Yi=.395,Ri=-.644,Pi=-.93,Zi=.042,Ne=0,Ur=0,xt=.489+.2*k,Pt=-.041+.013*Ot*Me,vi=.154+.018*Fe;if(nr)xt=.565+.167*k-.03*ot+(ee?.079:0),Pt=-.096+(.493+(ee?.083:0))*ot,vi=.277+.014*we+.046*k+(.137+.014*k)*ot+.105*Ke(Mr*ot)+(ee?.036:0),Yi=.328,Ri=-1,Pi=-.379,Zi=-.44+.808*ot,Ne=Me*(.143-.07*ot),Ur=Me*.054*ot;else if(b.visible)xt=fe,Pt=Se,vi=Te,Yi=he?.826:.35+.402*dt,Ri=-1,Pi=he?.532:-.08,Zi=he?-.378:-.14+dt*.107;else if(le){if(Tp(sr,Me,Gs?qt:0,Gs?q:0,k,Ot),xt=sr.position.x*Me,Pt=sr.position.y,vi=sr.position.z,Yi=.642,Ri=-1,Pi=-.188,Gs&&!E&&M>.414&&M<.71){let yi=(M-.414)/.296;T.visible=!0,ce(T.position),T.position.x-=.26*Ke(i.rotation.y),T.position.z+=.26*Qt(i.rotation.y),T.position.y+=.095,T.rotation.set(-.31,-i.rotation.y,Me*yi*.44,"YXZ"),T.scale.setScalar((1.05+.751*pl(yi))*(1+.154*k)),a.opacity=Vn(yi,0,.084,.245,1)}}else if(Z)xt=ae+.091+.095*k,Pt=(N?.199:-.032)+(N?.14:.041)*-Ee,vi=(N?.139:.068)-(N?.366:.281)*Ee,Yi=.132,Ri=-1,Pi=-.89,Zi=-.44*Ee,Ne=-.371*Me;else if(be||je){let qe=be?1:pl(gi*1.25);xt=Si(xt,ae+.215+.092*$i+.134*gi,qe),Pt=Si(Pt,.588+.259*$i+.367*gi,qe),vi=Si(vi,.148+.043*Ot,qe)+.211*Ke(Mr*qe),Yi=Si(Yi,1,qe),Ri=Si(Ri,-.588,qe),Pi=Si(Pi,-.392,qe),Zi=Si(Zi,.108,qe),Ur=Me*(.305-.482*gi)*qe}else xe?(xt=ae+.048+.053*k,Pt=-.194,vi=.125,Zi=-.51):ee&&(xt=ae+.014,Pt=.095,vi=.251,Yi=1,Ri=-.334,Pi=-.414);Rn.set(xt*Me,Pt,vi),!b.visible&&!nr&&!le&&!Z&&!be&&!je&&L>0&&X&&Rn.lerp(rr.position,Math.exp(-jn(L,.102)*21)),Sp(Cn,Rn,uu+.019*k,_p+.026*k,Me*Yi,Ri,Pi);let fn=nr?ot:pe?1-.5*ot:Ci,Nr=1+.536*k+.083*fn;dl(ye.arm,Cn,ba,uu,Nr,Nr+.089*fn),dl(ye.forearm,ba,Rn,_p,1+.356*k+.046*fn),sr.visible=le,rr.visible=!le,Dr.visible=nr,rr.position.copy(Rn),rr.rotation.set(Zi,Ne,Ur,"YXZ"),rr.scale.setScalar(1+.259*k),nr&&(Dr.position.copy(Rn),Dr.rotation.set(Zi,Ne,Ur,"YXZ"),Dr.scale.setScalar(1+.15*k+(ee?.227:0)))}J=M,X=z}function w(){i.removeFromParent();for(let F of o)F.dispose();o.clear(),r.dispose(),s.dispose(),a.dispose(),i.clear()}return O(),X="",{root:i,update:O,punchPoint:me,dispose:w}}gs();var ln=Math.PI,ti=2*ln,Ut=Math.sin,ei=Math.cos,st=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],di=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Qe=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],ml=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Es=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],As=n=>Qe(n,1/(Math.sqrt(ml(n,n))||1)),sn=n=>Math.max(0,Math.min(1,n)),lg=[1,0,0],wr=[0,1,0],ui=[0,0,1],We=726578,Rt=1384766,Gi=1979489,He=4086146,mt=2571106,jt=8560064,Wi=12705523,fl=1409023,Sr=5303039,mu=16735520,wn=16763959,gu=1762708,an=10769919,ws=15970303;function gl(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Ma(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");t(r,n,e);let s=new cs(i);return s.colorSpace=Zt,s}function zt(n,e,t,i,r,...s){let a=n.createLinearGradient(e,t,i,r);return s.forEach((o,l)=>a.addColorStop(l/(s.length-1),o)),a}function Et(n,e,t,i,r,s,a=1){n.save(),n.translate(e,t),n.scale(i,r),n.globalAlpha*=a;let o=n.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,s),o.addColorStop(.4,s+"89"),o.addColorStop(1,s+"00"),n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()}function Ap(n,e){n.beginPath(),n.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)n.lineTo(e[t],e[t+1]);n.closePath()}function Nt(n,e,t){Ap(n,e),n.fillStyle=t,n.fill()}function cn(n,e,t,i,r){n.fillStyle=r,n.beginPath(),n.arc(e,t,i,0,ti),n.fill()}function on(n,e,t,i,r,s){n.beginPath(),n.arc(0,0,e,t,i),n.strokeStyle=s,n.lineWidth=r,n.stroke()}function kt(n,e,t,i,r,s,a){n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.strokeStyle=a,n.lineWidth=s,n.stroke()}function Cs(n,e,t,i,r,s){n.save(),n.translate(e,t),n.scale(i,i),Nt(n,[-.09,-.5,.36,-.5,.045,-.104,.335,-.104,-.26,.5,-.076,.046,-.36,.046],r),s&&Nt(n,[-.09,-.5,.36,-.5,.045,-.104,-.36,.046],s),n.restore()}function cg(){return Ma(2048,512,(n,e,t)=>{let i=gl(730),r=["#2d5ee1","#299df8","#62daff","#fce0b1","#6678b9","#325282"],s=["#705ddb","#b88ce0","#ff9065","#fff497","#ff9860","#865779"];n.fillStyle=zt(n,0,0,0,t,...r),n.fillRect(0,0,e,t),n.fillStyle=zt(n,0,0,0,t,...s);for(let c=0;c<128;c++){let h=c/127;n.globalAlpha=h*h*(3-2*h),n.fillRect(e/2-192+c*3,0,3,t)}n.fillRect(e/2+192,0,e/2-192,t);let a=1285,o=275;Et(n,a,o,450,280,"#ffa942",.7),Et(n,a,o,195,160,"#ffec70",.94);for(let c=0;c<58;c++){let h=i()*e,d=50+i()*248,u=30+i()*115;if(Math.abs(h-a)<83&&Math.abs(d-o)<32)continue;n.save(),n.translate(h,d),n.scale(u,u*(.05+i()*.16)),n.globalAlpha=.22+i()*.34;let p=[-1,.04,-.82,-.24,-.26,-.37,.02,-.8,.26,-.8,.57,-.3,.73,-.3,1,.05,.4,.18,-.34,.23];Nt(n,p,h<e/2?"#e7fbff":"#fff0c1"),n.translate(-.02,-.095),Nt(n,p,h<e/2?"#a1f2ff":d>226?"#ffcd77":"#e48bc0"),n.restore()}Et(n,a,o,65,66,"#fff78b");let l=()=>{n.save(),n.translate(a,o),n.scale(.63,1),cn(n,0,0,24,"#ffffed"),n.restore()};l(),Et(n,a,o,225,2.2,"#ffffe4",.43);for(let c=0;c<3;c++){let h=-12;for(;h<e;){let d=10+i()*24+c*6,u=h>e*.5,p=u?"#ffdc84":"#9aedff",f=295+c*27+i()*48-(i()<.22?32+i()*44:0),v=Math.abs(h-a),g=u?["#ee956e","#c5706a","#845571"][c]:["#68bde7","#569bd3","#426cb0"][c],m=u?["#d48272","#996379","#5d4c73"][c]:["#5d97d3","#477cb8","#3d5696"][c];n.save(),v<110&&(n.globalAlpha=.34+.65*v/110),n.fillStyle=g,n.fillRect(h,f,d,t),i()<.74&&n.fillRect(h+d*.21,f-d*.16,d*.55,d*.22),i()<.17&&(n.fillRect(h+d*.43,f-d*.73,2,d*.68),cn(n,h+d*.43+1,f-d*.73,1.8,p)),n.fillStyle=m,n.fillRect(h+(h<a?0:.73*d),f,d*.27,t),n.fillStyle=p,n.fillRect(h+(h<a?d-1:0),f,1.7,t),n.globalAlpha*=.62;for(let y=1;y<=10;y++)i()>.35&&n.fillRect(h+d*.34,f+y*6,d*(i()<.46?.3:.12),2);n.restore(),h+=d+i()*3-1}}Et(n,a,o+10,140,130,"#ffb22b",.42),Et(n,a,o+20,77,64,"#ffef91",.65),l(),Et(n,1024,252,204,367,"#e991b0",.47)})}function hg(){return Ma(1024,768,n=>{n.save(),Et(n,512,164,507,169,"#005eff",.58);for(let o of[-1,1]){n.save(),n.translate(512,158),n.scale(o,1);let l=o<0?"#29dbff":"#ff9223";Et(n,407,5,111,135,l,.38),n.fillStyle=zt(n,0,-12,0,14,"#efeefe","#8fafdf","#3659a6"),n.fillRect(321,-12,173,25);for(let c=0;c<3;c++){let h=30-c*4,d=172-32*c,u=376+c*37;Nt(n,[u,-d/2+6,u+6,-d/2,u+h-5,-d/2,u+h,-d/2+6,u+h,d/2-6,u+h-6,d/2,u+6,d/2,u,d/2-6],zt(n,u,0,u+h,2,"#524c93",l,"#ffffff",l)),kt(n,u+3,d/2-8,u+h-3,d/2-8,8,o===-1?"#0676ca":"#d74811")}n.restore()}let e=[[0,0,42,0,42,65,52,65,78,0,126,0,89,80,89,88,128,175,79,175,52,107,42,107,42,175,0,175]],t=[[0,175,0,39,25,0,99,0,124,39,124,175,82,175,82,126,42,126,42,175],[42,87,82,87,82,45,75,37,48,37,42,45]],i=[[0,0,42,0,42,68,49,76,80,76,80,0,122,0,122,175,80,175,80,116,22,116,0,92]],r=[[0,0,40,0,40,94,83,0,125,0,125,175,85,175,85,83,42,175,0,175]];n.translate(177,64),n.transform(1,0,-.114,1,0,0);for(let o of[e,t,i,e,r]){n.beginPath();for(let l of o){n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.closePath()}n.lineJoin="round",n.save(),n.translate(0,0),n.shadowColor="#258dff",n.shadowBlur=22,n.strokeStyle="#182a5a",n.lineWidth=16,n.stroke(),n.restore(),n.shadowColor="#113579",n.shadowOffsetY=12,n.fillStyle=zt(n,0,0,0,175,"#fffef0","#ffffff","#80ccff"),n.fill("evenodd"),n.shadowOffsetY=0,n.strokeStyle="#e2ffff",n.lineWidth=2,n.stroke(),n.translate(141,0)}n.restore();for(let o of[-1,1])n.save(),n.translate(512,274),n.scale(o,1),Nt(n,[27,-7,246,-7,318,2,30,4],o===1?"#ff8127":"#2ec7ff"),n.restore();Cs(n,512,274,69,"#ff9b0a","#fff182");for(let o=0;o<2;o++){n.save(),n.translate(8+o*256,344);let l=o?"#b11a25":"#0a41bc",c=o?"#ff611e":"#167eff",h=o?"#ffb531":"#72f3ff";Ap(n,[0,0,240,0,240,314,120,398,0,314]),n.clip(),n.fillStyle=zt(n,0,0,0,398,c,c,l,l),n.fillRect(0,0,240,400),n.fillStyle=zt(n,0,0,230,4,"#12162e70","#ffffff24","#0b254a45","#ffffff0a","#00042666"),n.fillRect(0,0,240,400),n.fillStyle=h,n.fillRect(10,0,4,375),n.fillRect(226,0,4,375);for(let d of[216,254,305])Nt(n,[0,d,120,d+82,240,d,240,d+24,120,d+106,0,d+24],d===305?h:c);for(let d=0;d<3;d++){let u=[];for(let p=0;p<10;p++){let f=p%2?7:15;u.push(120+(d-1)*47+f*Ut(.2*ln*p),52-f*ei(.2*ln*p))}Nt(n,u,"#fff2bd")}Cs(n,120,179,187,l),Cs(n,120,170,187,o?"#ffcc2d":"#d2f3ff",o?"#fff38b":"#ffffff"),n.restore()}n.save(),n.translate(768,540);let s=n.createRadialGradient(0,0,0,0,0,210);["#180e48","#2b1d6d","#5f1ab0","#c14fff","#fdc2ff"].forEach((o,l)=>s.addColorStop(l*.25,o)),cn(n,0,0,210,s);for(let o=0;o<6;o++)n.rotate(ti/6),n.beginPath(),n.moveTo(-25,-20),n.bezierCurveTo(32,-101,151,-130,182,68),n.bezierCurveTo(132,-72,54,-109,-25,-20),n.fillStyle=zt(n,0,-89,0,56,"#df8aff1b","#eec3ff5a","#eec3ff00"),n.fill();let a=gl(334);for(let o=0;o<85;o++){let l=a()*ti,c=a()*184;cn(n,ei(l)*c,Ut(l)*c,.45+a()*2.2,"#fefaffc0")}n.restore()})}function ug(n,e,t){n.save(),n.globalAlpha=.83;let i=zt(n,0,-.56,0,.57,t,t+"83");if(e==="curl"||e==="press"){let r=e==="press";n.rotate(r?0:-.537);let s=r?.563:.397;kt(n,-s-.29,0,s+.29,0,.113,i);for(let a of[-1,1])n.save(),n.scale(a,1),n.fillStyle=i,n.fillRect(s-.157,-.404,.198,.808),n.fillRect(s+.084,-.293,.146,.586),r&&(kt(n,.134,.45,.309,.126,.086,i),kt(n,.134,.45,-.005,.45,.071,i)),n.restore();r&&cn(n,0,.245,.097,i)}else if(e==="punch")n.rotate(-.255),Nt(n,[-.464,.161,-.557,-.184,-.521,-.428,-.296,-.583,.232,-.583,.359,-.427,.361,-.181,.19,-.044,.239,.045,.434,-.151,.57,-.135,.56,.06,.324,.324,-.297,.324],i),n.fillStyle=i,n.fillRect(-.292,.388,.617,.232),Cs(n,-.096,-.144,.53,"#132542"),kt(n,-.372,-.418,-.183,-.418,.043,"#ffb45c");else if(e==="cycle"){for(let r=0;r<2;r++)n.rotate(ln),on(n,.569,-.133,2.284,.127,t),Nt(n,[-.52,.62,-.209,.36,-.573,.234],t);Nt(n,[0,-.369,.235,0,0,.369,-.235,0],i)}else{kt(n,-.731,-.343,.731,-.343,.111,t);for(let r of[-1,1])kt(n,r*.508,-.591,r*.508,-.106,.151,t);for(let r of[-.013,.346])Nt(n,[-.403,r+.228,0,r-.111,.403,r+.228,.175,r+.228,0,r+.087,-.175,r+.228],t)}n.restore()}function Ts(n,e,t,i,r,s){let a=s==="spawn";n.save(),n.translate(e,t),Et(n,0,.07,2.44,2.42,"#010616",.91),Et(n,0,0,2.24,2.24,i,.45),cn(n,0,.038,1.84,"#050d23"),cn(n,0,0,1.84,"#32466a"),cn(n,0,0,1.81,"#0c1530"),cn(n,0,0,1.68,"#152440"),Et(n,0,.24,1.52,1.32,i,.19);let o=n.createRadialGradient(0,0,1.53,0,0,1.97);o.addColorStop(0,i+"00"),o.addColorStop(.33,i+"3e"),o.addColorStop(.5,i+"c0"),o.addColorStop(.67,i+"50"),o.addColorStop(1,i+"00"),cn(n,0,0,1.97,o),on(n,1.75,0,ti,.072,i),on(n,1.768,0,ti,.018,r),on(n,1.36,0,ti,.019,i+"82"),on(n,1.23,0,ti,.013,"#c7e9ff35");for(let l=0;l<8;l++){let c=a?l<4?"#ff842b":"#26bdff":i;on(n,1.56,-.3,.3,.15,c+"2f"),on(n,1.55,-.326,.326,.032,c),on(n,1.75,.315,.467,.112,"#132340"),n.rotate(ti/16);for(let h=-1;h<=1;h++)kt(n,1.72,h*.075,1.783,h*.075,.027,h?c:r);n.rotate(ti/16)}for(let l of[-1,1])n.save(),n.scale(l,1),Nt(n,[1.62,-.13,1.48,0,1.62,.13],r),Nt(n,[1.39,-.08,1.3,0,1.39,.08],i),n.restore();if(a){for(let l=0;l<6;l++)n.rotate(ti/6),on(n,1.05,-.35,.35,.035,"#5da8ff76");Cs(n,0,.04,1.85,"#020a27"),Cs(n,0,0,1.85,"#ffab18","#ffe763")}else{for(let l=0;l<4;l++)n.rotate(ln/2),on(n,.91,-.44,.44,.026,i+"50");ug(n,s,i)}n.restore()}function dg(n){let t=gl(7201),i=Ma(1536,1536,(r,s,a)=>{r.scale(s/21,a/21),r.translate(10.5,9.5),r.fillStyle=zt(r,0,-9.5,0,11.5,"#13223c","#243b60","#203760","#172844","#122240"),r.fillRect(-10.5,-9.5,21,21),Et(r,-6,-2,7,10,"#2f83f0",.38),Et(r,7,0,7,9,"#ff843f",.28);for(let u of[-1,1]){r.save(),r.scale(u,1);let p=u>0?"#ff9b37":"#47cfff";for(let f of[-7,-2.5,2,6.5]){r.save(),r.translate(10.55,f),r.transform(-1,.52,0,1,0,0);let v=zt(r,0,0,7.7,0,p+"67",p+"2a",p+"00");r.fillStyle=v;for(let g=0;g<3;g++)r.fillRect(0,g*1.35,7.7,1.26);r.restore()}Et(r,9.8,-1,3.8,12,p,.24),r.restore()}for(let u=0;u<20;u++)for(let p=0;p<20;p++){let f=(u-10)*1.05,v=-9.5+p*1.05;r.fillStyle=t()<.52?"#000c2711":"#c8dfff08",r.fillRect(f,v,1.05,1.05),kt(r,f,v,f+1.05,v,.018,"#030e2c76"),kt(r,f,v,f,v+1.05,.016,"#030e2c68"),kt(r,f,v+.018,f+1.05,v+.018,.013,"#b4d7ff32"),kt(r,f+.015,v,f+.015,v+1.05,.011,"#bae1ff24")}for(let u of[-1,1]){r.save(),r.scale(u,1);let p=u>0?"#ff8b38":"#4fc4ff",f=u>0?"#ff5d21":"#138bff";r.lineJoin="round",r.beginPath(),r.moveTo(.5,5.56),r.lineTo(6.6,5.56),r.lineTo(7.92,4.24),r.lineTo(7.92,-4.8),r.lineTo(6.5,-6.22),r.lineTo(2.7,-6.22),r.strokeStyle=f,r.lineWidth=.165,r.stroke(),r.strokeStyle=p,r.lineWidth=.064,r.stroke(),r.beginPath(),r.moveTo(1.6,5.32),r.lineTo(6.5,5.32),r.lineTo(7.68,4.14),r.lineTo(7.68,1.64),r.strokeStyle=p,r.lineWidth=.024,r.stroke(),r.beginPath(),r.moveTo(1.5,5.82),r.lineTo(6.71,5.82),r.lineTo(8.17,4.36),r.lineTo(8.17,-4.9),r.strokeStyle="#e2f5ff5a",r.lineWidth=.023,r.stroke();for(let v of[-3.25,2.4]){kt(r,1.72,v,3.63,v,.043,p+"7f");for(let g=0;g<3;g++)r.save(),r.translate(2.36+g*.29,v),Nt(r,[-.14,-.24,-.02,-.24,.15,0,-.02,.24,-.14,.24,.03,0],g===1?"#defcffaa":p),r.restore()}for(let v=0;v<11;v++){let g=3+v*.265;Nt(r,[g,5.48,g+.137,5.48,g+.015,5.645,g-.12,5.645],"#172b4e")}for(let v of[-3.25,2.4])kt(r,2.664,v-1.6,2.664,v-.83,.027,"#ecf8ff55"),kt(r,2.664,v+.83,2.664,v+1.6,.027,"#ecf8ff55"),kt(r,7.47,v,7.84,v,.06,p);r.restore()}for(let u of[-5.35,0,5.35]){r.save(),r.translate(u,-.45);for(let p of[-1,1]){r.save(),r.scale(1,p);for(let f=0;f<2;f++)r.translate(0,.27),Nt(r,[-.22,-.1,0,.03,.22,-.1,.22,0,0,.13,-.22,0],f?"#d8edff90":"#94caef88");r.restore()}r.restore()}Et(r,0,-6,3.6,3.4,"#9516ff",.82),Ts(r,0,2.4,"#60dfff","#fffdeb","spawn"),Ts(r,-5.35,2.4,"#ffbe13","#fff9ad","curl"),Ts(r,5.35,2.4,"#ff4a1f","#ffdb93","punch"),Ts(r,-5.35,-3.25,"#109aff","#acffff","press"),Ts(r,0,-3.25,"#c24bff","#ffcdff","cycle"),Ts(r,5.35,-3.25,"#17e699","#afffc6","squat");for(let u of[-1,1])r.save(),r.scale(u,1),r.fillStyle=zt(r,9,0,10.5,0,"#00082000","#0008206a","#020817ee"),r.fillRect(9,-9.5,1.5,21),r.restore();r.fillStyle=zt(r,0,-9.5,0,-7,"#00071df8","#0008206a","#00082000"),r.fillRect(-10.5,-9.5,21,2.5);for(let[u,p,f,v,g,m]of n)r.save(),r.translate(u,p),r.rotate(g),Et(r,0,0,f,v,"#02091b",m),Et(r,0,0,f*.7,v*.54,"#010517",m*.8),r.restore();r.fillStyle=zt(r,0,7.8,0,11.5,"#101d3500","#101d35"),r.fillRect(-10.5,7.8,21,3.7),r.setTransform(1,0,0,1,0,0);let o=document.createElement("canvas");o.width=o.height=192;let l=o.getContext("2d"),c=l.createImageData(192,192),h=c.data,d=444;for(let u=0;u<h.length;u+=4)d=Math.imul(d,1664525)+1013904223|0,h[u]=h[u+1]=h[u+2]=d<0?0:255,h[u+3]=d<0?d&15:(d&63)===0?14:d&3;l.putImageData(c,0,0),r.fillStyle=r.createPattern(o,"repeat"),r.fillRect(0,0,s,a)});return i.anisotropy=4,i}var vu=Array.from({length:256},(n,e)=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)});function pg(n,e,t){let i=n>>16&255,r=n>>8&255,s=n&255;if(e){let[a,o,l]=e,c=sn(.45-t[0]*.059),h=sn(.45+t[0]*.059),d=sn(o),u=sn(l),p=sn(-a*.84+o*.22+l*.29)*c,f=sn(a*.86+o*.24+l*.25)*h,v=sn(-l*.65+Math.abs(a)*.68),g=Math.pow(sn(-a*.31+o*.63+l*.71),12),m=(.61+.36*u+.41*d-.16*sn(-o))*(.84+.16*sn(t[1]*2.2));i=i*(m+f*.39+p*.04)+f*48+g*29+v*h*19,r=r*(m+f*.14+p*.26)+f*23+p*17+g*38+v*12,s=s*(m+p*.38)+p*43+g*47+v*c*34}return[vu[Math.min(255,i|0)],vu[Math.min(255,r|0)],vu[Math.min(255,s|0)]]}var wi=class{constructor(){this.p=[],this.rgb=[],this.uv=[],this.idx=[]}face(e,t,i,r,s=!1){let a=Es(di(e[1],e[0]),di(e[2],e[0])),o=this.p.length/3,l=i&&ml(a,i)<0,c=t==null?null:pg(t,s?null:As(l?Qe(a,-1):a),e[0]);for(let h of e)this.p.push(h[0],h[1],h[2]),c&&this.rgb.push(c[0],c[1],c[2]);r&&this.uv.push(...r);for(let h=1;h<e.length-1;h++)l?this.idx.push(o,o+h+1,o+h):this.idx.push(o,o+h,o+h+1)}object(e,t){let i=new rt;i.setAttribute("position",new Ae(this.p,3)),this.rgb.length&&i.setAttribute("color",new Ae(this.rgb,3)),this.uv.length&&i.setAttribute("uv",new Ae(this.uv,2)),i.setIndex(this.idx),i.computeBoundingSphere();let r=new vt(i,t);return r.name=e,this.p=this.rgb=this.uv=this.idx=null,r}},Cp=()=>new ci({vertexColors:!0,toneMapped:!1,fog:!1});function Rp(n,e=[]){let t=[0,0,0],i=0,r=1,s=0;function a(g){return[g[0]*r+g[2]*s,g[1],g[2]*r-g[0]*s]}let o=g=>st(t,a(g));function l(g,m,y,_,x){let C=t,A=i;t=o([g,m,y]),i+=_,r=ei(i),s=Ut(i),x(),t=C,i=A,r=ei(i),s=Ut(i)}function c(g,m,y,_,x=.84,C=0){let A=o([g,0,m]);e.push([A[0],A[2],y,_,C-i,x])}function h(g,m,y){n.face(g,Math.abs(m),y,null,m<0)}function d(g,m,y,_,x,C){let A=[m,y,_],b=C||0,T=b?A.map(S=>Qe(S,1-b/Math.sqrt(ml(S,S)))):A;for(let S=0;S<3;S++){let P=(S+1)%3,R=(S+2)%3,D=T[P],V=T[R];for(let G of[-1,1]){let X=Qe(A[S],G),J=st(g,X);if(h([di(di(J,D),V),di(st(J,D),V),st(st(J,D),V),st(di(J,D),V)],x,X),!!b)for(let $ of[-1,1]){let ne=Qe(A[P],$),oe=st(J,Qe(D,$)),ve=st(st(g,ne),Qe(T[S],G));if(h([di(oe,V),st(oe,V),st(ve,V),di(ve,V)],x,st(X,ne)),S===0)for(let K of[-1,1]){let re=Qe(A[R],K),ce=st(oe,Qe(V,K)),me=st(ve,Qe(V,K));h([ce,me,st(st(st(g,re),Qe(T[S],G)),Qe(D,$))],x,st(st(X,ne),re))}}}}}function u(g,m,y,_,x,C,A,b=0){d(o([g,m,y]),a([_*.5,0,0]),[0,x*.5,0],a([0,0,C*.5]),A,Math.min(b,.47*_,.47*x,.47*C))}function p(g,m,y,_,x,C=0){g=o(g),m=o(m);let A=Qe(di(m,g),.5),b=As(A),T=As(Es(b,Math.abs(b[2])<.94?ui:wr)),S=Es(T,b);d(Qe(st(g,m),.5),Qe(T,y*.5),A,Qe(S,_*.5),x,Math.min(C,.47*y,.47*_))}function f(g,m,y,_,x=!1){let C=o(g),A=a(m),b=As(Es(A,Math.abs(A[2])<.8?ui:wr)),T=Es(A,b),S=[];for(let R=0;R<y;R++){let D=(R+.5)*ti/y;S.push(st(Qe(b,ei(D)),Qe(T,Ut(D))))}let P;for(let R=0;R<_.length;R++){let[D,V,G]=_[R],X=st(C,Qe(A,D)),J=S.map($=>st(X,Qe($,V)));if(R===0)x||h(J,G,Qe(A,-1));else for(let $=0;$<y;$++){let ne=($+1)%y,oe=D-_[R-1][0],ve=oe===0?Qe(A,Math.sign(_[R-1][1]-V)):oe>0?S[$]:Qe(S[$],-1);h([P[$],P[ne],J[ne],J[$]],G,ve)}P=J}x||h(P,_[_.length-1][2],A)}function v(g,m,y,_,x=8,C=!1){let A=di(m,g);f(g,As(A),x,[[0,y,_],[Math.sqrt(ml(A,A)),y,_]],C)}return{place:l,turn:a,P:o,shadow:c,face:h,box:u,beam:p,revolve:f,pipe:v,select(g){n=g}}}function Pp(){let n=new wi,{place:e,turn:t,P:i,face:r,box:s,revolve:a,pipe:o}=Rp(n);e(6.7,2.86,0,0,()=>{a([0,0,0],wr,10,[[-.156,.042,We],[-.139,.067,He],[-.081,.067,Wi],[-.076,.086,We],[-.03,.086,He],[0,.055,jt]]);for(let c of[-1,1])for(let h of[-1,1])o([0,-.106,0],[c*.222,-.71,h*.222],.016,jt,6),s(c*.222,-.714,h*.222,.078,.152,.08,Rt,.017),s(c*.222,-.69,h*.264,.037,.036,.012,Wi,.005);a([0,0,0],wr,20,[[-2.37,.251,We],[-2.348,.324,We],[-2.303,.365,8524585],[-2.254,.375,14162472],[-2.202,.377,We],[-2.165,.378,-16748832],[-1.758,.38,15147053],[-1.314,.38,16722223],[-.94,.378,15081776],[-.905,.379,-wn],[-.84,.379,Rt],[-.755,.365,12652838],[-.701,.333,9312294],[-.67,.293,We]]);for(let c of[-.966,.966])e(0,0,0,c,()=>{s(0,-1.566,.377,.021,1.235,.008,9900322);for(let h=0;h<8;h++)s(.026,-1.032-.146*h,.379,.014,.052,.009,16740678)});for(let[c,h]of[[.382,10293538],[.39,-16768835]]){let d=-1.52+(h<0?0:-.042),u=[[-.055,.34],[.219,.34],[.021,.067],[.193,.067],[-.171,-.339],[-.052,-.038],[-.22,-.038]];for(let[p,f,v]of[[0,1,2],[0,2,6],[2,5,6],[2,3,5],[3,4,5]]){let g=[p,f,v].map(m=>i([u[m][0],u[m][1]+d,c]));r(g,h,t(ui))}}});let l=n.object("Боксёрская груша",Cp());return l.geometry.translate(-6.7,-2.86,0),l}function Lp(){let n=new ai;n.name="КАЧКИ • зал на крыше";let e=new wi,t=new wi,i=new wi,r=new wi,s=[],a=Cp(),o=(M,U)=>new ci({map:M,toneMapped:!1,fog:!1,...U}),{place:l,turn:c,P:h,shadow:d,box:u,beam:p,face:f,pipe:v,revolve:g,select:m}=Rp(e,s);function y(M,U,H,N,Z,W,ee,le,ue){let pe=W/1024,he=1-ee/768,be=(W+le)/1024,xe=1-(ee+ue)/768;t.face([[M-N/2,U-Z/2,H],[M+N/2,U-Z/2,H],[M+N/2,U+Z/2,H],[M-N/2,U+Z/2,H]].map(h),null,c(ui),[pe,xe,be,xe,be,he,pe,he])}let _=[0,0,1,0,1,1,0,1];function x(M,U,H,N,Z,W){i.face([[M-N/2,U-Z/2,H],[M+N/2,U-Z/2,H],[M+N/2,U+Z/2,H],[M-N/2,U+Z/2,H]].map(h),W,c(ui),_,!0)}function C(M,U,H,N,Z){let W=As(Es(di(U,M),ui)),ee=Qe(W,H/2),le=Qe(W,N/2);r.face([di(U,le),st(U,le),st(M,ee),di(M,ee)].map(h),Z,c(ui),_,!0)}let A=new wi,b=(M,U)=>[32*Ut((M-.5)*4.08),U,-32*ei((M-.5)*4.08)];for(let M=0;M<48;M++){let U=M/48,H=(M+1)/48,N=b((U+H)/2+ln/4.08,0);A.face([b(U,-8),b(H,-8),b(H,13.9),b(U,13.9)],null,N,[U,0,H,0,H,.996,U,.996]),A.face([b(U,13.9),b(H,13.9),b(H,34),b(U,34)],null,N,[U,.996,H,.996,H,1,U,1])}n.add(A.object("Золотой час • панорама",o(cg())));let T=gl(8472);for(let M=-16;M<=16;M++){let U=M*.124+.036;if(Math.abs(U)<.155)continue;let H=20+T()*6,N=M>0,Z=1.17+T()*1.14,W=.09+T()*1.95-(Math.abs(U-.55)<.12?1.53:0),ee=N?9985643:5405370,le=N?13729893:5873117;l(H*Ut(U),0,-H*ei(U),-U,()=>{u(0,W*.5-2.5,0,Z,W+5,1.3,ee),u(0,W+.13,0,Z*.71,.26,.85,ee),u(Z*.49,W*.5-2,.665,.1,W+4,.04,-le),T()<.24&&u(-Z*.1,W+.59,0,.066,.98,.08,He);for(let ue=0;ue<5;ue++)T()>.3&&u(-.04,W-.21-ue*.39,.67,Z*.64,.09,.04,-(T()>.52?le:N?16760432:9362159))})}function S(M,U,H,N){if(u(M,U/2,0,.3,U,.34,mt),u(M,U/2,.196,.39,U,.1,Gi),u(M-.13,U/2,.26,.048,U,.048,He),u(M+.13,U/2,.26,.048,U,.048,He),u(M,.24,.05,.57,.48,.64,We,.05),u(M,.57,.04,.5,.18,.52,He,.037),u(M,.56,.31,.38,.07,.032,-H),u(M,2.14,.28,.13,2.35,.055,We),u(M,2.14,.314,.048,2.19,.027,-H),x(M,2.14,.39,.56,2.85,H),N)for(let Z of[1.01,3.24,4.75]){u(M,Z,.286,.38,.15,.074,He);for(let W of[-1,1])u(M+W*.115,Z,.341,.061,.061,.05,jt,.012)}d(M,.2,.6,.51)}function P(M,U,H,N){let Z=U-M,W=(M+U)*.5;u(W,.47,0,Z,.94,.33,Gi),u(W,.12,.17,Z,.24,.15,We),u(W,.84,.185,Z,.14,.12,He),u(W,.95,.16,Z,.115,.29,We),u(W,1.01,.22,Z,.035,.15,jt),u(W,.77,.24,Z,.045,.06,-H);for(let ee=1;ee<N;ee++){let le=M+Z*ee/N;u(le,4.1,.005,.075,6.32,.128,mt),u(le-.036,4.1,.076,.018,6.35,.024,jt),u(le,.48,.184,.076,.55,.09,He)}for(let ee of[3.65,5.47,7.21])u(W,ee,-.015,Z,.075,.16,mt),u(W,ee+.045,.082,Z,.023,.045,-(H===Sr?7907811:16293985));for(let ee of[-1,1]){let le=ee<0?M:U;p([le,5.54,.08],[le-1.42*ee,7.06,.08],.2,.19,Gi)}u(W,7.03,.22,Z,.34,.31,mt),u(W,6.86,.24,Z,.068,.36,He),u(W,6.65,.21,Z*.7,.067,.14,-H)}for(let M of[-1,1]){let U=M<0?Sr:16752435,H=M<0?fl:mu;l(0,0,-9.41,0,()=>{for(let[W,ee,le]of[[2.66,6.91,3],[6.91,10.36,2]])P(M<0?-ee:W,M<0?-W:ee,U,le);for(let W of[2.67,6.91,10.25])S(M*W,7.49,U,W<8);let N=M*3.48,Z=M<0?1522070:10101794;for(let W of[-1,1])u(N+W*.504,5.82,.47,.038,2.36,.055,We),u(N+W*.504,4.72,.47,.136,.18,.12,jt);v([N-.76,4.68,.46],[N+.76,4.68,.46],.046,Wi,8),u(N,4.57,.46,1.21,.1,.041,Z),y(N,3.58,.494,1.22,2.06,M<0?6:262,340,244,406)}),l(M*10.48,0,-9.37,-M*ln/2,()=>{for(let[N,Z]of[[0,4.47],[4.47,9.12],[9.12,13.72],[13.72,18.16],[18.16,24.9]])P(M<0?-Z:N,M<0?-N:Z,U,Z===24.9?5:3),S(M*Z,7.52,U,!1);u(M*12.45,.51,.22,24.9,.26,.12,We),u(M*12.45,.51,.296,24.9,.12,.072,-H)})}l(0,0,-9.23,0,()=>{u(0,3.92,-.13,5.31,7.84,.46,Gi),u(0,1.49,.12,4.45,3,.18,We);for(let M=0;M<9;M++)u(0,.14+M*.246,.24,4.12,.205,.075,mt);u(0,2.42,.27,5.3,.17,.22,He),u(0,3.45,.29,5.27,2,.48,We,.14),u(0,3.45,.556,5.04,1.79,.154,He,.067),u(0,3.45,.64,4.95,1.695,.088,792887,.035),y(0,3.49,.695,4.88,1.525,0,0,1024,320);for(let M of[-1,1]){let U=M<0?Sr:16752948;u(M*2.15,1.31,.327,.16,2.16,.11,Gi),u(M*2.15,1.31,.392,.052,2.03,.053,-an),x(M*2.15,1.45,.48,.62,3.41,an),u(M*1.08,4.282,.698,2.06,.036,.034,-U),u(M*1.3,2.627,.692,1.7,.048,.036,-U),u(M*2.47,3.43,.6,.15,1.14,.24,mt,.033),u(M*2.47,3.43,.738,.06,1.03,.05,-U),x(M*2.43,3.44,.78,.42,1.77,U),p([M*.07,4.41,0],[M*2.42,6.68,0],.21,.39,He),p([M*2.42,4.41,0],[M*.07,6.68,0],.21,.39,He);for(let H=0;H<3;H++)p([M*(.12+H*.205),4.56,.23],[M*(.24+H*.205),4.76,.23],.072,.05,-U)}u(0,7.01,0,5.36,.29,.43,We)});function R(M,U,H,N,Z,W){let ee=M-H/2,le=M+H/2,ue=U-N/2,pe=U+N/2;f([[ee,Z,ue],[le,Z,ue],[le,Z,pe],[ee,Z,pe]],-W,[0,-1,0])}R(0,.08,21.12,19.43,7.61,We);for(let M of[-8.65,-4.75,-.09,4.58,8.48]){M<-8&&u(0,7.21,M,20.75,.41,.22,Gi),R(0,M,20.73,.26,7.592,Gi);for(let U of[-1,1])p([U*10.23,5.41,M],[U*8.51,7.11,M],.24,.2,mt),R(U*4.78,M,2.34,.42,7.58,He),R(U*4.78,M,2.24,.22,7.57,9891327)}for(let M of[-1,1]){let U=M>0?16751686:3380479;C([8.18*M,5.94,-8.32],[4.36*M,.025,-4.58],1.28,3.93,U),C([9.49*M,5.61,-8.32],[6.12*M,.025,-4.56],.26,.58,U),C([10.08*M,4.93,-2.26],[6.8*M,.025,1.32],.71,2.28,U),C([10.08*M,4.35,1.27],[7.14*M,.025,4.13],.24,.69,U)}x(8.06,2.95,-8.87,4.45,4.47,16750138),x(-8.08,3.26,-8.87,4.72,3.91,2459627),x(0,1.43,-7.66,6.08,4.17,7733503),f([[-10.5,0,11.5],[10.5,0,11.5],[27,0,35],[-27,0,35]],-1056053,wr);function D(M,U,H,N,Z){v([-1.83,M,U],[1.83,M,U],.05,Wi,10);for(let W of[-1,1]){let ee=Qe(lg,W),le=[0,M,U];g(le,ee,10,[[.27,.055,jt],[.34,.056,Wi],[.77,.055,He],[.81,.061,jt]]);let ue=[[1.075,.12,Wi],[1.15,.12,He],[1.15,N*.91,Rt]],pe=1.15;for(let he=0;he<Z;he++){let be=he===0?.241:.159,xe=N*(1-he*.087);ue.push([pe+.026,xe,mt],[pe+.071,xe,Rt],[pe+.109,xe,-H],[pe+be-.019,xe,Rt],[pe+be,xe*.915,He]),pe+=be,he<Z-1&&ue.push([pe,xe*.82,Rt])}ue.push([pe+.008,N*.71,Rt],[pe+.015,N*.65,-H],[pe+.027,N*.48,We],[pe+.032,.125,mt],[pe+.076,.112,Wi],[pe+.102,.091,He],[1.78,.086,Wi],[1.79,.059,He]),g(le,ee,12,ue),u(W*.81,M+.001,U,.053,.11,.11,H)}}function V(M){let U=M?gu:Sr,H=M?1152360:552442,N=M?1.84:1.48,Z=M?2.54:1.99;d(0,-.17,2.52,1.08,.7),d(0,.29,1.9,.55,.49);for(let W of[-1,1]){let ee=.94*W;d(ee,0,.39,1.14),d(ee*1.52,.07,.45,.57,.53),u(ee,.114,-.34,.274,.15,1.71,He,.023);for(let le of[-1.17,.49])u(ee,.094,le,.34,.188,.31,Rt,.025),u(ee,.15,le+.088,.273,.045,.17,-U),d(ee,le,.37,.31);u(ee,Z*.5,-.136,.16,Z,.183,jt,.016),u(ee,Z*.5,-.027,.1,Z-.15,.035,H),u(ee,Z-.02,-.145,.22,.105,.23,We,.02),u(ee,Z-.037,-.013,.145,.041,.046,-U),u(ee,.33,-.14,.238,.37,.234,H,.023);for(let le=0;le<(M?11:8);le++)u(ee,.623+le*.151,-.005,.047,.048,.017,We);u(ee,N-.099,.025,.18,.108,.352,mt,.015),u(ee,N-.03,.185,.186,.17,.082,H,.014),u(ee,N-.075,.221,.115,.058,.028,-U),M?(u(ee,1.35,-1.03,.161,2.46,.17,mt,.018),u(ee,2.43,-.587,.218,.167,1.16,He,.025),u(ee,2.51,-.59,.111,.075,1.07,H),u(ee,.816,-.36,.205,.157,1.26,H,.029),u(ee,.913,-.36,.153,.06,1.2,We),u(ee,.817,.22,.228,.115,.132,-U)):p([ee,.157,-1],[ee,1.25,-.139],.1,.139,mt,.014)}if(u(0,.231,-.782,1.97,.153,.177,mt,.021),M){u(0,2.392,-1.008,2.02,.224,.183,mt,.022),u(0,2.398,-.904,1.76,.051,.041,-gu),v([-.93,2.456,-.181],[.93,2.456,-.181],.046,jt);for(let W of[-1,1])v([.243*W,2.456,-.181],[.624*W,2.456,-.181],.061,Rt),p([.62*W,.15,-.38],[.94*W,.727,-.92],.08,.11,He)}else{d(0,.33,.79,1.33),u(0,.185,.29,.21,.23,1.41,He,.02);for(let W of[-.61,.91])u(0,.227,W,.17,.397,.185,He,.03),u(0,.091,W,.701,.164,.196,We,.031),u(0,.117,W,.51,.107,.226,H,.016),d(0,W,.54,.24);u(0,.419,.257,.581,.114,1.878,We,.042),u(0,.539,-.002,.672,.193,1.307,H,.074),u(0,.539,.941,.672,.193,.496,H,.068);for(let W of[-1,1])u(W*.267,.622,.008,.036,.023,1.123,-Sr);u(0,.527,1.187,.315,.056,.025,jt)}D(N,.078,U,M?.433:.378,M?3:2)}l(-5.35,0,-6.24,0,()=>V(!1)),l(5.35,0,-6.02,0,()=>V(!0));function G(M,U,H,N,Z,W){let le=W?10:8;v([M,U,H-.31],[M,U,H+.31],.038,Wi,6,!0);for(let ue of[-1,1]){let pe=W?[[.119,.09,jt],[.128,N*.88,mt],[.16,N,Rt],[.21,N,Gi],[.244,N,-Z],[.288,N,Rt],[.313,N*.864,He],[.314,N*.651,Rt],[.325,N*.326,Z],[.347,N*.26,Wi]]:[[.117,N*.83,mt],[.142,N,Rt],[.227,N,mt],[.258,N,-Z],[.301,N,Rt],[.318,N*.81,He],[.32,N*.39,Rt]];g([M,U,H],Qe(ui,ue),le,pe)}}function X(M){let U=M===1;d(0,0,2.13,.77);for(let H of[-1,1]){let N=H*1.25;u(N,.078,-.056,.202,.152,U?.846:1.38,We,.025),p([N,.068,.28],[N,M*.365,-.304],.106,.12,He,.015),p([N,.072,-.35],[N,M*.365,-.304],.115,.102,jt),u(N,.079,.35,.226,.139,.11,U?wn:fl,.023),d(N,.03,.223,.62)}for(let H=0;H<M;H++){let N=(U?.217:.274)+H*.403,Z=.159-H*.214,W=U?wn:[Sr,fl,wn][H];u(0,N-.006,Z,2.67,.092,.519,mt,.026),u(0,N+.024,Z+.25,2.72,.092,.11,We,.022),u(0,N+.018,Z+.306,2.37,.032,.019,-W);for(let ee=0;ee<5;ee++){let le=(U?.213:.181)-H*.0125-Math.abs(ee-2)*.018,ue=U?[16744723,wn,16766503,wn,16744723][ee]:W;G((ee-2)*.494,N+.045+le,Z,le,ue,U)}}}l(-5.61,0,-.195,.089,()=>X(1)),l(-9.24,0,1.67,1.16,()=>X(3));function J(M){d(0,0,1.28,.72),u(0,.087,0,1.38,.157,.29,mt,.037),u(0,.951,-.044,.17,1.78,.182,He,.02);for(let H of[-1,1])u(H*.541,.086,0,.203,.158,.842,Rt,.026),d(H*.541,0,.25,.58),p([H*.513,.124,-.03],[0,1.708,-.03],.129,.15,jt,.017);let U=M<0?[fl,Sr,wn]:[mu,wn,gu];for(let[H,N,Z]of[[-.381,.539,0],[.381,.539,1],[0,1.228,2]]){let W=Z===2?.292:.36,ee=U[Z];g([H,N,0],ui,12,[[.062,W*.92,Rt],[.121,W,Rt],[.238,W,mt],[.26,W*.879,ee],[.274,W*.809,ee],[.274,W*.681,We],[.284,W*.346,Gi],[.305,.084,Wi],[.395,.064,He]])}}for(let M of[-1,1])l(M*8.342,0,-6.927,-M*.55,()=>J(M));l(5.85,0,-.24,-.159,()=>{d(0,0,1.51,.624);for(let M of[-1,1])u(M*.752,.139,0,.223,.264,.51,He,.033),u(M*.752,.075,0,.303,.136,.688,We,.03),d(M*.752,0,.362,.48);u(0,.259,0,2.01,.184,.65,We,.063),u(0,.29,0,1.8,.044,.66,-mu),u(0,.344,0,1.91,.039,.614,He);for(let M of[-1,1])l(.281*M,.352,-.05,-M*.324,()=>{u(0,.175,-.06,.394,.326,.385,15999274,.077),u(-.141*M,.114,.037,.172,.181,.254,12653607,.06),u(0,.121,.182,.34,.236,.21,8526642,.042),u(0,.121,.202,.354,.24,.122,16725301,.04),u(0,.139,.285,.216,.111,.023,-wn,.01)})}),l(9.37,0,1.37,-1.161,()=>{d(0,0,2.139,.927),u(0,.122,0,3.126,.236,.74,We,.036);for(let M of[0,-1,1]){let U=M*1.013,H=M===0?.89:M<0?.645:.493,N=M===0?16755467:M<0?10338279:14185515,Z=M===0?16773764:M<0?15071231:16756319,W=M===0?1:.711;u(U,(H+.182)*.5,0,.993,H-.182,.74,Gi,.046),u(U,H,0,.999,.101,.776,He,.033),u(U,H-.087,.374,.913,.048,.035,-N),u(U,H-.211,.384,.34,.132,.026,We,.012);for(let ee=-1;ee<=1;ee++)u(U+ee*.075,H-.211,.411,.043,.063-.02*Math.abs(ee),.028,-Z);d(U,0,.7,.706),l(U,H+.056,0,0,()=>{u(0,.056*W,0,.473*W,.107*W,.391*W,We,.019),u(0,.067*W,.2*W,.224*W,.056*W,.023*W,-Z);let ee=M===0?12085012:M<0?5268625:10176294;g([0,0,0],wr,12,[[.103*W,.203*W,N],[.153*W,.192*W,Z],[.176*W,.087*W,N],[.302*W,.052*W,N],[.378*W,.169*W,Z],[.483*W,.247*W,N],[.752*W,.31*W,N],[.779*W,.337*W,Z],[.813*W,.337*W,N],[.842*W,.31*W,-Z],[.842*W,.269*W,-Z],[.799*W,.265*W,N],[.672*W,.216*W,ee],[.559*W,.134*W,ee]]);for(let le of[-1,1]){let ue=[le*.264*W,.716*W,0],pe=[le*.43*W,.726*W,0],he=[le*.398*W,.538*W,0],be=[le*.214*W,.425*W,0];v(ue,pe,.037*W,N,6,!0),v(pe,he,.036*W,Z,6,!0),v(he,be,.037*W,N,6,!0)}x(0,.68*W,-.21,1.458*W,1.289*W,Z),x(.192*W,.823*W,.192*W,.37*W,.141*W,Z)})}});function $(M,U,H,N,Z,W,ee,le,ue){function pe(he,be){return h([M+ei(he)*be,U+Ut(he)*be,H])}for(let he=0;he<le;he++){let be=W+(ee-W)*he/le,xe=W+(ee-W)*(he+1)/le;f([pe(be,N),pe(be,Z),pe(xe,Z),pe(xe,N)],ue,c(ui))}}let ne=-6.31,oe=1.38;l(0,0,ne,0,()=>{d(0,0,2.38,1.019),u(0,.122,0,2.11,.23,.785,We,.081),u(0,.23,.031,1.96,.122,.714,He,.045),u(0,.136,.383,1.73,.091,.073,-an),u(0,.138,.42,1.18,.042,.022,-ws),x(0,.18,.51,2.47,.412,an);for(let H of[-1,1]){let N=1.115*H;d(N,0,.61,.596),u(N,.183,.026,.594,.36,.929,mt,.082),p([N,.234,0],[1.321*H,1.079,0],.387,.53,We,.049),p([N,.236,.253],[1.291*H,1.024,.253],.118,.052,-an),u(N,.283,.458,.453,.079,.063,-14444799),x(N,.404,.548,.8,1,an)}let M=[0,oe,0],U=[[-.225,1.331,We],[-.117,1.431,mt],[.116,1.431,He],[.19,1.36,Gi],[.199,1.239,We],[.241,1.224,-an],[.243,1.168,mt],[.217,1.116,He],[.209,1.084,-ws],[.046,1.059,-an]];g(M,ui,16,U,!0),y(0,oe,.032,2.222,2.222,558,330,420,420);for(let H=0;H<12;H++){let N=H*ln/6+ln/12;$(0,oe,.256,1.247,1.333,N-.198,N+.198,3,H%3?He:jt),$(0,oe,.26,1.269,1.305,N-.15,N+.15,3,H%3?-an:-ws),H%3===0&&x(1.33*ei(N),oe+1.33*Ut(N),.28,.6,.62,an)}x(0,oe,.105,2.41,2.41,8788714)});let ve=new wi;m(ve);for(let M=0;M<3;M++){let U=ti*M/3;$(0,0,.266,1.161,1.21,U,U+1.1,10,-9185279),$(0,0,.269,1.155,1.214,U+.81,U+1.11,4,-ws),$(0,0,.26,.922,.95,-U-.04,-U+1.25,10,-15431423);for(let H=0;H<3;H++){let N=U+1.27+H*.147;$(0,0,.266,1.159,1.201,N,N+.084,2,-ws)}}for(let M of[0,ln]){$(0,0,.282,.626,.702,M+.063,M+2.337,16,-ws);let U=(H,N)=>[N*ei(H+M),N*Ut(H+M),.283];f([U(2.284,.828),U(2.284,.5),U(2.69,.67)],-16773119,ui)}let K=ve.object("Возрождение • кольца",a);K.position.set(0,oe,ne),n.add(K);let re=new wi;m(re);for(let M=0;M<6;M++){let U=M*ti/6,H=U+ti/6,N=[.297*ei(U),0,.297*Ut(U)],Z=[.297*ei(H),0,.297*Ut(H)],W=[ei(U+.49),0,Ut(U+.49)];f([[0,.473,0],N,Z],-[16777164,16763703,16772202][M%3],W),f([[0,-.477,0],N,Z],-[16752401,16737044,16760610][M%3],W)}let ce=re.object("Янтарный кристалл",a);ce.position.set(0,oe,ne+.48),n.add(ce),m(e),n.add(e.object("Арена • сталь и инвентарь",a));let me=new wi;me.face([[-10.5,0,11.5],[10.5,0,11.5],[10.5,0,-9.5],[-10.5,0,-9.5]],null,wr,_),n.add(me.object("Резиновое покрытие",o(dg(s))));let O=t.object("Вывеска и флаги",o(hg(),{transparent:!0,alphaTest:.016,depthWrite:!1}));O.renderOrder=1,n.add(O);let w=Ma(128,128,M=>Et(M,64,64,64,64,"#ffffff")),F=(M,U)=>o(M,{blending:qd,vertexColors:!0,transparent:!0,depthWrite:!1,opacity:U}),Y=i.object("Неон",F(w,.282));Y.renderOrder=2,n.add(Y);let L=Ma(128,128,(M,U,H)=>{let N=zt(M,0,0,U,0,"#ffffff00","#ffffff67","#ffffffca","#ffffff6f","#ffffff00");M.fillStyle=N,M.fillRect(0,0,U,H),M.globalCompositeOperation="destination-in",M.fillStyle=zt(M,0,0,0,H,"#ffffff00","#ffffffff","#ffffffb0","#ffffff5f","#ffffff00"),M.fillRect(0,0,U,H)}),z=r.object("Лучи в окнах",F(L,.164));z.renderOrder=3,n.add(z);let E=new wi;for(let M=0;M<73;M++){let U=M%2?1:-1,H=T(),N=.47+T()*3.52,Z=U*(4.04+H*3.86),W=-7.583+T()*3.9,ee=.007+T()*.021,le=[[Z-ee,N,W],[Z,N-ee*1.52,W],[Z+ee,N,W],[Z,N+ee*1.52,W]];E.face(le,U>0?16765550:9103103,ui,null,!0)}let j=E.object("Пылинки в свете",F(null,.66));j.renderOrder=4,n.add(j);function k(M){K.rotation.z=M*.51,ce.rotation.y=M*1.17,ce.position.y=oe+.051*Ut(M*2.7),j.position.y=.158*Ut(.73*M),j.position.x=.062*ei(.66*M),j.material.opacity=.55+.19*Ut(2.05*M),Y.material.opacity=.269+.047*Ut(2.69*M)}function se(){let M=new Set;n.traverse(U=>{U.isMesh&&(U.geometry.dispose(),M.add(U.material))});for(let U of M)U.map&&U.map.dispose(),U.dispose();n.clear(),n.removeFromParent()}return{root:n,update:k,dispose:se}}Yn();function mg(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,3,64,64,63);return t.addColorStop(0,"rgba(255,255,255,.92)"),t.addColorStop(.52,"rgba(255,255,255,.61)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new cs(n)}function zp(n,e,t){let i=new jo({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",stencil:!1});i.setClearColor(2570588,1),i.outputColorSpace=Zt;let r=new Xo,s=new It(49,1,.075,100),a=new al(16775935,9019338,1.98),o=new ds(16772557,2.24),l=new ds(7917055,2.34),c=new ds(16752484,1.28);o.position.set(4,8,7),l.position.set(-5,5,-4),c.position.set(8,3,-6),r.add(a,o,l,c);let h=Lp();r.add(h.root);let d=mg(),u=[0,1].map(K=>{let re=Ep(K);r.add(re.root);let ce=Pp(),me=new vt(new hs(.019,.019,4.35,6),new nl({color:12110301,metalness:.4,roughness:.48}));me.position.y=2.175;let O=new ai;O.add(ce,me),r.add(O),O.visible=!1;let w=new vt(new _r(2.45,1.32),new ci({map:d,color:264466,opacity:.87,transparent:!0,depthWrite:!1}));w.rotation.x=-Math.PI*.5,r.add(w);let F=new vt(new va(.69,.733,36),new ci({color:new Ie(qn[K]),transparent:!0,opacity:.92,depthWrite:!1}));return F.rotation.x=-Math.PI*.5,r.add(F),{model:re,shadow:w,ring:F,bag:ce,hanger:O}}),p=new ci({color:16774290,transparent:!0,opacity:.94,depthWrite:!1}),f=new $o(new pa(.066,9),p,18);f.frustumCulled=!1,r.add(f);let v=new Re,g=new B,m=new B,y=new B,_=new B,x=new B,C=new si(new B(0,1,0),0),A=new ps,b=0,T=0,S="",P=0,R=1,D=0,V=0,G=!0,X=!1;function J(){let K=n.clientWidth||innerWidth,re=n.clientHeight||innerHeight;if(K===b&&re===T&&S===e.quality&&P===R)return;b=K,T=re,S=e.quality,P=R;let O=Math.max(.52,Math.min(devicePixelRatio||1,S==="high"?3:S==="low"?1.1:2.1,Math.sqrt((S==="high"?2.9:S==="low"?.55:1.55)*1e6/(b*T)))*(S==="auto"?R:1));i.setPixelRatio(O),i.setSize(b,T,!1),s.aspect=b/T,s.fov=S==="low"?51:49,s.updateProjectionMatrix(),G=!0}n.addEventListener("webglcontextlost",K=>{K.preventDefault(),X=performance.now()||1,t("Восстанавливаю 3D…")}),n.addEventListener("webglcontextrestored",()=>{X=!1,G=!0,t("Зал снова на месте")});function $(K,re,ce){return g.set(K,re,ce).project(s),{x:(1+g.x)*.5*b,y:(1-g.y)*.5*T,show:g.z<1&&g.z>0}}function ne(K,re){return A.setFromCamera({x:K/b*2-1,y:-re/T*2+1},s),!A.ray.intersectPlane(C,g)||Math.abs(g.x)>10.25||Math.abs(g.z)>7.55?null:{x:$e(g.x,-7.55,7.55),z:$e(g.z,-5.4,5.4)}}function oe(K,re,ce,me){if(J(),X)return;let O=K.both||K.fight,w=K.players[K.me],F=K.players[1-K.me],Y=b/T,L=Y<.9,z=w.x,E=w.z,j=0,k=0;if(O)z=(w.x+F.x)/2,E=(w.z+F.z)/2,j=Math.abs(w.x-F.x),k=Math.abs(w.z-F.z);else if(K.seen){let ue=F.x-w.x,pe=F.z-w.z,he=.5*(1-$e((Math.hypot(ue,pe)-2.8)/2.75,0,1));z+=ue*he,E+=pe*he}let se=!O&&K.working,M=!!K.fight,U=$e(Math.abs(z)/7,0,1),H=L?se?6.58:7.88:se?5.84:6.82,N=L?se?3.77:4.12:se?3.5:3.88;if(O){let ue=(j+3.45)/(.91*Y);H=Math.max(M?6.65:7.4,ue,6.65+k*.66),N=M?3.64+Math.max(H-8,0)*.2:Math.max(4.5,H*.56+k*.19),M&&L&&(H=$e(5.85/Y,8.35,15),N=4.28),H=Math.min(H,29),N=Math.min(N,14.4)}if(L&&!O&&K.seen){let ue=Math.hypot(w.x-F.x,w.z-F.z),pe=1-$e((ue-2.85)/2.6,0,1),he=Math.min(13.45,.94*(Math.abs(w.x-F.x)+(se||F.duration||F.rx&&F.rx.action==="curl"?2.98:1.88))/(.915*Y)),be=Math.max(0,he-H)*pe;H+=be,N+=be*.28}!M&&L&&Y<.49&&(H+=Math.min(1.05,(.49-Y)*9)),w.action==="punch"&&!O&&(z+=Math.sin(w.yaw)*.56,E+=.19);let W=O?0:Math.sign(z)*U*(L?.13:.64);_.set(z-W,N,E+H);let ee=e.reduced?0:Math.sin(re*.86)*.025;x.set(z-W*.44,M?1.13:1.07+ee,E-(M?0:L?.18:.44)),w.action==="rebirth"&&!e.reduced&&(x.y+=.36*Math.sin(w.phase*Math.PI),_.x+=.55*Math.sin(w.phase*Math.PI)),(G||e.reduced)&&(m.copy(_),y.copy(x),G=!1);let le=1-Math.exp(-ce*7.85);m.lerp(_,le),y.lerp(x,le),s.position.copy(m),s.lookAt(y),s.updateMatrixWorld(),h.update(e.reduced?0:re,ce);for(let ue of K.players){let{model:pe,shadow:he,ring:be,hanger:xe,bag:je}=u[ue.id],we=ue.id===K.me||K.seen||O;if(pe.root.visible=he.visible=be.visible=we,!we){xe.visible=!1;continue}ue.growth=_l(ue),ue.reduced=!!e.reduced,ue.outerLift=M,pe.root.position.set(ue.x,0,ue.z),pe.root.rotation.y=ue.yaw,pe.update(ue,re,ce);let Pe=ue.action==="punch"&&!M;if(Pe){let Ot=pe.punchPoint(g),ot=Ot.x+Math.sin(ue.yaw)*.35,ut=Ot.z+Math.cos(ue.yaw)*.35,dt=xe.visible?1-Math.exp(-ce*12):1;xe.position.set(xe.position.x+(ot-xe.position.x)*dt,2.86,xe.position.z+(ut-xe.position.z)*dt),xe.rotation.y=ue.yaw;let qt=$e((ue.phase-.443)/.557,0,1);je.rotation.x=e.reduced?0:-.19*Math.sin(Math.PI*qt)*(1.09-.76*qt),je.rotation.y=Math.PI}xe.visible=Pe;let Fe=1+ue.growth*.27;he.position.set(ue.x,.056,ue.z+.05),he.scale.setScalar(Fe),be.position.set(ue.x,.061,ue.z),be.scale.setScalar(Fe),be.material.opacity=ue.id===K.me||O?.88:.5}if(f.visible=!!(w.target&&!O),f.visible){let ue=w.target.x-w.x,pe=w.target.z-w.z,he=Math.hypot(ue,pe),be=0;for(let xe=.97+(e.reduced?0:re*.95%.45);xe<he&&be<18;xe+=.45)v.makeRotationX(-Math.PI/2),v.setPosition(w.x+xe*ue/he,.078,w.z+xe*pe/he),f.setMatrixAt(be++,v);f.count=be,f.instanceMatrix.needsUpdate=!0}i.render(r,s),me>0&&me<.3&&e.quality==="auto"&&R>.65&&!K.paused&&(++D,V+=me,D>=90&&(V>3.78&&(R=Math.max(.64,R*.82)),D=0,V=0))}function ve(){for(let K of u)K.model.dispose(),K.shadow.geometry.dispose(),K.shadow.material.dispose(),K.ring.geometry.dispose(),K.ring.material.dispose(),K.hanger.traverse(re=>{re.isMesh&&(re.geometry.dispose(),re.material.dispose())});h.dispose(),f.geometry.dispose(),p.dispose(),d.dispose(),i.dispose()}return{render:oe,project:$,locate:ne,dispose:ve,needsFallback:()=>!!X&&performance.now()-X>2e3,reset:()=>G=!0,mode:"3D",stats:()=>({draws:i.info.render.calls,tris:i.info.render.triangles})}}Yn();var gg={add:'<circle cx="10.5" cy="6.8" r="4.1"/><path d="M2 21v-1.6c0-3.1 3.2-5.8 8.5-5.8q2.1 0 3.4.5M19 11v9m-4.5-4.5h9"/>',users:'<circle cx="8.5" cy="7" r="3.5"/><path d="M1.5 21v-1.8c0-3.4 3.2-5.4 7-5.4s7 2 7 5.4V21zM15 4a3.3 3.3 0 0 1 0 6.4m3 4a5 5 0 0 1 4.5 5.1V21h-3"/>',person:'<circle cx="12" cy="7" r="4.2"/><path d="M3.3 21v-1.5c0-3.8 4.2-6 8.7-6s8.7 2.2 8.7 6V21H3.3Z"/>',enter:'<path d="M13 3h7a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-7M2 12h13m-5-5 5 5-5 5"/>',gamepad:'<path d="M5.5 6h13a3 3 0 0 1 2.8 2.6l1.5 9c.4 3-2.2 4.3-4.1 2.5L15 16H9l-3.7 4.1c-1.9 1.8-4.5.5-4.1-2.5l1.5-9A3 3 0 0 1 5.5 6ZM6 11h4m-2-2v4m7-1 .1 0m3-2 .1 0"/>',play:'<path fill="currentColor" d="M5.5 3.6a.8.8 0 0 1 1.3-.6L21 11.4a.7.7 0 0 1 0 1.2L6.8 21a.8.8 0 0 1-1.3-.6Z"/>',sound:'<path d="M2 9h4l5-5v16l-5-5H2Zm13.5-.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',off:'<path d="M2 9h4l5-5v16l-5-5H2Zm14 0 6 6m-6 0 6-6"/>',music:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17.5" rx="3" ry="3"/><ellipse cx="18" cy="15.5" rx="3" ry="3"/>',gear:'<path d="M9.3 2h5.4l.6 2.8 2.3 1.3 2.7-.8 2.4 4.4-2 2v1.1l2 2-2.4 4.1-2.7-.7-2.3 1.4-.6 2.4H9.3l-.6-2.4-2.3-1.4-2.7.7-2.4-4.1 2-2v-1.1l-2-2 2.4-4.4 2.7.8 2.3-1.3Z"/><circle cx="12" cy="12" r="3.4"/>',info:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.2 2.8C12 12.5 12 13 12 14m0 3.2v.1"/>',close:'<path stroke-width="3.5" d="m6 6 12 12M6 18 18 6"/>',menu:'<path stroke-width="3" d="M4 5h16M4 12h16M4 19h16"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 4.5A2 2 0 0 0 13 3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 1.5 2"/>',share:'<path d="M4 11v9c0 1 .5 1.5 2 1.5h12c1.5 0 2-.5 2-1.5v-9M12 15V2m-5 5 5-5 5 5"/>',qr:'<path d="M2 2h7v7H2zm13 0h7v7h-7zM2 15h7v7H2zM15 19v-4h3m4 0v3m-3 4h3"/>',right:'<path stroke-width="3" d="m9 5 7 7-7 7"/>',arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',check:'<path stroke-width="3" d="m4 12 5 5L20 6"/>',lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 15v2"/>',shop:'<path d="M3 9h18l1 11c0 1-.7 2-2 2H4c-1.3 0-2-1-2-2ZM8 11V6a4 4 0 0 1 8 0v5"/>',bars:'<path stroke-width="3.4" d="M4 20v-3m5 3v-8m5 8V8m5 12V3"/>',key:'<rect x="1" y="4.5" width="22" height="15" rx="3"/><path d="M5 9h.1m3.3 0h.1m3.5 0h.1m3.4 0h.1m3.4 0h.1M6.5 12h.1m3.6 0h.1m3.5 0h.1m3.5 0h.1m-10 4h9"/>',fullscreen:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',home:'<path d="M2 11 12 2l10 9M5 9v12h5v-6h4v6h5V9"/>',rotate:'<path d="M21 10a9.2 9.2 0 1 0-2.8 8.7M21 4v6h-6"/>',plus:'<path stroke-width="3.2" d="M12 4v16M4 12h16"/>',pin:'<path d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12Z"/><circle cx="12" cy="10" r="2"/>',expand:'<path d="M7 15l5-5 5 5"/>',down:'<path d="M7 9l5 5 5-5"/>',train:'<path stroke-width="3.5" d="M7 12h10M6.6 5.5v13m-4-10v7m15-10v13m4-10v7"/>',spark:'<path fill="currentColor" stroke="none" d="M12 0C11 9 9 11 0 12c9 1 11 3 12 12 1-9 3-11 12-12C15 11 13 9 12 0Z"/>'},Ue=(n,e=22)=>`<svg aria-hidden="true" focusable="false" class="i i-${n}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">${gg[n]||""}</svg>`;var Hp=(()=>{let n="#071534",e=(x,C)=>`<path fill="${x}" d="${C}"/>`,t=(x,C,A)=>`<path fill="none" stroke="${x}" stroke-width="${C}" d="${A}"/>`,i=(x,C,A="",b=4.4)=>e(C,x)+A+t(n,b,x),r=(x,C,A,b,T="none",S=0)=>`<circle cx="${x}" cy="${C}" r="${A}" fill="${b}" stroke="${T}" stroke-width="${S}"/>`,s=(x,C)=>`<g transform="${x}">${C}</g>`,a=x=>x+s("translate(64 0) scale(-1 1)",x),o=(x,C,A,b)=>s(`translate(${x} ${C}) scale(${A})`,e(b,"M0-10Q1-2 9 0Q1 1 0 10Q-1 1-9 0Q-1-2 0-10Z")),l="M18 13H6.6C6 23 10 30 22 31",c=a(t(n,9.7,l)+t("#ffb014",5.4,l)+t("#fff196",2,"M6.6 17V13H14"))+i("M15 11H49C49 25 45 34 37 37L38.5 44L45 48V51H19V48L25.5 44L27 37C19 34 15 25 15 11Z","#ffdb18",e("#ff9b0a","M27 36H37L38.5 44L45 48H19L25.5 44Z")+e("#ffea63","M28 38H32V45L23 47L26 44Z")+e("#d76b0a","M25 35H39L37.5 41H26.5Z")+e("#ff9209","M44 12H49C49 29 44 38 32 39Q23 38 20 31C34 38 44 28 44 12Z")+e("#ffbc0a","M16 12H47V18H16Z")+t("#fff7a4",3.7,"M20.5 18Q21 23 23 26")+e("#cf5607","M32 16.8L34.7 22L40.4 22.8L36.3 27L37.2 32.5L32 29.8L26.8 32.5L27.7 27L23.6 22.8L29.3 22Z"))+i("M15 5H49Q52 5 52 8V11Q52 14 49 14H15Q12 14 12 11V8Q12 5 15 5Z","#ffb310",e("#ffec5a","M14 6H49V10H14Z")+t("#fffdec",2.4,"M17 8.5H29"),3.6)+i("M19 48H45L49 54V59.5H15V54Z","#22498e",e("#448cfa","M19 48H45L47 52H17Z")+e("#ffcf23","M23 51H41V57.8H23Z"),4),h=i("M28 5H54L41 21.5H58L15 60L23 38.5H6Z","#ffda10",e("#ff9704","M15 60L31 33H13L6 38.5H23ZM54 5L41 21.5H32L49 5Z")+e("#ffaf07","M15 60L46 27L58 21.5Z")+e("#fff474","M28 5H54L43 10H31L6 38.5Z")+t("#fffde4",3.1,"M21.5 21L29.5 9H39")+t("#fff67f",2.7,"M37 25H48"),4.3),d=i("M7 19.5H15V44.5H7L3 41V23Z","#1462f7",e("#144ccc","M3 35L14 32V44H7L3 41Z")+t("#6cdeff",2.7,"M5.5 28V24L9 21"),3.3)+i("M15 12H20.5L24.5 16V48L20.5 52H15L11 48V16Z","#157dff",e("#1553dd","M11 38L24.4 34V49L20 52H15L11 48Z")+e("#29c9ff","M11 16L15 12H20L24 16V21L11 26Z")+t("#adffff",3.1,"M15 24V18L18 15")+t("#47afff",2.5,"M15 30V42"),3.4),u=s("rotate(-32 32 32)",i("M18 25H46V39H18Z","#b6d6f9",e("#4776af","M20 33H44V38H20Z")+t("#fff",2,"M23 28.5H41"),3.6)+a(d)),p=r(32,32,27.8,"#f68606")+e("#ffbb0a","M7 33A25 25 0 0 0 57 33L52 44Q31 54 11 43Z")+t("#d75d07",2.8,"M17 49L16 51M26 52L25 55M36 53V56M46 49L47 52")+r(32,30,24.5,"#ffdc25")+e("#fff88f","M8 32A24 24 0 0 1 48 12L43 19L17 42Z")+r(32,30,18.3,"#d86a06")+r(32,31.7,16.2,"#ffb00b")+e("#ffca18","M17 38L42 19Q49 24 48 32L29 47Q21 46 17 38Z")+e("#ffe773","M31 19H42L34.5 29H43L24 46L28 35H20Z")+e("#753009","M31 16.5H42L34.5 26.5H43L24 43.5L28 32.5H20Z")+t("#fff",3.2,"M13 21Q16 14 23 11")+o(47,14,.7,"#fff")+r(32,32,27.8,"none",n,4.4),f=i("M31 60C15 60 6 49 8 34Q9 25 17 17Q16 25 21 28C28 19 30 12 27 4C39 8 47 17 46 27Q51 25 52 20C57 26 59 35 56 43Q51 60 31 60Z","#ff5021",e("#dc1837","M46 28Q50 26 52 20C57 26 59 35 56 43Q51 60 31 60C15 60 6 49 8 34C14 52 35 47 38 30Q41 25 39 17Q44 21 46 28Z")+e("#ff920c","M12 38Q16 42 21 40Q19 35 23 29Q27 24 31 15Q42 26 38 37Q45 36 49 31Q51 51 35 59H27Q13 54 12 38Z")+e("#ffe32a","M31 59C20 59 15 48 21 39L25 43Q32 37 31 27Q43 36 44 45C45 53 39 59 31 59Z")+e("#fff9be","M32 59C26 57 25 51 33 42Q42 54 32 59Z")+t("#ffddb1",3.2,"M33 12L35 15")+t("#ffbf8f",2.6,"M13 32L14 29"),4.5),v=s("translate(-1.5 0) rotate(10 32 32)",i("M16 20C16 9 23 5 34 5H40C50 5 55 11 55 21V27Q55 36 48 45L21 46C17 40 8 39 8 28Q8 17 16 20Z","#fb3042",e("#bf1036","M49 8Q55 12 55 22V28Q55 37 47 45L22 46L18 40C32 45 45 39 46 28C38 24 30 25 24 30Q28 21 41 22C50 22 51 15 49 8Z")+e("#ff6e5d","M17 18Q19 5 34 5H40Q49 6 51 13C38 8 34 19 17 18Z")+t("#fff0c9",3.9,"M23 15Q26 10 34 10")+t("#ff9586",3.1,"M40 10L42 10.4")+e("#e31c3c","M9 29Q12 36 22 31L23 38Q15 41 9 29Z")+t("#811430",3.5,"M15 20Q20 21 23 30Q27 24 36 25L40 25.5")+t("#ffab88",3.2,"M13 25Q12 27 13 30"))+i("M20 43H48L50 46V55Q50 58 47 58H20Q17 58 17 55V46Z","#f7283c",e("#ad0c34","M17 51H49V58H19Z")+e("#f1f8ff","M24 44H42V57H24Z")+e("#b4d1f6","M24 53H42V57H24Z")+t("#182954",2.8,"M29 50H37"),4)),g=s("translate(1 0)",i("M50 50A26.4 26.4 0 1 1 50.7 15.6L58 8.7L59.5 33L33.4 25.8L41.4 20.7A15 15 0 1 0 41.3 43Q47 37 51 42Q54.6 46 50 50Z","#9a48ff",e("#6724cd","M6 38Q24 63 47 42Q52 41 52 46L49 52Q24 71 6 38Z")+e("#c78bff","M6 26Q19-4 49 16L46 20Q22 6 6 28Z")+e("#d89eff","M34 26L58 9L53 22Z")+e("#7832e2","M34 26L53 22L59 33Z")+t("#ffdeff",3.6,"M11 27Q16 12 31 11")+t("#e4b7ff",3.4,"M14 43Q26 60 46 46"),4.2)+o(30.2,32,1.24,"#8a4af5")+o(30.2,32,.94,"#faf4ff")+o(54.3,54,.77,"#e1a2ff")+o(54.3,54,.42,"#fff")+o(10,9.5,.61,"#86f7ff"));function m(x,C,A){return s(`rotate(${x} 32 32)`,i("M32-5L39.2 4V46H24.8V4Z","#f4fcff",e("#82ccfd","M32-4L39 4V46H32Z")+e("#498ae2","M32 36L39 30V46H32Z")+e("#b1ebff","M25 27L32 20V27L25 34Z"),3.7)+i("M27 46H37V60Q39 66 34 69H30Q25 66 27 60Z",C,t(A,2.9,"M31 49V59")+e("#ffba07","M27 60H37V65L34 69H30L27 65Z")+t("#fff784",2,"M29 61H34"),3.4)+i("M20 44L25 40H39L44 44V50L37 48L32 52L27 48L20 50Z","#ffb20e",e("#ffed69","M20 44L25 40H39L44 44V46L32 43L20 46Z"),3.2))}let y=m(-45,"#ec3233","#ff9882")+m(45,"#1773fb","#61f0ff"),_=i("M12 50L7.7 22A5 5 0 1 1 13.1 17.8L21 25.5L28.4 12.4A5.45 5.45 0 1 1 35.6 12.4L43 25.5L50.9 17.8A5 5 0 1 1 56.3 22L52 50Z","#ffd01a",e("#ff9106","M8 17L21 26L18 40L30 45H12ZM56 17L52 47H26Q45 40 43 26Z")+e("#fff36a","M8 17L21 26L32 9L43 26L56 17L44 32L32 16L20 32Z")+t("#fffdd5",2.7,"M24 27L30 18")+r(7.5,16,1.9,"#fff8ae")+r(55,16,1.9,"#fff8ae")+r(31,7.5,2.7,"#fff68b"),3.8)+i("M11 46Q32 42 53 46L52 57Q32 53 12 57Z","#ffad0a",e("#ffe53e","M11 46Q32 42 53 46L52 51Q32 47 12 51Z")+t("#fff6a5",2.4,"M18 48L24 47"),3.7)+i("M32 22L39.4 31.5L32 40.5L24.6 31.5Z","#209bff",e("#194ada","M25 31.5H39L32 40.5Z")+e("#8effff","M32 22V31.5H25Z"),2.8);return{trophy:["Кубок",c],bolt:["Молния",h],dumbbell:["Гантель",u],coin:["Монета",p],flame:["Огонь",f],boxing:["Боксёрская перчатка",v],portal:["Перерождение",g],swords:["Дуэль",y],crown:["Корона",_]}})();function Ve(n,e=32){if(typeof n!="string"||!Object.prototype.hasOwnProperty.call(Hp,n))return"";let[t,i]=Hp[n],r=typeof e=="string"?Number(e):e,s=Number.isFinite(r)&&r>0?r:32;return`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64" role="img" aria-label="${t}" focusable="false" fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`}function Aa(n){return Number.isFinite(n)&&n>0?Math.floor(n):0}function Xt(n,e,t,i,r,s,a){return{id:n,title:e,desc:t,icon:i,current:Math.min(Aa(r),s),goal:s,reward:a}}function Ca(n={}){let e=n??{},t=Array.isArray(e.counts)?e.counts:[],i=Aa(e.rebirth),r=Math.max(Aa(e.power),Aa(e.best),i?450:0),s=0;for(let a=0;a<4;a++)Aa(t[a])>=50&&s++;return[Xt("reps10","Счёт до десяти","Сделай 10 повторов.","dumbbell",e.reps,10,6),Xt("power25","Четвертак","Доведи силу до 25.","bolt",r,25,4),Xt("bells15","Обе в деле","Сделай 15 повторов с гантелями.","dumbbell",t[0],15,5),Xt("combo20","Метроном","Собери комбо ×20.","flame",e.combo,20,6),Xt("power90","Почти сотня","Доведи силу до 90.","bolt",r,90,8),Xt("bag20","Груша в пляс","Ударь по груше 20 раз.","boxing",t[1],20,8),Xt("duel1","До гонга","Заверши дуэль с любым счётом.","swords",e.duels,1,10),Xt("power200","Двойная сотня","Доведи силу до 200.","bolt",r,200,12),Xt("bench25","Гриф вверх","Сделай 25 жимов штанги.","dumbbell",t[2],25,12),Xt("squat30","Пятки в пол","Сделай 30 приседаний.","flame",t[3],30,14),Xt("power450","Заряд портала","Доведи силу до 450.","portal",r,450,18),Xt("rebirth1","Дубль два","Соверши первое перерождение.","crown",i,1,25),Xt("wins3","Три зарубки","Выиграй 3 дуэли.","swords",e.wins,3,20),Xt("earned500","Звон железа","Заработай 500 монет за повторы.","coin",e.earned,500,25),Xt("all50","Четыре по 50","По 50 повторов в каждом упражнении.","trophy",s,4,35)]}Yn();var Vp={press:[0,.19,.28],up:[.35,.61,.22],punch:[1,.5,.3],coin:[1.55,.85,.29],rise:[2.5,2,.46]},Ge=Object.assign({sound:!0,music:!0,quality:"auto",reduced:matchMedia("(prefers-reduced-motion: reduce)").matches},Ta("options")||{}),At,An,Ml,Su=!1,Is,Gp=!1;function Ds(){if(!At||At.state==="closed")return;let n=Gp&&Ge.music&&!document.hidden;!An&&n&&vg(),Is&&Is.gain.setTargetAtTime(n?.145:0,At.currentTime,.075)}function Er(n,e){Ge[n]=e,_u("options",Ge),Ds()}function Tu(n){Gp=n,Ds()}async function Wp(n){let e=await fetch(n);if(!e.ok)throw Error("audio");let t=await e.arrayBuffer();return At.decodeAudioData(t)}var wu=!1;async function vg(){if(!wu){wu=!0;try{let n=await Wp("./audio/battle.mp3");An=At.createBufferSource(),Is=At.createGain(),Is.gain.value=0,An.buffer=n,An.loop=!0,An.loopStart=0,An.loopEnd=Math.min(32,n.duration),An.connect(Is),Is.connect(At.destination),An.start(),Ds()}catch{An=null}finally{wu=!1}}}function Ar(){if(!(!Ge.sound&&!Ge.music))try{At||(At=new(window.AudioContext||window.webkitAudioContext),At.onstatechange=Ds),At.state!=="running"&&At.resume().catch(()=>{}),!Ml&&!Su&&Ge.sound&&(Su=!0,Wp("./audio/fx.mp3").then(n=>Ml=n).catch(()=>{}).finally(()=>Su=!1)),Ds()}catch{}}function yt(n,e=1,t=1){if(!(!At||!Ml||!Ge.sound||document.hidden||!Vp[n]))try{let[i,r,s]=Vp[n],a=At.createBufferSource(),o=At.createGain();a.buffer=Ml,a.playbackRate.value=e,o.gain.value=s*t,a.connect(o),o.connect(At.destination),a.onended=()=>{o.disconnect(),a.disconnect()},a.start(0,i,r)}catch{}}document.addEventListener("visibilitychange",()=>{At&&(document.hidden?At.suspend().catch(()=>{}):At.resume().catch(()=>{}),Ds())});document.addEventListener("pointerdown",Ar,{capture:!0,passive:!0});document.addEventListener("keydown",Ar,{capture:!0,passive:!0});Yn();var Us=function(n,e){let r=n,s=Ra[e],a=null,o=0,l=null,c=[],h={},d=function(b,T){o=r*4+17,a=(function(S){let P=new Array(S);for(let R=0;R<S;R+=1){P[R]=new Array(S);for(let D=0;D<S;D+=1)P[R][D]=null}return P})(o),u(0,0),u(o-7,0),u(0,o-7),v(),f(),m(b,T),r>=7&&g(b),l==null&&(l=x(r,s,c)),y(l,T)},u=function(b,T){for(let S=-1;S<=7;S+=1)if(!(b+S<=-1||o<=b+S))for(let P=-1;P<=7;P+=1)T+P<=-1||o<=T+P||(0<=S&&S<=6&&(P==0||P==6)||0<=P&&P<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=P&&P<=4?a[b+S][T+P]=!0:a[b+S][T+P]=!1)},p=function(){let b=0,T=0;for(let S=0;S<8;S+=1){d(!0,S);let P=Jn.getLostPoint(h);(S==0||b>P)&&(b=P,T=S)}return T},f=function(){for(let b=8;b<o-8;b+=1)a[b][6]==null&&(a[b][6]=b%2==0);for(let b=8;b<o-8;b+=1)a[6][b]==null&&(a[6][b]=b%2==0)},v=function(){let b=Jn.getPatternPosition(r);for(let T=0;T<b.length;T+=1)for(let S=0;S<b.length;S+=1){let P=b[T],R=b[S];if(a[P][R]==null)for(let D=-2;D<=2;D+=1)for(let V=-2;V<=2;V+=1)D==-2||D==2||V==-2||V==2||D==0&&V==0?a[P+D][R+V]=!0:a[P+D][R+V]=!1}},g=function(b){let T=Jn.getBCHTypeNumber(r);for(let S=0;S<18;S+=1){let P=!b&&(T>>S&1)==1;a[Math.floor(S/3)][S%3+o-8-3]=P}for(let S=0;S<18;S+=1){let P=!b&&(T>>S&1)==1;a[S%3+o-8-3][Math.floor(S/3)]=P}},m=function(b,T){let S=s<<3|T,P=Jn.getBCHTypeInfo(S);for(let R=0;R<15;R+=1){let D=!b&&(P>>R&1)==1;R<6?a[R][8]=D:R<8?a[R+1][8]=D:a[o-15+R][8]=D}for(let R=0;R<15;R+=1){let D=!b&&(P>>R&1)==1;R<8?a[8][o-R-1]=D:R<9?a[8][15-R-1+1]=D:a[8][15-R-1]=D}a[o-8][8]=!b},y=function(b,T){let S=-1,P=o-1,R=7,D=0,V=Jn.getMaskFunction(T);for(let G=o-1;G>0;G-=2)for(G==6&&(G-=1);;){for(let X=0;X<2;X+=1)if(a[P][G-X]==null){let J=!1;D<b.length&&(J=(b[D]>>>R&1)==1),V(P,G-X)&&(J=!J),a[P][G-X]=J,R-=1,R==-1&&(D+=1,R=7)}if(P+=S,P<0||o<=P){P-=S,S=-S;break}}},_=function(b,T){let S=0,P=0,R=0,D=new Array(T.length),V=new Array(T.length);for(let $=0;$<T.length;$+=1){let ne=T[$].dataCount,oe=T[$].totalCount-ne;P=Math.max(P,ne),R=Math.max(R,oe),D[$]=new Array(ne);for(let ce=0;ce<D[$].length;ce+=1)D[$][ce]=255&b.getBuffer()[ce+S];S+=ne;let ve=Jn.getErrorCorrectPolynomial(oe),re=Pa(D[$],ve.getLength()-1).mod(ve);V[$]=new Array(ve.getLength()-1);for(let ce=0;ce<V[$].length;ce+=1){let me=ce+re.getLength()-V[$].length;V[$][ce]=me>=0?re.getAt(me):0}}let G=0;for(let $=0;$<T.length;$+=1)G+=T[$].totalCount;let X=new Array(G),J=0;for(let $=0;$<P;$+=1)for(let ne=0;ne<T.length;ne+=1)$<D[ne].length&&(X[J]=D[ne][$],J+=1);for(let $=0;$<R;$+=1)for(let ne=0;ne<T.length;ne+=1)$<V[ne].length&&(X[J]=V[ne][$],J+=1);return X},x=function(b,T,S){let P=jp.getRSBlocks(b,T),R=Xp();for(let V=0;V<S.length;V+=1){let G=S[V];R.put(G.getMode(),4),R.put(G.getLength(),Jn.getLengthInBits(G.getMode(),b)),G.write(R)}let D=0;for(let V=0;V<P.length;V+=1)D+=P[V].dataCount;if(R.getLengthInBits()>D*8)throw"code length overflow. ("+R.getLengthInBits()+">"+D*8+")";for(R.getLengthInBits()+4<=D*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=D*8||(R.put(236,8),R.getLengthInBits()>=D*8));)R.put(17,8);return _(R,P)};h.addData=function(b,T){T=T||"Byte";let S=null;switch(T){case"Numeric":S=yg(b);break;case"Alphanumeric":S=_g(b);break;case"Byte":S=xg(b);break;case"Kanji":S=bg(b);break;default:throw"mode:"+T}c.push(S),l=null},h.isDark=function(b,T){if(b<0||o<=b||T<0||o<=T)throw b+","+T;return a[b][T]},h.getModuleCount=function(){return o},h.make=function(){if(r<1){let b=1;for(;b<40;b++){let T=jp.getRSBlocks(b,s),S=Xp();for(let R=0;R<c.length;R++){let D=c[R];S.put(D.getMode(),4),S.put(D.getLength(),Jn.getLengthInBits(D.getMode(),b)),D.write(S)}let P=0;for(let R=0;R<T.length;R++)P+=T[R].dataCount;if(S.getLengthInBits()<=P*8)break}r=b}d(!1,p())},h.createTableTag=function(b,T){b=b||2,T=typeof T>"u"?b*4:T;let S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+T+"px;",S+='">',S+="<tbody>";for(let P=0;P<h.getModuleCount();P+=1){S+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+b+"px;",S+=" height: "+b+"px;",S+=" background-color: ",S+=h.isDark(P,R)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},h.createSvgTag=function(b,T,S,P){let R={};typeof arguments[0]=="object"&&(R=arguments[0],b=R.cellSize,T=R.margin,S=R.alt,P=R.title),b=b||2,T=typeof T>"u"?b*4:T,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-title":null;let D=h.getModuleCount()*b+T*2,V,G,X,J,$="",ne;for(ne="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",$+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',$+=R.scalable?"":' width="'+D+'px" height="'+D+'px"',$+=' viewBox="0 0 '+D+" "+D+'" ',$+=' preserveAspectRatio="xMinYMin meet"',$+=P.text||S.text?' role="img" aria-labelledby="'+C([P.id,S.id].join(" ").trim())+'"':"",$+=">",$+=P.text?'<title id="'+C(P.id)+'">'+C(P.text)+"</title>":"",$+=S.text?'<description id="'+C(S.id)+'">'+C(S.text)+"</description>":"",$+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',$+='<path d="',X=0;X<h.getModuleCount();X+=1)for(J=X*b+T,V=0;V<h.getModuleCount();V+=1)h.isDark(X,V)&&(G=V*b+T,$+="M"+G+","+J+ne);return $+='" stroke="transparent" fill="black"/>',$+="</svg>",$},h.createDataURL=function(b,T){b=b||2,T=typeof T>"u"?b*4:T;let S=h.getModuleCount()*b+T*2,P=T,R=S-T;return Tg(S,S,function(D,V){if(P<=D&&D<R&&P<=V&&V<R){let G=Math.floor((D-P)/b),X=Math.floor((V-P)/b);return h.isDark(X,G)?0:1}else return 1})},h.createImgTag=function(b,T,S){b=b||2,T=typeof T>"u"?b*4:T;let P=h.getModuleCount()*b+T*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(b,T),R+='"',R+=' width="',R+=P,R+='"',R+=' height="',R+=P,R+='"',S&&(R+=' alt="',R+=C(S),R+='"'),R+="/>",R};let C=function(b){let T="";for(let S=0;S<b.length;S+=1){let P=b.charAt(S);switch(P){case"<":T+="&lt;";break;case">":T+="&gt;";break;case"&":T+="&amp;";break;case'"':T+="&quot;";break;default:T+=P;break}}return T},A=function(b){b=typeof b>"u"?2:b;let S=h.getModuleCount()*1+b*2,P=b,R=S-b,D,V,G,X,J,$={"██":"█","█ ":"▀"," █":"▄","  ":" "},ne={"██":"▀","█ ":"▀"," █":" ","  ":" "},oe="";for(D=0;D<S;D+=2){for(G=Math.floor((D-P)/1),X=Math.floor((D+1-P)/1),V=0;V<S;V+=1)J="█",P<=V&&V<R&&P<=D&&D<R&&h.isDark(G,Math.floor((V-P)/1))&&(J=" "),P<=V&&V<R&&P<=D+1&&D+1<R&&h.isDark(X,Math.floor((V-P)/1))?J+=" ":J+="█",oe+=b<1&&D+1>=R?ne[J]:$[J];oe+=`
`}return S%2&&b>0?oe.substring(0,oe.length-S-1)+Array(S+1).join("▀"):oe.substring(0,oe.length-1)};return h.createASCII=function(b,T){if(b=b||1,b<2)return A(T);b-=1,T=typeof T>"u"?b*2:T;let S=h.getModuleCount()*b+T*2,P=T,R=S-T,D,V,G,X,J=Array(b+1).join("██"),$=Array(b+1).join("  "),ne="",oe="";for(D=0;D<S;D+=1){for(G=Math.floor((D-P)/b),oe="",V=0;V<S;V+=1)X=1,P<=V&&V<R&&P<=D&&D<R&&h.isDark(G,Math.floor((V-P)/b))&&(X=0),oe+=X?J:$;for(G=0;G<b;G+=1)ne+=oe+`
`}return ne.substring(0,ne.length-1)},h.renderTo2dContext=function(b,T){T=T||2;let S=h.getModuleCount();for(let P=0;P<S;P++)for(let R=0;R<S;R++)b.fillStyle=h.isDark(P,R)?"black":"white",b.fillRect(R*T,P*T,T,T)},h};Us.stringToBytes=function(n){let e=[];for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);e.push(i&255)}return e};Us.createStringToBytes=function(n,e){let t=(function(){let r=Sg(n),s=function(){let l=r.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=r.read();if(l==-1)break;let c=s(),h=s(),d=s(),u=String.fromCharCode(l<<8|c),p=h<<8|d;o[u]=p,a+=1}if(a!=e)throw a+" != "+e;return o})(),i=63;return function(r){let s=[];for(let a=0;a<r.length;a+=1){let o=r.charCodeAt(a);if(o<128)s.push(o);else{let l=t[r.charAt(a)];typeof l=="number"?(l&255)==l?s.push(l):(s.push(l>>>8),s.push(l&255)):s.push(i)}}return s}};var Ht={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ra={L:1,M:0,Q:3,H:2},Zn={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Jn=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,i=21522,r={},s=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return r.getBCHTypeInfo=function(a){let o=a<<10;for(;s(o)-s(e)>=0;)o^=e<<s(o)-s(e);return(a<<10|o)^i},r.getBCHTypeNumber=function(a){let o=a<<12;for(;s(o)-s(t)>=0;)o^=t<<s(o)-s(t);return a<<12|o},r.getPatternPosition=function(a){return n[a-1]},r.getMaskFunction=function(a){switch(a){case Zn.PATTERN000:return function(o,l){return(o+l)%2==0};case Zn.PATTERN001:return function(o,l){return o%2==0};case Zn.PATTERN010:return function(o,l){return l%3==0};case Zn.PATTERN011:return function(o,l){return(o+l)%3==0};case Zn.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Zn.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Zn.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Zn.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},r.getErrorCorrectPolynomial=function(a){let o=Pa([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Pa([1,Kn.gexp(l)],0));return o},r.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Ht.MODE_NUMBER:return 10;case Ht.MODE_ALPHA_NUM:return 9;case Ht.MODE_8BIT_BYTE:return 8;case Ht.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Ht.MODE_NUMBER:return 12;case Ht.MODE_ALPHA_NUM:return 11;case Ht.MODE_8BIT_BYTE:return 16;case Ht.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Ht.MODE_NUMBER:return 14;case Ht.MODE_ALPHA_NUM:return 13;case Ht.MODE_8BIT_BYTE:return 16;case Ht.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},r.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1){let p=0,f=a.isDark(d,u);for(let v=-1;v<=1;v+=1)if(!(d+v<0||o<=d+v))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||v==0&&g==0||f==a.isDark(d+v,u+g)&&(p+=1);p>5&&(l+=3+p-5)}for(let d=0;d<o-1;d+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(d,u)&&(p+=1),a.isDark(d+1,u)&&(p+=1),a.isDark(d,u+1)&&(p+=1),a.isDark(d+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(d,u)&&!a.isDark(d,u+1)&&a.isDark(d,u+2)&&a.isDark(d,u+3)&&a.isDark(d,u+4)&&!a.isDark(d,u+5)&&a.isDark(d,u+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,d)&&!a.isDark(u+1,d)&&a.isDark(u+2,d)&&a.isDark(u+3,d)&&a.isDark(u+4,d)&&!a.isDark(u+5,d)&&a.isDark(u+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1)a.isDark(u,d)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},r})(),Kn=(function(){let n=new Array(256),e=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)e[n[i]]=i;let t={};return t.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},t.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},t})(),Pa=function(n,e){if(typeof n.length>"u")throw n.length+"/"+e;let t=(function(){let r=0;for(;r<n.length&&n[r]==0;)r+=1;let s=new Array(n.length-r+e);for(let a=0;a<n.length-r;a+=1)s[a]=n[a+r];return s})(),i={};return i.getAt=function(r){return t[r]},i.getLength=function(){return t.length},i.multiply=function(r){let s=new Array(i.getLength()+r.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<r.getLength();o+=1)s[a+o]^=Kn.gexp(Kn.glog(i.getAt(a))+Kn.glog(r.getAt(o)));return Pa(s,0)},i.mod=function(r){if(i.getLength()-r.getLength()<0)return i;let s=Kn.glog(i.getAt(0))-Kn.glog(r.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<r.getLength();o+=1)a[o]^=Kn.gexp(Kn.glog(r.getAt(o))+s);return Pa(a,0).mod(r)},i},jp=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(r,s){let a={};return a.totalCount=r,a.dataCount=s,a},t={},i=function(r,s){switch(s){case Ra.L:return n[(r-1)*4+0];case Ra.M:return n[(r-1)*4+1];case Ra.Q:return n[(r-1)*4+2];case Ra.H:return n[(r-1)*4+3];default:return}};return t.getRSBlocks=function(r,s){let a=i(r,s);if(typeof a>"u")throw"bad rs block @ typeNumber:"+r+"/errorCorrectionLevel:"+s;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],d=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(e(d,u))}return l},t})(),Xp=function(){let n=[],e=0,t={};return t.getBuffer=function(){return n},t.getAt=function(i){let r=Math.floor(i/8);return(n[r]>>>7-i%8&1)==1},t.put=function(i,r){for(let s=0;s<r;s+=1)t.putBit((i>>>r-s-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(i){let r=Math.floor(e/8);n.length<=r&&n.push(0),i&&(n[r]|=128>>>e%8),e+=1},t},yg=function(n){let e=Ht.MODE_NUMBER,t=n,i={};i.getMode=function(){return e},i.getLength=function(a){return t.length},i.write=function(a){let o=t,l=0;for(;l+2<o.length;)a.put(r(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(r(o.substring(l,l+1)),4):o.length-l==2&&a.put(r(o.substring(l,l+2)),7))};let r=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+s(a.charAt(l));return o},s=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},_g=function(n){let e=Ht.MODE_ALPHA_NUM,t=n,i={};i.getMode=function(){return e},i.getLength=function(s){return t.length},i.write=function(s){let a=t,o=0;for(;o+1<a.length;)s.put(r(a.charAt(o))*45+r(a.charAt(o+1)),11),o+=2;o<a.length&&s.put(r(a.charAt(o)),6)};let r=function(s){if("0"<=s&&s<="9")return s.charCodeAt(0)-48;if("A"<=s&&s<="Z")return s.charCodeAt(0)-65+10;switch(s){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+s}};return i},xg=function(n){let e=Ht.MODE_8BIT_BYTE,t=n,i=Us.stringToBytes(n),r={};return r.getMode=function(){return e},r.getLength=function(s){return i.length},r.write=function(s){for(let a=0;a<i.length;a+=1)s.put(i[a],8)},r},bg=function(n){let e=Ht.MODE_KANJI,t=n,i=Us.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("友",38726);let r=i(n),s={};return s.getMode=function(){return e},s.getLength=function(a){return~~(r.length/2)},s.write=function(a){let o=r,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},s},qp=function(){let n=[],e={};return e.writeByte=function(t){n.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,i,r){i=i||0,r=r||t.length;for(let s=0;s<r;s+=1)e.writeByte(t[s+i])},e.writeString=function(t){for(let i=0;i<t.length;i+=1)e.writeByte(t.charCodeAt(i))},e.toByteArray=function(){return n},e.toString=function(){let t="";t+="[";for(let i=0;i<n.length;i+=1)i>0&&(t+=","),t+=n[i];return t+="]",t},e},Mg=function(){let n=0,e=0,t=0,i="",r={},s=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return r.writeByte=function(o){for(n=n<<8|o&255,e+=8,t+=1;e>=6;)s(n>>>e-6),e-=6},r.flush=function(){if(e>0&&(s(n<<6-e),n=0,e=0),t%3!=0){let o=3-t%3;for(let l=0;l<o;l+=1)i+="="}},r.toString=function(){return i},r},Sg=function(n){let e=n,t=0,i=0,r=0,s={};s.read=function(){for(;r<8;){if(t>=e.length){if(r==0)return-1;throw"unexpected end of file./"+r}let l=e.charAt(t);if(t+=1,l=="=")return r=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),r+=6}let o=i>>>r-8&255;return r-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return s},wg=function(n,e){let t=n,i=e,r=new Array(n*e),s={};s.setPixel=function(c,h,d){r[h*t+c]=d},s.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(i),c.writeByte(0);let h=2,d=o(h);c.writeByte(h);let u=0;for(;d.length-u>255;)c.writeByte(255),c.writeBytes(d,u,255),u+=255;c.writeByte(d.length-u),c.writeBytes(d,u,d.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,d=0,u=0,p={};return p.write=function(f,v){if(f>>>v)throw"length over";for(;d+v>=8;)h.writeByte(255&(f<<d|u)),v-=8-d,f>>>=8-d,u=0,d=0;u=f<<d|u,d=d+v},p.flush=function(){d>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,d=(1<<c)+1,u=c+1,p=l();for(let y=0;y<h;y+=1)p.add(String.fromCharCode(y));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(d));let f=qp(),v=a(f);v.write(h,u);let g=0,m=String.fromCharCode(r[g]);for(g+=1;g<r.length;){let y=String.fromCharCode(r[g]);g+=1,p.contains(m+y)?m=m+y:(v.write(p.indexOf(m),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(m+y)),m=y)}return v.write(p.indexOf(m),u),v.write(d,u),v.flush(),f.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(u){if(d.contains(u))throw"dup key:"+u;c[u]=h,h+=1},d.size=function(){return h},d.indexOf=function(u){return c[u]},d.contains=function(u){return typeof c[u]<"u"},d};return s},Tg=function(n,e,t){let i=wg(n,e);for(let o=0;o<e;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,t(l,o));let r=qp();i.write(r);let s=Mg(),a=r.toByteArray();for(let o=0;o<a.length;o+=1)s.writeByte(a[o]);return s.flush(),"data:image/gif;base64,"+s},$p=Us,zv=Us.stringToBytes;var ge=n=>document.getElementById(n),gt=(n,e)=>{let t=ge(n);t&&t.textContent!==String(e)&&(t.textContent=e)};var tt=(n,e,t="azure",i="",r="")=>`<button type="button" class="btn ${t}" data-do="${n}" ${r}>${i?Ue(i):""}${e}</button>`,Rr=(n,e,t,i="")=>`<button type="button" class="square ${i}" data-do="${n}" title="${t}" aria-label="${t}">${Ue(e,22)}</button>`,Cr=(n,e,t="")=>`<li>${typeof n=="string"?n[0]===":"?Ue(n.slice(1),25):Ve(n,36):""}<div><b>${e}</b><p>${t}</p></div></li>`,Yp=()=>({...xl(Ta("main")),key:"main"}),Zp=(n,e)=>`data-do="${n}" data-n="${e}"`;var Eg="Прогресс сохраняется в этом браузере.",La=new Map;function Ag(n){if(La.has(n))return La.get(n);let e=$p(0,"M");e.addData(n,"Byte"),e.make();let t="",i=e.getModuleCount();for(let s=0;s<i;s++)for(let a=0;a<i;a++)e.isDark(s,a)&&(t+="M"+(a+4)+" "+(s+4)+"h1v1h-1z");let r=`<svg role="img" aria-label="QR-код для входа друга" viewBox="0 0 ${i+8} ${i+8}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${i+8}v${i+8}H0z"/><path fill="#040e22" d="${t}"/></svg>`;return La.size>4&&La.clear(),La.set(n,r),r}function Ns(n,e,t){return`<div class="stat">${Ve(t,27)}<b>${e}</b><small>${n}</small></div>`}function Jp(n,e){return`<div class="track"><i style="width:${Math.min(100,n/e*100)}%"></i></div>`}function Eu(n,e,t){return`<button class="option" role="switch" aria-checked="${!!Ge[n]}" data-setting="${n}" data-do="pref">${Ue(t)}<span>${e}</span><i></i></button>`}var Cg={connecting:"Подключение…",waiting:"Ждём друга",connected:"Друг в зале",reconnecting:"Возвращаем связь…",full:"Зал уже занят",error:"Нет соединения"},Sl=class{constructor(e){this.g=e,this.page="",this.previous=null,this.pid=0,this.quiet=!1,this.applyOptions(),document.addEventListener("click",t=>{let i=t.target.closest("button[data-do]");!i||i.disabled||(i.dataset.do!=="mute"&&yt("press",.88+Math.random()*.15,.66),this.act(i.dataset.do,i,t))}),ge("overlay").addEventListener("click",t=>{t.target===ge("overlay")&&this.back()}),ge("overlay").addEventListener("submit",t=>{t.preventDefault(),this.join()}),document.addEventListener("keydown",t=>{if(!this.page)return;if(t.key==="Escape"){t.preventDefault(),this.back();return}if(t.key!=="Tab")return;let i=[...ge("sheet").querySelectorAll("button:not(:disabled),input,a")].filter(s=>s.offsetWidth>0);if(!i.length){t.preventDefault();return}let r=i.indexOf(document.activeElement);(r<0||!t.shiftKey&&r===i.length-1||t.shiftKey&&r===0)&&(t.preventDefault(),i[t.shiftKey?i.length-1:0].focus())}),this.home()}applyOptions(){document.documentElement.classList.toggle("calm",!!Ge.reduced);let e=document.querySelector('[data-do="mute"]');if(e){let t=!Ge.music&&!Ge.sound;e.innerHTML=Ue(t?"off":"sound"),e.setAttribute("aria-label",t?"Включить звук":"Выключить звук"),e.title=e.getAttribute("aria-label")}}home(){this.close(),ge("home").hidden=!1,ge("field").hidden=!0;let e=Yp();ge("homeUI").innerHTML=`
     <div class="topbar">
       <button class="badgebox" aria-label="Мой прогресс" data-do="profile">${Ve("trophy",35)}<span><b>${wa(e)}</b><small>${e.rebirth?"Перерождений "+et(e.rebirth):"Сила "+et(e.power)}</small></span></button>
       <div class="spacer"></div>
       ${Rr("mute",Ge.sound||Ge.music?"sound":"off","Выключить звук")}
       ${Rr("settings","gear","Настройки")}
     </div>
     <div class="title-screen">
       <h1 class="word" data-word="КАЧКИ"><span>КАЧКИ</span></h1>
       <div class="strap"><b>БИТВА ЗА ЗАЛ</b></div>
       <i class="spark one">${Ue("spark")}</i><i class="spark two">${Ue("spark")}</i>
     </div>
     <div class="menuStack">
       ${tt("create","Создать зал","gold","add")}
       ${tt("join","Войти по коду","azure","enter")}
       ${tt("solo","Играть одному","slate","play")}
     </div>
     <div class="home-extra">
       <button class="textbtn" data-do="help">${Ue("info",19)} Как играть</button>
       <span class="desktopOnly dotline">•</span><button class="textbtn desktopOnly" data-do="local">${Ue("key",22)} Вдвоём на ПК</button>
     </div>`,this.applyOptions(),this.pid=0,this.parentView=""}toast(e,t=2450){let i=ge("toast");clearTimeout(this.toaster),i.textContent=e,i.hidden=!1,i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),this.toaster=setTimeout(()=>{i.hidden=!0},t)}hideToast(){ge("toast").hidden=!0,clearTimeout(this.toaster)}close(){if(!this.page)return;let e=this.page;this.page="",ge("overlay").hidden=!0,ge("sheet").innerHTML="",ge("field").inert=!1,ge("home").inert=!1,document.activeElement instanceof HTMLInputElement&&document.activeElement.blur(),this.g.clearInput?.(),this.previous?.isConnected&&this.previous.offsetWidth&&this.previous.focus&&this.previous.focus({preventScroll:!0}),this.previous=null,document.documentElement.style.removeProperty("--vh"),document.documentElement.style.removeProperty("--vvtop"),e==="join"&&this.g.mode==="home"&&this.g.clearHash()}back(){if(this.page==="loading")return;this.page==="duelResult"&&this.g.dismissResult(),this.page==="pending"&&this.g.cancelInvite();let e=this.parentView;if(e){this.parentView="",this.open(e);return}this.close()}show(e,t,i,r="",s=!1,a=!1){let o=ge("overlay"),l=ge("sheet"),c=a?l.scrollTop:0;this.hideToast(),this.page||(this.previous=document.activeElement,this.g.clearInput?.(),ge("home").inert=!0,ge("field").inert=!0),this.page=e,o.hidden=!1,l.className=r,l.innerHTML=`<header class="modalTitle"><h2 id="modalName">${t}</h2>${s?"":Rr("close","close","Закрыть","exit")}</header>${i}`,l.scrollTop=c,e!=="join"&&!a&&l.focus({preventScroll:!0})}player(){return this.g.mode==="home"?Yp():this.g.players[this.pid]}pickPlayer(){return this.g.both?`<div class="choice sides">${[0,1].map(e=>`<button type="button" ${Zp("switchP",e)} aria-pressed="${this.pid===e}">${ji[e]}</button>`).join("")}</div>`:""}join(){if(this.page!=="join")return;let e=Mu(ge("code").value);if(!Ps(e)){gt("codeErr","В коде 8 символов. Проверь латинские буквы и цифры от 2 до 9."),ge("code").focus();return}this.g.start("join",e)}open(e,t){let i=this.g,r=e===this.page,s=this.player(),a=this.pickPlayer(),o=i.saveFailed?"Сохранение недоступно. Разреши хранение данных в браузере.":Eg;switch(e){case"join":{let l=Ps(t)?t:"";this.show("join",l?"Друг зовёт в зал":"Войти по коду",`
        <p>${l?"Код уже подставлен. Присоединяйся к тренировке!":"Попроси друга создать зал и введи сюда код из восьми символов."}</p>
        <form id="codeForm" novalidate>
          <label for="code">Код зала</label>
          <input id="code" name="room" aria-describedby="codeErr" lang="en" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="24" enterkeyhint="go" placeholder="ABCD 2345" value="${$n(l).trim()}">
          <div id="codeErr" class="err" role="alert"></div>
          <button type="submit" class="btn gold">${Ue("enter")} Войти в зал</button>
        </form>
        <p class="tiny">Заходи по приглашению знакомого. ${o}</p>`,"joinSheet");let c=ge("code");c.addEventListener("input",()=>{let h=c.selectionStart,d=c.value.length,u=c.value.toUpperCase().replace(/[-\s]/g,"").slice(0,8);c.value=u.length>4?$n(u):u,h!=null&&h<d&&c.setSelectionRange(h,h),gt("codeErr","")}),c.addEventListener("paste",h=>{let d=h.clipboardData?.getData("text")?.trim()||"",u=Mu(d.split("#").pop());Ps(u)&&(h.preventDefault(),c.value=$n(u),gt("codeErr",""))}),l||c.focus({preventScroll:!0});break}case"room":{if(!i.online)return;let l=["error","full"].includes(i.status),c=i.link,h='<div class="statePill" id="statePill"><i></i><span id="roomState"></span></div>',d=i.mode==="host"||i.seen;this.show("room",l?i.status==="full"?"Зал уже занят":"Нет связи":i.seen?"Ваш зал":d?"Позови друга":"Ищем зал",`
          ${h}
          ${l?`<p>${i.status==="full"?"В зале уже два игрока. Спроси у друга новый код.":"Не удалось соединиться. Проверь интернет, затем попробуй ещё раз."}</p>`:""}
          <button id="codeDisplay" data-do="copyCode" aria-label="Скопировать код ${$n(i.code)}">${$n(i.code)} ${Ue("copy",21)}</button>
          ${l||!d?"":`<div class="qr">${Ag(c)}</div>`}
          ${!l&&d?`<p class="explain">${i.seen?"Вы в одном зале. Тренируйтесь вместе и попробуйте дуэль.":"Пусть друг отсканирует QR-код или откроет ссылку на своём телефоне."}</p>`:""}
          ${!d&&!l?'<p class="explain">Оставь окно открытым. Проверь, что друг уже в зале и у вас одинаковый код.</p>':""}
          <div class="actions">
          ${l?tt("retry","Повторить попытку","gold","rotate"):d&&!i.seen?tt("share","Позвать друга","gold","share"):tt("close","В зал","gold","play")}
          ${!l&&d&&!i.seen?tt("copyLink","Скопировать ссылку","azure","copy"):""}
          </div>
          <div class="under">${l||!d?'<button class="textbtn" data-do="leave">В главное меню</button>':i.seen?"":'<button class="textbtn" data-do="close">Тренироваться, пока жду '+Ue("arrow",18)+"</button>"}</div>
          ${!i.seen&&d&&!l?'<p class="tiny">Зал открыт, пока ты в игре. Делись кодом только с другом.</p>':""}`,"roomSheet"),this.status();break}case"loading":this.show("loading","Готовим зал",'<div class="load"><i></i></div>',"loadingSheet",!0);break;case"settings":case"menu":{let l=i.mode!=="home";this.show(e,l?"Меню зала":"Настройки",`
          <div class="options">
          ${Eu("sound","Звуки игры","sound")}${Eu("music","Музыка","music")}${Eu("reduced","Меньше движения","spark")}
          </div>
          <div class="minor">Качество графики</div>
          <div class="choice">${["lite","low","auto","high"].map((c,h)=>`<button data-do="quality" data-q="${c}" aria-pressed="${Ge.quality===c}">${["2D","Ниже","Авто","Выше"][h]}</button>`).join("")}</div>
          <p class="tiny qualityTip">2D экономит заряд. Переключение между 2D и 3D действует при следующем входе в зал.</p>
          <div class="menuLinks">
          ${l&&i.online?`<button data-do="room">${Ue("users",20)} Код и связь ${Ue("right",16)}</button>`:""}
          ${l?`<button data-do="profile">${Ue("person",20)} Мой прогресс ${Ue("right",16)}</button>`:""}
          <button data-do="help">${Ue("info",20)} Как играть ${Ue("right",16)}</button>
          ${document.fullscreenEnabled&&document.documentElement.requestFullscreen?`<button data-do="fullScreen">${Ue("fullscreen",20)} ${document.fullscreenElement?"Выйти из полного экрана":"На весь экран"} ${Ue("right",16)}</button>`:""}
          <button data-do="about">${Ue("bars",20)} Об игре и связи ${Ue("right",16)}</button>
          </div>
          <div class="actions">${l?tt("leave","В главное меню","slate","home"):tt("close","Готово","gold","check")}</div>
          ${l?`<p class="tiny">${o}${i.online?" При выходе связь прервётся.":""}</p>`:""}
        `,"optionsSheet",!1,r);break}case"about":this.show("about","Об игре",`<div class="about">
          <p>«Качки» — игра для двоих без регистрации. За монеты в игре покупаются улучшения. Все монеты зарабатываются в зале.</p>
          <p>Сила, покупки, рекорды и задания хранятся на устройстве. После очистки данных браузера прогресс исчезнет.</p>
          <p>В онлайн-режиме игроки обмениваются позицией, параметрами персонажей и результатами дуэлей. Для поиска и резервной связи используются публичные сервисы TBMQ и EMQX, для прямого подключения — WebRTC и STUN Cloudflare.</p>
          <p>При прямом соединении участники могут видеть сетевые адреса друг друга. Передавай приглашение только другу. Если связь недоступна, попробуй другой интернет или одиночную игру.</p>
          ${i.mode!=="home"?`<p class="tiny">${i.world?.mode||""}${i.online?" · "+(i.net?.transport==="rtc"?"Прямое соединение":i.net?.transport==="relay"?"Резервная связь":"Соединяемся"):""}</p>`:""}
          </div>${tt("close","Понятно","azure")}`);break;case"help":this.show("help","Как играть",`
          <ul class="guide">
            ${Cr(":users","Вдвоём в интернете","Создай зал и отправь другу ссылку. Или пусть он нажмёт «Войти по коду». Оба могут играть со своих телефонов.")}
            ${Cr("dumbbell","Первый подход","Зажми жёлтую кнопку. Герой сам дойдёт до тренажёра и начнёт качаться. Меняй место джойстиком или касанием.")}
            ${Cr("flame","Собирай серию","Качайся без долгих пауз. Откроются груша, штанга и приседания. Когда оба тренируются, сила растёт быстрее.")}
            ${Cr("coin","Улучшай снаряжение","Забирай награды за задания и покупай улучшения за монеты.")}
            ${Cr("swords","Побеждай в дуэли","Один удар за раунд. Жми, когда метка в золотой зоне. Чем ближе к центру, тем больше очков.")}
            ${Cr("portal","Перерождайся","Набери 450 силы для первого перерождения. Каждое даёт ещё +50% к базовому росту силы. Снаряжение остаётся.")}
            ${Cr(":key","С клавиатуры","Движение — WASD или стрелки. Тренировка — пробел или Enter. В игре на одном ПК первые клавиши для синего, вторые для рыжего. Esc — меню.")}
          </ul>${tt("close","Понятно","gold","check")}`,"guideSheet");break;case"profile":{this.show("profile","Мой прогресс",`${a}
        <div class="rank">${Ve("crown",55)}<b>${wa(s)}</b></div>
        <div class="statGrid">${Ns("Сила",et(s.power),"bolt")}${Ns("Монеты",et(s.coins),"coin")}${Ns("Повторы",et(s.reps),"dumbbell")}${Ns("Победы",et(s.wins),"trophy")}${Ns("Лучшая серия",et(s.combo),"flame")}${Ns("Перерождения",et(s.rebirth),"portal")}</div>
        <p>Рекорд силы <b>${et(s.best)}</b> · Снаряжение <b>${Rs[s.tier].name}</b></p>
        <div class="actions">${tt("medals","Задания","gold","check")}</div><p class="tiny">${o}</p>`,"profileSheet");break}case"medals":{let l=Ca(s).map(h=>({...h,done:s.claimed.includes(h.id)})),c=l.filter(h=>h.current>=h.goal&&!h.done);r||l.sort((h,d)=>(h.done?2:h.current===h.goal?0:1)-(d.done?2:d.current===d.goal?0:1)),r?l.sort((h,d)=>this.order.indexOf(h.id)-this.order.indexOf(d.id)):this.order=l.map(h=>h.id),this.show("medals","Задания",`${a}
          <div class="subline">Получено ${l.filter(h=>h.done).length} из ${l.length}<b>${Ve("coin",23)} ${et(s.coins)}</b></div>
          ${c.length>1?tt("allRewards","Забрать все награды","gold","check"):""}
          <div class="quests">
          ${l.map(h=>`<div class="quest ${h.done?"done":h.current===h.goal?"ready":""}">
          ${Ve(h.icon,37)}<div><b>${h.title}</b><small>${h.desc}</small>${h.done?"":Jp(h.current,h.goal)}</div>
          ${h.done?Ue("check",22):h.current===h.goal?`<button class="take" data-do="reward" data-k="${h.id}" aria-label="Забрать ${h.reward} монет">+${h.reward} ${Ve("coin",21)}</button>`:`<span><b>+${h.reward} ${Ve("coin",17)}</b><small>${h.current} / ${h.goal}</small></span>`}
          </div>`).join("")}</div>`,"tasksSheet",!1,r);break}case"shop":{let l=En(s);this.show("shop","Снаряжение",`${a}
          <div class="subline">Навсегда, даже после портала<b>${Ve("coin",23)} ${et(s.coins)}</b></div>
          <div class="tiers">${Rs.map((c,h)=>`<div class="tier level${h} ${s.tier===h?"worn":h===s.tier+1?"next":""}">
            ${Ve(["dumbbell","bolt","boxing","flame","crown"][h],37)}
            <div><b>${c.name}</b><small>Сила за повтор ${yl(c.rate)}</small></div>
            ${h<s.tier?Ue("check"):h===s.tier?"<b>На тебе</b>":`<b>${c.price} ${Ve("coin",19)}</b>`}
          </div>`).join("")}</div>
          <div class="actions">${l?tt("buy",s.coins>=l.price?"Купить · "+l.price+" "+Ve("coin",25):"Не хватает "+(l.price-s.coins)+" "+Ve("coin",23),"gold","",s.coins>=l.price?"":"disabled"):tt("close","Максимальный уровень","lime","check")}</div>
          <button class="textbtn" data-do="medals">Награды за задания ${Ue("arrow",17)}</button>`,"shopSheet");break}case"portal":{let l=St(s),c=s.power>=l;this.show("portal","Перерождение",`${a}
          <div class="portalArt">${Ve("portal",92)}<span>Бонус за перерождения</span><b>${yl(vl(s))} ${Ue("arrow",23)} <em>${yl(vl(s)+.5)}</em></b></div>
          <div class="goal">${Ve("bolt",23)} ${et(s.power)} / ${et(l)} силы</div>
          ${Jp(s.power,l)}
          <p>Сила сбросится до нуля. Монеты, снаряжение, задания и победы останутся.</p>
          <div class="actions">${c?tt("ascend","Переродиться","purple"):tt("toBest","Набрать ещё "+et(l-s.power)+" силы","gold","train")}</div>
          ${c?'<button class="textbtn" data-do="close">Остаться в зале</button>':""}`,"portalSheet");break}case"stations":{this.show("stations","Куда пойдём?",`${a}
        <div class="routes">${at.map(l=>{let c=l.id===4?St(s):l.cost;return`<button class="route" ${Zp("go",l.id)} style="--z:${l.color}">${Ve(l.icon,36)}<div><b>${l.name}</b><small>${l.id===4?"Новый множитель силы":s.power>=c?"Доступно · База +"+l.base:"Откроется при силе "+c}</small></div>${s.power<c?Ue("lock"):Ue("right")}</button>`}).join("")}</div>`,"routeSheet");break}case"challenge":{let l=i.both?"Играете на одной клавиатуре. Синий жмёт пробел, рыжий — Enter.":i.online?"Ваш друг получит вызов.":"Соперник — компьютер. Попробуй его обойти!";this.show("challenge","Силовая дуэль",`
          <div class="duelIntro">${Ve("swords",74)}<b>8 раундов</b></div>
          <div class="demoBar"><i></i><b></b></div>
          <p>Нажми, когда метка в золотой зоне. Одна попытка в раунде. Сила добавляет до двух очков за точное попадание.</p>
          <p>${l}</p>
          <div class="prize">${Ve("trophy",28)} Награда за победу <b>+40 ${Ve("coin",23)}</b></div>
          <div class="actions">${tt("invite",i.online?"Вызвать друга":"Начать дуэль","hot","play")}</div>`,"challengeSheet");break}case"pending":this.show("pending","Вызов отправлен",`<div class="duelIntro">${Ve("swords",78)}</div><p>Ждём ответ друга…</p>${tt("cancelDuel","Отменить вызов","slate")}`,"waitSheet",!0);break}}status(){let e=this.g,t=Cg[e.status]||"Подключение…";gt("roomState",e.mode==="join"&&e.status==="waiting"?e.detail||"Ищем зал":t),gt("netText",e.status==="connected"?ji[1-e.me]:e.status==="waiting"?$n(e.code):t);for(let i of["statePill","friend"]){let r=ge(i);r&&(r.dataset.net=e.status)}}medalGive(e){let t=this.player(),i=0;for(let r of Ca(t))(!e||e===r.id)&&r.current===r.goal&&!t.claimed.includes(r.id)&&(t.claimed.push(r.id),i+=r.reward);i&&(Ea(t,i),this.g.save(t),yt("coin"),this.g.mode!=="home"&&this.g.burst("buy"),this.open("medals"),this.toast("Награда  +"+i+" монет",1600))}async share(e){let t=this.g;if(!t.online)return;let i=e==="copyCode"?t.code:t.link;if(e==="share"&&navigator.share)try{await navigator.share({title:"Качки — Битва за зал",text:"Заходи ко мне в зал! Код "+$n(t.code),url:i});return}catch(r){if(r.name==="AbortError")return}try{await navigator.clipboard.writeText(i),this.toast(e==="copyCode"?"Код скопирован":"Ссылка скопирована")}catch{let r=document.createElement("input");r.value=i,r.readOnly=!0,r.setAttribute("aria-label","Ссылка на зал"),r.className="copybox",ge("sheet").appendChild(r),r.focus(),r.select();let s=!1;try{s=document.execCommand("copy")}catch{}s?(r.remove(),this.toast("Скопировано")):this.toast("Скопируй выделенный текст")}}onlinePrompt(e){ge("asks").innerHTML=e?`<div class="invitation"><span>${Ve("swords",30)} Вызов на дуэль!</span><div>${tt("decline","Позже","slate")}${tt("accept","Принять","gold")}</div></div>`:""}act(e,t,i){let r=this.g,s=Number(t?.dataset.n||0);if(e==="close"){this.back();return}if(this.page!=="loading")switch((!this.page||this.page==="duelResult")&&(this.parentView=""),this.page||(this.pid=r.mode==="home"?0:r.me),t?.dataset.player!=null&&r.both&&(this.pid=Number(t.dataset.player)),e){case"create":r.start("host");break;case"retry":r.start(r.mode,r.code);break;case"solo":r.start("solo");break;case"local":r.start("local");break;case"leave":r.leave();break;case"mute":{if(Ge.sound||Ge.music)this.audioBefore=[Ge.sound,Ge.music],Er("sound",!1),Er("music",!1);else{let[o,l]=this.audioBefore||[!0,!0];Er("sound",o),Er("music",l),Ar(),yt("press")}this.applyOptions();break}case"pref":{let a=t.dataset.setting;Er(a,!Ge[a]),t.setAttribute("aria-checked",String(Ge[a])),a==="reduced"&&Ge.reduced&&r.fx.reset(),Ar(),this.applyOptions();break}case"quality":{Er("quality",t.dataset.q),r.autoLite=!1,document.querySelectorAll("[data-q]").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.q===Ge.quality)));break}case"fullScreen":Promise.resolve(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(()=>{this.page&&this.open(this.page)}).catch(()=>this.toast("Полный экран недоступен"));break;case"share":case"copyCode":case"copyLink":this.share(e);break;case"switchP":this.pid=s,this.open(this.page);break;case"reward":case"allRewards":this.medalGive(t.dataset.k);break;case"buy":{let a=this.player();Dp(a)&&(r.save(a),yt("coin"),r.burst("buy"),this.open("shop"),this.toast("Новый уровень — "+Rs[a.tier].name),r.requestSync());break}case"go":case"toBest":{let a=this.player();this.close();let o=e==="go"?s:pi(a);r.go(a,o,e==="toBest"||t.id==="coach"||t.classList.contains("zone"));break}case"ascend":{let a=this.player();this.close(),r.rebirth(a);break}case"challenge":{r.online&&!r.seen?this.open("room"):this.open(e);break}case"invite":this.close(),r.invite();break;case"accept":this.close(),r.answer(!0);break;case"decline":r.answer(!1);break;case"cancelDuel":this.close(),r.cancelInvite();break;case"quitDuel":r.stopDuel(!0);break;case"again":this.close(),r.dismissResult(),r.invite();break;case"returnDuel":this.close(),r.dismissResult();break;default:["settings","menu","profile","shop"].includes(this.page)&&(this.parentView=this.page),this.open(e)}}};Yn();var Os=n=>Ue(n,17),Cu=()=>matchMedia("(pointer:coarse)").matches;function Kp(n,e,t,i,r=""){return`<button type="button" class="orb ${i}" data-do="${n}" aria-label="${t}" id="orb-${n}">${Ve(e,37)}<span>${t}</span>${r}</button>`}function Qp(n){return`<button class="plate powerPlate team${n}" data-do="profile" data-player="${n}">
    ${Ve("bolt",33)}<div><b id="power${n}">0</b><small id="rank${n}">Новичок</small>
    </div><span class="meter"><i id="progress${n}"></i></span>
  </button>
  <button class="plate coinsPlate" data-do="shop" data-player="${n}" aria-label="Монеты и снаряжение">
    ${Ve("coin",27)}<b id="coins${n}">0</b><span>${Ue("plus",15)}</span>
  </button>`}function ef(n,e){return`<button class="trainpad team${n}" id="lift${n}" data-lift="${n}" aria-label="Начать тренировку. Держи для серии">
    <i class="padPulse"></i><div class="inside">
      <span class="liftIcon">${Ue("train",52)}</span>
      <b id="verb${n}">Качать</b>
      <small id="key${n}">${Cu()?"Зажми":n&&e?"Enter":"Пробел"}</small>
    </div>
  </button>`}function Au(n,e,t,i=!1){n.hidden!==i&&(n.hidden=i),!i&&(e=Math.round(e),t=Math.round(t),(n.px!==e||n.py!==t)&&(n.style.setProperty("transform",`translate3d(${e}px,${t}px,0) translate(-50%,-50%)`),n.px=e,n.py=t))}var wl=class{constructor(e){this.g=e,this.lastProgress=-1,this.lastStats="",this.lastCoach="",this.tips=[],this.root=ge("gui");let{me:t,both:i}=e;this.root.className=i?"twin":"single",this.root.innerHTML=`
    <div class="metrics">
      <div class="teamStats">${Qp(t)}</div>
      ${i?`<div class="teamStats second">${Qp(1)}</div>`:""}
      ${Rr("menu","menu","Меню зала","pause")}
    </div>
    ${i?"":`<button class="plate friend" data-do="${e.online?"room":"challenge"}" id="friend">
      ${e.online?'<i class="netdot"></i>':Ue("gamepad",21)}<span id="netText">${e.online?"Подключение…":"Бот"}</span><b id="peerPower"></b>${e.online?Ue("share",15):""}
    </button>`}
    <div class="rail">
       ${Kp("medals","trophy","Задания","questOrb",'<i class="bubble" id="badges" hidden></i>')}
       ${Kp("portal","portal","Портал","portalOrb",'<i class="bubble" id="portalReady" hidden>!</i>')}
    </div>
    ${i?"":`<div class="stick" id="stick" role="group" aria-label="Джойстик перемещения">
      <div class="stickBase">${[0,90,180,270].map(r=>`<i style="transform:rotate(${r}deg)">${Ue("expand",21)}</i>`).join("")}<b id="knob"></b></div></div>`}
    ${ef(t,i)}${i?ef(1,!0):""}
    <div class="midFoot">
      <button class="duelPad" id="duelPad" data-do="challenge">${Ve("swords",35)} <b>Дуэль</b></button>
      <button class="mapBtn" data-do="stations">${Os("pin")} Тренажёры</button>
    </div>
    <div class="coachWrap"><button id="coach" data-do="go" data-n="0"></button></div>
    <div id="streak" hidden>${Ve("flame",32)}<b id="combo">×1</b><i><span id="timebar"></span></i></div>
    <div id="together" hidden>${Ue("users",17)} Бонус вдвоём</div>
    ${i?'<div id="twoKeys"><b>WASD · Пробел</b><b>Стрелки · Enter</b></div>':""}`,ge("tags").innerHTML=at.map(r=>`<button data-do="go" data-n="${r.id}" aria-label="${r.name}" class="zone" style="--zc:${r.color}" id="zone${r.id}" hidden><span>${r.short}</span><i></i></button>`).join("")+[0,1].map(r=>`<div class="nameTag team${r}" id="label${r}" hidden></div>`).join("")+'<button class="rivalDir" id="direction" data-do="challenge" hidden></button>',this.zoneEls=at.map(r=>ge("zone"+r.id)),this.pTags=[ge("label0"),ge("label1")],this.pointer=ge("direction"),this.pad=ge("stick"),this.knob=ge("knob"),this.events(),this.refresh(!0),e.ui.status()}events(){let e=this.g,t=(i,r)=>{r.preventDefault();try{i.setPointerCapture(r.pointerId)}catch{}};if(this.pad){let i=null,r=a=>{if(i!==a.pointerId)return;let o=this.pad.getBoundingClientRect(),l=o.width*.312,c=(a.clientX-o.left-o.width/2)/l,h=(a.clientY-o.top-o.height/2)/l,d=Math.max(1,Math.hypot(c,h));this.knob.style.transform=`translate3d(${c/d*l}px,${h/d*l}px,0)`,e.stickX=c/d,e.stickY=h/d};this.pad.onpointerdown=a=>{i!==null||e.ui.page||e.fight||(t(this.pad,a),i=a.pointerId,this.pad.classList.add("gripped"),r(a))},this.pad.onpointermove=r;let s=this.release=()=>{e.stickX=e.stickY=0,i=null,this.knob.style.transform="",this.pad.classList.remove("gripped")};this.pad.onpointerup=this.pad.onpointercancel=this.pad.onlostpointercapture=a=>{a.pointerId===i&&s()}}for(let i of e.both?[0,1]:[e.me]){let r=ge("lift"+i);r.onpointerdown=s=>{s.button!==0||e.ui.page||e.fight||(t(r,s),e.hold[i]=s.pointerId,e.press(i))},r.onpointercancel=r.onlostpointercapture=r.onpointerup=s=>{e.hold[i]===s.pointerId&&(e.hold[i]=null)},r.onclick=s=>{s.detail===0&&e.press(i)}}}refresh(e=!1){let t=this.g,i=t.players[t.me],r=t.players[1-t.me],s=t.me;for(let d of t.both?[i,r]:[i]){gt("power"+d.id,et(d.power)),gt("coins"+d.id,et(d.coins)),gt("rank"+d.id,t.both?ji[d.id]:wa(d));let u=Math.min(100,d.power/St(d)*100).toFixed(1)+"%",p=ge("progress"+d.id);p.style.width!==u&&(p.style.width=u);let f=at[Xi(d)],v=f&&(f.id===4||d.power>=f.cost),g=v?f.verb:"Качать";gt("verb"+d.id,g==="Возродиться"?"Портал":g);let m=ge("lift"+d.id);m.classList.toggle("held",t.pressed(d.id)||d.auto>0&&d.target!==null),m.classList.toggle("gate",f?.id===4);let y=v&&f.id!==4?f:at[pi(d)],_="+"+et(bu(d,y,d.streak,t.together))+" силы";gt("key"+d.id,f?.id===4?"Открыть":t.pressed(d.id)||d.streak>0?_:Cu()?"Зажми":d.id&&t.both?"Enter":"Пробел")}t.both||(gt("peerPower",t.seen?" · "+et(r.power):""),t.online||gt("netText","Бот"),t.online&&ge("friend").title!=="Пригласить друга и посмотреть код зала"&&(ge("friend").title="Пригласить друга и посмотреть код зала"));let a=[i.power,i.coins,i.reps,i.tier,i.wins,i.duels,i.rebirth,i.claimed.length,t.both?r.reps+"-"+r.claimed.length:0].join(":");if(e||a!==this.lastStats){this.lastStats=a;let d=p=>Ca(p).filter(f=>f.current>=f.goal&&!p.claimed.includes(f.id)).length,u=d(i)+(t.both?d(r):0);gt("badges",u),ge("badges").hidden=!u,ge("portalReady").hidden=i.power<St(i)&&(!t.both||r.power<St(r)),ge("orb-portal").classList.toggle("ready",!ge("portalReady").hidden);for(let p of at){let f=this.zoneEls[p.id],v=p.id===4?St(i):p.cost,g=i.power<v,m=p.id+"-"+g+"-"+v;f.dataset.lock!==m&&(f.dataset.lock=m,f.querySelector("span").innerHTML=(g?Ue("lock",13):"")+p.short+(g?" · "+et(v):""),f.classList.toggle("closed",g))}document.querySelectorAll(".teamStats .coinsPlate").forEach(p=>{let f=t.players[Number(p.dataset.player)];p.classList.toggle("canbuy",f.coins>=(En(f)?.price??1/0))})}let o=Xi(i),l=pi(i),c=i.target,h=[i.rebirth,i.power,i.tier,i.reps>0,o,c?.id,t.both,!!t.working,i.coins>=(En(i)?.price??1/0),t.seen].join("-");if(e||h!==this.lastCoach){this.lastCoach=h;let d=ge("coach"),u="",p="",f="",v="go",g=0;if(t.both)u="Выбрать тренажёр",v="stations",p=Os("pin");else if(i.power>=St(i))u="Перерождение готово",p=Ve("portal",27),v="portal";else if(c?.id!=null)u="К тренажёру · "+at[c.id].short,g=c.id,p=Ue("pin",17);else if(o===4)u="До портала ещё "+et(St(i)-i.power),p=Ve("portal",25),v="portal";else if(o>l)u=at[o].short+" с "+at[o].cost+" силы",g=l,p=Os("lock");else if(i.reps===0&&i.power===0)u=Cu()?"Зажми кнопку тренировки":"Зажми пробел для тренировки",p=Ue("train",23),f=Os("arrow");else if(o!==l)u=(o<0?"К тренажёру · ":"Сильнее · ")+at[l].short,p=Ve(at[l].icon,24),g=l,f=Os("right");else if(i.coins>=(En(i)?.price??1/0))u="Улучшить снаряжение",p=Ve("coin",23),v="shop",f=Os("right");else{let y=at[l+1],_=y.id===4?St(i):y.cost;u=y.short+" · "+et(i.power)+" / "+et(_),v=y.id===4?"portal":"stations",p=Ve(y.icon,24)}d.dataset.do=v,d.dataset.n=g;let m=p+`<b>${u}</b>`+f;d.desc!==m&&(d.innerHTML=m,d.desc=m),d.classList.toggle("activeNow",v==="shop"||v==="portal"&&i.power>=St(i))}ge("streak").hidden=i.streak<2,i.streak>=2&&(gt("combo","×"+i.streak),ge("timebar").style.transform="scaleX("+$e(1-(t.time-i.lastRep)/1.6,0,1)+")"),ge("together").hidden=!t.together}labels(){let e=this.g,t=innerWidth,i=innerHeight,r=e.world.project;if(!r||e.fight)return;let s=e.players[e.me],a=t<760,o=t/i>1.15,l=Xi(s),c=e.players[1-e.me],h=r(c.x,1.35,c.z),d=i-(o?110:180),u=!1;for(let f of e.players){let v=this.pTags[f.id],g=r(f.x,2.38+(f.growth||0)*.55,f.z),m=!g.show||g.x<20||g.x>t-20,y=m||!e.seen&&f.id!==e.me||e.working&&f.id===e.me&&!e.both||f.action==="rebirth"||g.y<86;f.id!==e.me&&m&&e.seen&&(u=!0);let _=e.both?ji[f.id]:f.id===e.me?"Ты":e.online?"Друг":"Бот";v.textContent!==_&&(v.textContent=_),Au(v,$e(g.x,33,t-33),g.y,y)}if(u&&!e.both){let f=h.x<t*.5,v=(f?"<":">")+(e.online?"friend":"bot");v!==this.pointer.key&&(this.pointer.innerHTML=(f?"<b>‹</b> ":"")+(e.online?"Друг":"Бот")+(f?"":" <b>›</b>"),this.pointer.style.setProperty("--ac",qn[1-e.me]),this.pointer.key=v),Au(this.pointer,f?36:t-36,$e(h.y,Math.min(172,i*.45),Math.max(d-68,156)),!1)}else this.pointer.hidden=!0;let p=[];for(let f of at){let v=this.zoneEls[f.id],g=r(f.x,.24,f.z-.85),m=!g.show||g.y<88||g.y>d||g.x<55||g.x>t-55||l===f.id||e.both&&Xi(c)===f.id||e.working&&a&&f.id!==pi(s)||a&&f.id===4&&s.power<St(s);if(!m){for(let y of e.players){if(!e.seen&&y.id!==e.me)continue;let _=r(y.x,1.14,y.z),x=r(y.x,.02,y.z);if(Math.abs(_.x-g.x)<Math.max(83,Math.abs(x.y-_.y)*.86+47)&&Math.abs(g.y-_.y)<Math.abs(x.y-_.y)*1.48+22){m=!0;break}}p.some(y=>Math.abs(y.y-g.y)<40&&Math.abs(y.x-g.x)<135)&&(m=!0)}m||p.push(g),Au(v,g.x,g.y,m)}}float(e,t,i=!1){let r=this.g.world.project(e.x,2.31+(e.growth||0)*.48,e.z);if(!r.show||r.x<0||r.x>innerWidth)return;let s=document.createElement("span");s.className="rewardFloat"+(i?" plusCoin":"");let a=$e(r.x+(i?52:-28),45,innerWidth-45),o=$e(r.y+(i?10:0),98,innerHeight-100);s.style.left=Math.round(a)+"px",s.style.top=Math.round(o)+"px",s.innerHTML="+"+et(t)+Ve(i?"coin":"bolt",i?23:31),ge("float").append(s),setTimeout(()=>s.remove(),Ge.reduced?470:940)}remove(){this.release?.(),this.root.innerHTML="",ge("float").innerHTML="",ge("tags").innerHTML="",ge("versus").innerHTML="",ge("versus").hidden=!0}};Yn();function nf(n){n.invite=()=>{if(n.fight)return;if(n.online&&!n.seen){n.ui.open("room");return}if(n.pending?.role==="got"){n.answer(!0);return}if(n.pending)return;let e=Math.random().toString(36).slice(2,10)+"-"+n.me;if(!n.online){n.fight=new Ia(n,e);return}n.pending={id:e,role:"sent",expires:Date.now()+24e3},n.net.send({t:"ask",id:e}),n.ui.open("pending")},n.cancelInvite=(e=!0)=>{n.pending&&(e&&n.net?.send({t:"cancel",id:n.pending.id}),n.ui.onlinePrompt(!1),n.pending=null,n.ui.page==="pending"&&n.ui.close())},n.answer=e=>{if(n.pending?.role==="got"){if(!e){n.cancelInvite();return}n.pending.role="accept",n.pending.expires=Date.now()+14e3,n.net.send({t:"yes",id:n.pending.id}),n.ui.onlinePrompt(!1),n.ui.open("pending")}},n.onDuel=e=>{if(!(!n.online||!n.seen||typeof e.id!="string"||!/^[a-z0-9-]{3,19}$/.test(e.id)))if(e.t==="ask"){if(n.fight?.finished&&(n.dismissResult(),n.ui.page==="duelResult"&&n.ui.close()),n.fight||n.pending&&n.pending.role!=="sent"){n.net.send({t:"cancel",id:e.id});return}let t=n.pending?.role==="sent";if(t&&n.me===0)return;t&&n.cancelInvite(!1),n.pending={role:"got",id:e.id,expires:Date.now()+22e3},t?n.answer(!0):(n.ui.onlinePrompt(!0),yt("coin"))}else if(e.t==="cancel"){if(n.fight?.id===e.id&&!n.fight.finished){n.stopDuel(!1);return}n.pending?.id===e.id&&(n.cancelInvite(!1),n.ui.toast("Вызов снят"))}else e.t==="yes"&&n.pending?.id===e.id&&n.pending.role==="sent"?(n.net.send({t:"start",id:e.id}),n.cancelInvite(!1),n.fight=new Ia(n,e.id)):e.t==="start"&&n.pending?.id===e.id&&n.pending.role==="accept"?(n.cancelInvite(!1),n.fight=new Ia(n,e.id)):e.t==="score"&&n.fight?.id===e.id&&n.fight.peerScore(e)},n.stopDuel=(e=!0)=>{n.fight&&(e&&n.online&&!n.fight.finished&&n.net.send({t:"cancel",id:n.fight.id}),n.dismissResult(),n.ui.page==="duelResult"&&n.ui.close(),n.ui.toast("Дуэль остановлена"))},n.dismissResult=()=>{n.fight?.clean(),n.fight=null}}function rf(n,e){return n.both?ji[e]:e===n.me?"Ты":n.online?"Друг":"Бот"}function tf(n,e){return`<div class="scorecard team${e}"><span>${rf(n,e)}</span><b id="score${e}">0</b><i id="points${e}"></i></div>`}var Ru=(n,e)=>`<button class="hitBtn team${e} ${n.both?"":"gold"}" data-hit="${e}" id="hit${e}">${Ue("train",30)}<b>${n.both?e===0?"Пробел":"Enter":"ЖМИ!"}</b></button>`,Ia=class{constructor(e,t){this.g=e,this.id=t,this.current=-1,this.scores=[0,0],this.taken=[-1,-1],this.lastUpdate=[-1,-1],this.remoteDone=!1,this.localDone=!1,this.real=0,this.finished=!1,this.before=e.players.map(r=>({x:r.x,z:r.z,yaw:r.yaw,rx:r.rx})),e.ui.close(),e.clearInput(),e.fx.reset(),e.ui.hideToast(),e.players.forEach(r=>{r.target=null,r.auto=0,r.speed=0,r.streak=0,r.x=r.id?1.31:-1.31,r.z=2.4,r.yaw=r.id?-.16:.16,r.action="idle",r.duration=0,r.phase=0,r.vx=r.vz=0}),ge("gui").hidden=!0,ge("tags").hidden=!0,ge("float").innerHTML="";let i=ge("versus");i.hidden=!1,i.innerHTML=`<div class="battleStatus">${tf(e,0)}<div class="rounds"><b id="roundNow"></b><small>из ${hn}</small></div>${tf(e,1)}</div>
      ${Rr("quitDuel","close","Покинуть дуэль","leaveBattle")}
      <div id="countdown"></div>
      <div class="testZone" id="testZone">
        <b id="testHint">Жми в золотой зоне</b>
        <div class="aimBar" id="aimBar"><i id="amber"><b></b></i><div id="cursor"></div></div>
        <div class="duelControls">${e.both?Ru(e,0)+Ru(e,1):Ru(e,e.me)}</div>
      </div>`;for(let r of i.querySelectorAll("[data-hit]"))r.addEventListener("pointerdown",s=>{s.preventDefault(),this.hit(Number(r.dataset.hit))}),r.onclick=s=>{s.detail===0&&this.hit(Number(r.dataset.hit))};ge("roundNow").textContent="1",this.playhead=-2.7,this.displayed=null,this.autoHit=0,this.botAim=0,this.timerLabel="",this.fresh=!0,yt("press")}clock(){return this.playhead}resend(){if(!this.g.online)return;let e=this.g.me;(this.localDone||this.taken[e]>=0)&&this.g.net.send({t:"score",i:this.localDone?hn:this.taken[e],n:this.scores[e],id:this.id})}feedback(e,t){let i=ge("points"+e);if(!i)return;if(i.textContent=t?"+"+t:"Мимо",i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"),(e===this.g.me||this.g.both)&&(yt(t>=10?"coin":t>0?"up":"press",t>=10?1.23:.86,t===0?.6:.9),!Ge.reduced)){let s=this.g.players[e],a=this.g.world.project(s.x,1.52,s.z);this.g.fx.burst(t>=10?"combo":"rep",a.x,a.y,qn[e])}let r=this.g.players[e];r.elapsed=0,r.duration=.65,r.action="duel",r.phase=0}hit(e,t=!1){if(this.finished||this.localDone||!this.g.both&&e!==this.g.me&&!t)return;let i=this.clock();if(i<0||i>=hn*Tr)return;let r=this.displayed;if(!r)return;let s=r.turn;if(this.taken[e]>=s||s!==this.current)return;let a=kp(t?this.botAim:r.delta,this.g.players[e]);this.taken[e]=s,this.scores[e]+=a,this.g.online&&this.resend(),this.feedback(e,a);let o=ge("hit"+e);o&&o.classList.add("done"),this.g.both||(gt("testHint",a>=10?"Идеально!":a>=6?"Хорошо!":"Целься в центр"),ge("testHint").classList.toggle("great",a>=10)),gt("score"+e,this.scores[e])}peerScore(e){let t=1-this.g.me,i=e.n;if(this.finished||!Number.isInteger(i)||i<0||i>hn*12||!Number.isInteger(e.i)||e.i<0||e.i>hn||e.i<=this.taken[t])return;let r=i-this.scores[t];r<0||i>Math.min(hn,e.i+1)*12||(this.taken[t]=e.i,this.scores[t]=i,gt("score"+t,i),e.i===hn?this.remoteDone=!0:this.feedback(t,r))}tick(e){if(this.finished)return;this.playhead+=Math.min(.11,e);let t=this.clock();for(let r of this.g.players)r.action==="duel"&&(r.elapsed+=e,r.phase=$e(r.elapsed/r.duration,0,1),r.phase>=1&&(r.phase=0,r.action="idle"));if(t<0){let r=Math.ceil(-t/.9);r!==this.timerLabel&&(gt("countdown",r),yt("press",r===1?1.44:1.04),this.timerLabel=r);return}if(this.fresh&&(ge("countdown").hidden=!0,yt("coin",1.14),this.fresh=!1),t>=hn*Tr){this.localDone||(this.localDone=!0,this.waitAt=Date.now(),this.resend(),ge("testZone").hidden=!0,this.g.online&&!this.remoteDone&&(ge("countdown").hidden=!1,gt("countdown","Ждём друга…"),ge("countdown").classList.add("waiting"))),!this.g.online||this.remoteDone?this.finish():Date.now()-this.waitAt>48e3&&this.g.stopDuel(!0);return}let i=this.displayed=Fp(t);if(this.current!==i.turn){this.current=i.turn,this.autoHit=(.4+Math.random()*.42)*Tr,this.botAim=.032+Math.random()*.27,gt("roundNow",i.turn+1),gt("testHint","Жми в золотой зоне"),ge("testHint").classList.remove("great"),ge("amber").style.left=((i.aim-.087)*100).toFixed(2)+"%";for(let r of ge("versus").querySelectorAll("[data-hit]"))r.classList.remove("done")}ge("cursor").style.left=(i.cursor*100).toFixed(1)+"%",this.g.mode==="solo"&&t-i.turn*Tr>this.autoHit&&this.hit(1,!0)}finish(){if(this.finished)return;this.finished=!0;let e=this.g,t=this.scores,i=t[0]===t[1]?-1:+(t[1]>t[0]),r=i<0,s=i===e.me||e.both&&!r,a=l=>r?20:i===l?40:10;for(let l of e.players)l.action=r?"idle":i===l.id?"win":"lose",l.phase=0,l.elapsed=0,(e.both||l.id===e.me)&&(l.duels++,l.id===i&&l.wins++,Ea(l,a(l.id)),e.save(l));s?(e.burst("win"),yt("rise",1.1)):yt("coin",.8),ge("testZone").hidden=!0,ge("countdown").hidden=!0,this.showAt=performance.now()+890;let o=r?"Ничья!":e.both?ji[i]+" победил!":s?"Победа!":"Реванш?";this.result=()=>{e.fight===this&&e.ui.show("duelResult",o,`<div class="resultIcon">${Ve(s?"trophy":r?"swords":"boxing",90)}</div>
        <div class="results">${[0,1].map(l=>`<div class="team${l}"><small>${rf(e,l)}</small><b>${t[l]}</b><span>+${a(l)} ${Ve("coin",19)}</span></div>`).join("")}</div>
        <p>${r?"Одинаковый счёт! Обоим достаётся по 20 монет.":s?"Точный удар решает. Награда уже на счету.":"Лови метку на обратном ходе. За участие даём 10 монет."}</p>
        <div class="actions">${tt("again","Реванш","gold","rotate")}${tt("returnDuel","Вернуться в зал","azure","train")}</div>`,"resultSheet")}}pose(e){if(this.finished){for(let t of this.g.players)t.elapsed+=e,t.phase=Math.min(t.elapsed,1);this.result&&performance.now()>this.showAt&&(this.result(),this.result=null)}}clean(){let e=this.g;for(let t of e.players)Object.assign(t,this.before[t.id],{duration:0,action:"idle",elapsed:0,speed:0,phase:0});ge("gui").hidden=!1,ge("tags").hidden=!1,ge("versus").innerHTML="",ge("versus").hidden=!0,e.clearInput(),e.requestSync()}};var{PI:Ua,sin:Vt,cos:fi,abs:Al,min:un,max:Ti,sqrt:cf,floor:Tl}=Math,ks=2*Ua,Ei=n=>Ti(0,un(1,n)),Pr=n=>n*(2-n),Ai="#ffca32",Bs="#fff6aa",dn="#fffdf1",Da="#cb89ff",Pu="#ff591e",Rg="#9347ff",sf=[Ai,"#35f2ff","#ff4368","#abe947","#ff822d",Da,"#448bff","#f659f9"],af={rep:[.27,6,48],combo:[.56,3,112],buy:[.78,3,136],rebirth:[1.65,1,0],win:[2.65,1,0]},Iu=(()=>{let n=71273,e=()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296;return Array.from({length:96},()=>({lag:e(),span:e(),lift:e(),phase:e()*ks,spin:e(),size:e()}))})(),Qn=(n,e)=>Iu[(n.seed+e)%Iu.length];function Na(n,e,t,i,r){n.globalAlpha=r,n.strokeStyle=i,n.lineWidth=t,n.beginPath(),n.arc(0,0,e,0,ks),n.stroke()}var of=new WeakMap;function Fs(n,e,t,i,r=0,s=0){if(i<=0||!n.createRadialGradient)return;let a=of.get(n);if(a||of.set(n,a=Object.create(null)),!a[t]){let o=n.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,dn),o.addColorStop(.28,t),o.addColorStop(1,t+"00"),a[t]=o}n.save(),n.translate(r,s),n.scale(e,e),n.globalAlpha=i,n.fillStyle=a[t],n.fillRect(-1,-1,2,2),n.restore()}function mi(n,e,t,i,r,s,a=4){let o=a===4?.22:.49;n.fillStyle=s,n.beginPath();for(let l=0;l<a*2;l++){let c=r+l*Ua/a,h=l&1?i*o:i;l?n.lineTo(e+fi(c)*h,t+Vt(c)*h):n.moveTo(e+fi(c)*h,t+Vt(c)*h)}n.closePath(),n.fill()}function El(n,e,t,i,r,s,a){let o=s/Ti(.01,cf(i*i+r*r)),l=e+i*.72,c=t+r*.72;n.fillStyle=a,n.beginPath(),n.moveTo(e,t),n.lineTo(l+r*o,c-i*o),n.lineTo(e+i,t+r),n.lineTo(l-r*o,c+i*o),n.closePath(),n.fill()}function Pg(n,e,t){let i=e.age/e.life,r=1-i,s=(t?56:28)*Pr(i),a=Qn(e,0).phase;if(t){Fs(n,65,Pu,r*.68);for(let l=-2;l<=2;l++){let c=Qn(e,l+3),h=(72-10*Al(l)+c.lift*15)*(.36+.64*Pr(i)),d=l*(5+9*i),u=Vt(c.phase+i*9)*12+l*6,p=4-2*l*l-16*i*i;for(let f=0;f<2;f++){let v=(f?6:12)*(1-.65*i),g=-h*(f?.63:1);n.globalAlpha=r*(f?.94:.78),n.fillStyle=f?Bs:l&1?"#ff9429":Pu,n.beginPath(),n.moveTo(d-v,p),n.bezierCurveTo(d-v*1.8,g*.44,d+u,g*.42,d+u,g),n.bezierCurveTo(d+u+v,g*.65,d+v*1.8,g*.38,d+v,p),n.bezierCurveTo(d+v*.6,p+v,d-v*.6,p+v,d-v,p),n.closePath(),n.fill()}}Na(n,s+9,3.2,Ai,.52*r)}Na(n,s+4,t?2:1.35,e.color,.88*r),n.globalAlpha=r*r,mi(n,0,0,(t?22:10)*r,a+i,dn);let o=t?12:5;for(let l=0;l<o;l++){let c=Qn(e,l),h=a+ks*(l+c.lag*.37)/o,d=5+Pr(i)*(t?48+c.span*32:20+c.span*14),u=(t?19:10)*(.4+c.size*.6)*(1-i*i);n.globalAlpha=1-i*i,El(n,fi(h)*d,Vt(h)*d-(t?15*i:0),fi(h)*u,Vt(h)*u,(t?2.6:1.45)*r,l%3===0?dn:t?l&1?Ai:Pu:e.color)}}function Lu(n,e,t,i){n.fillStyle=i,n.beginPath(),n.arc(0,e,t,0,ks),n.fill()}function Lg(n,e){let t=Ei(1-e.age/.32);t&&(Na(n,10+48*(1-t*t),2,e.color,t),Fs(n,57,Ai,t*.68));for(let i=0;i<7;i++){let r=Qn(e,i),s=(e.age-.07*r.lag)/.71;if(s<=0||s>=1)continue;let a=ks*(i/7)+Qn(e,0).phase,o=fi(a)*(54+r.span*36)*Pr(s),l=Vt(a)*43*Pr(s)-(49+r.lift*25)*4*s*(1-s)+34*s*s,c=(7+r.size*4.5)*Ei(s*7),h=Al(fi(r.phase+s*(6+r.spin*5)));n.globalAlpha=Ei((1-s)*3.6),n.save(),n.translate(o,l),n.rotate((r.spin-.5)*1.4+s*.9),n.scale(c*(.22+.78*h),c),Lu(n,.13,1,"#cd6712"),Lu(n,0,1,Bs),Lu(n,0,.82,Ai),mi(n,0,0,.62,0,"#f18818"),mi(n,-.07,-.08,.49,0,dn),n.restore(),h>.84&&mi(n,o+c*.58,l-c*.69,c*.47,0,dn)}}function lf(n,e,t,i,r){let s=un(1,e),a=Ti(0,e-.41);if(s<=a)return;let o=24,l,c;n.fillStyle=r;let h=Ei((1.41-e)*3);n.beginPath();for(let d=0;d<=o*2;d++){let u=1-Al(d/o-1),p=a+(s-a)*u,f=4.4*Ua*p+i,v=19+64*Vt(Ua*p),g=fi(f)*v,m=Vt(f)*v*.23-t*p,y=(d<=o?1:-1)*(3.4+Vt(f)*1.9)*u;d===o&&(l=g,c=m),d?n.lineTo(g,m+y):n.moveTo(g,m)}if(n.closePath(),n.globalAlpha=.22*h,n.strokeStyle=r,n.lineWidth=2.4,n.stroke(),n.globalAlpha=.94*h,n.fill(),e<1.12){let d=Ei((1.12-e)*8);Fs(n,33,r,.57*d,l,c),n.globalAlpha=d,mi(n,l,c,16,e*5,r),mi(n,l,c,9.5,e*5,dn)}}function Ig(n,e,t){let i=e.age,r=Ei(1-i/.58);if(r){let a=9+119*(1-r*r);Fs(n,a*1.4,Rg,r*.78),Na(n,a*1.2,1.6,Da,r*.75),Na(n,a,5*r,Bs,r*.78);for(let o=0;o<16;o++){let l=Qn(e,o),c=o*ks/16+.19*(1-r),h=(.53+.96*l.span)*(o%4?1:1.45)*a,d=(1-r)*h*.64;n.globalAlpha=r*(o&1?.68:.94),El(n,fi(c)*d,Vt(c)*d,fi(c)*(h-d),Vt(c)*(h-d),r*(o&1?3:7),o&1?Da:Bs)}Fs(n,78,Ai,r),n.globalAlpha=r,mi(n,0,0,52*r,0,dn)}for(let a=0;a<42;a++){let o=Qn(e,a),l=(i-.29*o.lag)/(.87+.48*o.spin);if(l<=0||l>=1)continue;let c=(o.span-.5)*372,h=t*(.51+o.lift*.79),d=(2.8*l-1.9)*h,u=c*l,p=h*l*(1.4*l-1.9),f=a%4===0?Da:a%9===0?e.color:a%3===0?Bs:Ai,v=1.1+o.size*1.85;if(n.globalAlpha=Ei((1-l)*4)*Ei(l*15),a%4===1)mi(n,u,p,v*(3+Vt(o.phase+l*10)),o.phase+l*3,f),mi(n,u,p,v*1.65,o.phase+l*3,dn);else{let g=.038+.024*o.size;El(n,u-c*g,p-d*g,c*g,d*g,v,f)}}let s=(i-.055)/1.13;lf(n,s,t,0,Ai),lf(n,s,t,Ua,Da)}function Dg(n,e){n.fillStyle=e,n.fillRect(-.88,-.75,1.62,1.65),n.beginPath(),n.moveTo(-.88,-.75),n.lineTo(-.35,-1.12),n.lineTo(1.27,-1.12),n.lineTo(.74,-.75),n.closePath(),n.fill(),n.fillStyle="#ffffff77",n.fill(),n.fillStyle=e,n.beginPath(),n.moveTo(.74,-.75),n.lineTo(1.27,-1.12),n.lineTo(1.27,.53),n.lineTo(.74,.9),n.closePath(),n.fill(),n.fillStyle="#23073866",n.fill()}function Ug(n,e,t,i,r,s,a){let o=Ei(1-e.age/.26);if(o)for(let l=0;l<2;l++){let c=l?-1:1;n.setTransform(r*a*c,0,0,s*a,r*t*(l?.98:.02),s*i*.94),Fs(n,58,Ai,.72*o),n.globalAlpha=o,mi(n,0,0,24*o,.4,dn);for(let h=0;h<5;h++){let d=h*.31+.18,u=(36+(1-o*o)*55)*(h&1?.68:1);El(n,0,0,u*fi(d),-u*Vt(d),3.6*o,h&1?Bs:Ai)}}for(let l=0;l<76;l++){let c=Qn(e,l),h=!(l&1),d=e.age-c.lag*.21;if(d<0)continue;let u=.57+c.spin*.32,p=d<u?d/u:1+(d-u)/(u*1.65);if(p>2.08)continue;let f=c.phase+d*(2.4+c.size*6.5),v=(.12+c.span*.91)*Pr(Ei(d/(u*2.5))),g=(h?.02+v:.98-v)*t+Vt(f)*a*10*p,m=i*(.94-(.47+c.lift*.57)*Pr(p));if(g<-55||g>t+55||m<-55||m>i+55)continue;let y=(4.4+3.8*c.size)*a,_=l%11,x=_<2?.53*fi(f):f,C=fi(x)*y,A=Vt(x)*y;n.setTransform(r*C,s*A,-r*A,s*C,r*g,s*m),n.globalAlpha=Ei((2.08-p)*4)*Ei((e.life-e.age)*4);let b=l%7===0?e.color:sf[(e.seed+l)%sf.length];if(_<2){let T=1.7*Vt(f);n.beginPath(),n.moveTo(0,-3.2),n.bezierCurveTo(-T*2,-1,T*2,-1.2,0,0),n.bezierCurveTo(-T*2,1,T*2,1.2,0,3.2),n.strokeStyle=b,n.lineWidth=.61,n.stroke()}else if(_<4)mi(n,0,.2,1.72,0,"#f48114",5),mi(n,0,0,1.7,0,Ai,5),mi(n,-.27,-.33,.64,-f,dn);else if(_<6)Dg(n,b);else{n.fillStyle=b;let T=.13+.53*Al(fi(c.phase+d*10));n.fillRect(-T,-1.23,T*2,2.46),n.fillStyle="#ffffff66",n.fillRect(-T,-1.23,T*2,.44)}}}function hf(n){let e=n.getContext("2d",{alpha:!0});if(!e)return{burst(){},update(){},reset(){}};let t=[],i=0,r=0,s=0,a=1,o=1,l=1,c=0,h=0,d=0,u=0;function p(){let y=n.clientWidth||globalThis.innerWidth||r||n.width||1,_=n.clientHeight||globalThis.innerHeight||s||n.height||1,x=un(globalThis.devicePixelRatio||1,1.75,cf(125e4/(y*_)),2560/Ti(y,_)),C=Ti(1,Tl(y*x)),A=Ti(1,Tl(_*x));(n.width!==C||n.height!==A)&&(n.height>A&&(n.height=A),n.width!==C&&(n.width=C),n.height!==A&&(n.height=A),d=u=0),r=y,s=_,a=C/y,o=A/_,l=Ti(.78,un(1.55,un(y,_)/390))}function f(y,_,x,C){if(!Object.prototype.hasOwnProperty.call(af,y))return;p();let[A,b,T]=af[y],S=0,P=-1;for(let R=0;R<t.length;R++)t[R].type===y&&(P<0&&(P=R),S++);S>=b&&t.splice(P,1),t.push({type:y,life:A,area:T,age:0,seed:i++*23%Iu.length,x:Number.isFinite(_)?_/r:.5,y:Number.isFinite(x)?x/s:.5,color:typeof C=="string"&&/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(C)?C:Ai})}function v(){d>c&&u>h&&e.clearRect(c,h,d-c,u-h),c=n.width,h=n.height,d=u=0}function g(y){if(t.length===0)return;p(),v(),(!Number.isFinite(y)||y<0)&&(y=0);let _=0;for(let x of t){if(x.age+=y,x.age>=x.life)continue;t[_++]=x;let C=r*x.x,A=s*x.y;if(x.area){let b=x.area*l;c=Ti(0,un(c,Tl((C-b)*a)-2)),h=Ti(0,un(h,Tl((A-b)*o)-2)),d=un(n.width,Ti(d,Math.ceil((C+b)*a)+2)),u=un(n.height,Ti(u,Math.ceil((A+b)*o)+2))}else c=h=0,d=n.width,u=n.height;if(x.type==="win"){Ug(e,x,r,s,a,o,l);continue}e.setTransform(a*l,0,0,o*l,a*C,o*A),x.type==="rebirth"?Ig(e,x,un(360,Ti(140,A*.9/l))):x.type==="buy"?Lg(e,x):Pg(e,x,x.type==="combo")}t.length=_,e.setTransform(1,0,0,1,0,0),e.globalAlpha=1}function m(){t.length=0,v()}return{burst:f,update:g,reset:m}}var pf=()=>new Promise(n=>requestAnimationFrame(n)),Bg=["solo","host","join","local"],Fg=[0,1],kg=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowLeft","ArrowUp","ArrowDown","ArrowRight"]),Bu=class{constructor(){this.mode="home",this.me=0,this.players=[],this.online=!1,this.both=!1,this.seen=!1,this.hold=[null,null],this.keys=new Set,this.stickX=this.stickY=0,this.runId=0,this.lastSave=0,this.fx=hf(ge("fx")),nf(this),this.ui=new Sl(this),this.listen(),this.hash()}get mine(){return this.players[this.me]}get other(){return this.players[1-this.me]}get link(){return location.origin+location.pathname.replace(/index\.html$/,"")+"#"+this.code}get paused(){return this.ui.page&&!this.online&&!this.fight}hash(){if(this.mode!=="home")return;let e=location.hash.slice(1).toUpperCase();Ps(e)&&this.ui.open("join",e)}clearHash(){try{location.hash&&history.replaceState(null,"",location.pathname+location.search)}catch{}}save(e){if(!e?.key)return;!Ip(e)&&!this.saveFailed&&(this.saveFailed=!0,this.ui.toast("Не удаётся сохранить прогресс в браузере"))}saveAll(){this.mode!=="home"&&(this.save(this.mine),this.both&&this.save(this.other))}async start(e,t=""){if(!Bg.includes(e)||this.ui.page==="loading")return;this.mode!=="home"&&this.leave();let i=++this.runId;this.clearHash(),this.me=e==="join"?1:0,this.both=e==="local",this.online=e==="host"||e==="join",this.seen=!this.online,this.mode=e,this.ui.pid=this.me,this.players=Fg.map(s=>s===this.me?bl(s):this.both?bl(s,"second"):bl(s,null,{}));for(let s of this.players)s.x=s.id?1.09:-1.09,s.intent=!1;if(e==="solo"){let s=this.other;s.power=Math.round(this.mine.power*.8),s.tier=this.mine.tier,s.botDue=3.35,s.botUntil=0,s.botStage=0}if(this.clearInput(),this.time=0,this.lastTick=0,this.lastPaint=0,this.lastHUD=0,this.working=!1,this.together=!1,this.pending=null,this.lastFrame="",this.syncAt=-1,this.receivedAt=-1,this.syncSoon=!0,this.status=this.online?"connecting":"solo",this.detail="",this.justConnected=!1,this.ui.parentView="",this.online){if(!window.isSecureContext||!globalThis.crypto?.subtle||!window.WebSocket){this.leave(),this.ui.toast("Открой ссылку на игру по HTTPS в Safari или Chrome",5e3);return}this.code=t||Ll()}if(this.ui.show("loading","Готовим зал",'<div class="load"><i></i></div>',"loadingSheet",!0),Ar(),await pf(),await pf(),i!==this.runId)return;try{let s=Ge.quality==="lite"||Ge.quality==="auto"&&this.autoLite;if(this.timings={frames:0,spent:0,tick:0},this.world&&!!s!=(this.world.mode!=="3D")){this.world.dispose(),this.world=null;let a=ge("world");a.replaceWith(a.cloneNode(!1))}if(!this.world){let a=ge("world");if(!s)try{this.world=zp(a,Ge,o=>this.ui.toast(o))}catch(o){console.warn("3D is unavailable",o.message)}if(!this.world){let o=a.cloneNode(!1);a.replaceWith(o);let l=await Promise.resolve().then(()=>(Ou(),Nu));this.world=await l.arena2D(o),s||(this.autoLite=!0)}this.bindWorld()}if(i!==this.runId)return;ge("home").hidden=!0,ge("field").hidden=!1,ge("gui").hidden=!1,ge("tags").hidden=!1,this.world.reset(),this.hud=new wl(this),this.world.render(this,0,.016,.016),this.hud.labels()}catch(s){console.error(s),this.leave(),this.ui.show("fail","Сбой загрузки","<p>Проверь соединение и обнови игру. Прогресс хранится в браузере.</p>"+tt("reload","Обновить","gold","rotate"));return}this.ui.close(),Tu(!0),this.online?(this.ui.open("room"),(this.net=new qa({onStatus:(a,o)=>{this.runId===i&&this.netStatus(a,o)},onMessage:a=>{this.runId===i&&this.message(a)}})).start(this.code,e==="host").catch(()=>{this.runId===i&&this.netStatus("error")})):(yt("coin",1.12,.8),this.both&&this.ui.toast("Синий — WASD и пробел. Рыжий — стрелки и Enter",4250)),this.lastTick=performance.now();let r=s=>{if(i!==this.runId||(this.frameRequest=requestAnimationFrame(r),document.hidden))return;let a=(s-this.lastTick)/1e3;a<1/76||(this.lastTick=s,this.update(s,Math.min(.118,a),a))};this.frameRequest=requestAnimationFrame(r)}leave(){++this.runId,cancelAnimationFrame(this.frameRequest),this.saveAll(),this.cancelInvite(),this.fight&&this.stopDuel(),this.net?.close(),this.net=null,this.code="",this.clearHash(),this.hud?.remove(),this.hud=null,this.mode="home",this.me=0,this.both=!1,this.online=!1,this.seen=!1,this.players=[],this.fx.reset(),this.ui.hideToast(),this.ui.home(),Tu(!1)}netStatus(e,t){if(!this.online)return;let i=this.status;this.status=e,this.detail=t||"",e==="connected"?(this.seen=!0,this.requestSync(),this.fight?.resend(),i!=="connected"&&(this.ui.page==="room"&&this.ui.close(),this.ui.toast(this.justConnected?"Связь восстановлена":this.me?"Вы в зале! Ты играешь за рыжего":"Друг в зале! Ты играешь за синего",2600),yt("coin",1.04),this.justConnected=!0)):e==="waiting"||e==="full"||e==="error"?(this.seen=!1,this.other&&(this.other.rx=null,this.other.streak=0),this.pending&&this.cancelInvite(!1),this.fight&&!this.fight.finished&&this.stopDuel(!1),(i==="connected"||i==="reconnecting")&&this.ui.toast("Друг вышел. Код зала по-прежнему у тебя",3e3),(e==="full"||e==="error"||this.ui.page==="room"&&i!=="connecting")&&this.ui.open("room")):e==="reconnecting"&&i!==e&&(this.ui.toast("Связь прервалась. Подключаемся снова"),this.seen=!1),this.ui.status()}requestSync(){this.syncSoon=!0}sync(){if(!this.online||this.status!=="connected"||!this.net||this.fight)return;let e=this.time-this.syncAt;if(e<.16)return;let t=Np(this.mine),i=t.join(",");this.lastFrame===i&&e<4&&!this.syncSoon||(this.net.send({t:"s",v:t}),this.syncSoon=!1,this.lastFrame=i,this.syncAt=this.time)}message(e){if(!this.online||!e||typeof e!="object")return;if(e.t!=="s"){this.onDuel(e);return}if(this.fight)return;let t=this.other,i=t.rebirth,r=t.reps;Op(t,e.v)&&(r!==t.reps&&(t.lastRep=this.time),t.rebirth>i&&this.receivedAt>0&&this.ui.toast("Друг переродился!"),this.receivedAt=this.time)}go(e,t,i=!1){let r=at[t];if(!(!r||this.fight||e.action==="rebirth")){if(r.id!==4&&e.power<r.cost){this.ui.toast("Нужно ещё "+(r.cost-e.power)+" силы. Выбери доступный тренажёр");return}if(t===4&&e.power<St(e)){this.ui.pid=e.id,this.ui.open("portal");return}e.action!=="walk"&&e.action!=="idle"&&e.zone!==t&&(e.action="idle",e.duration=0),e.target={x:r.x,z:r.z,id:t,train:t!==4&&i,portal:t===4},e.auto=i?1:0}}pressed(e){let t=this.keys;return this.hold[e]!==null||(this.both?t.has(e?"Enter":"Space"):t.has("Space")||t.has("Enter"))}press(e){if(this.ui.page||this.mode==="home")return;if(this.fight){this.fight.hit(e);return}if(this.pending?.role==="got")return;let t=this.players[e];if(!t||t.action==="rebirth")return;let i=Xi(t);if(i===4&&!t.target){this.ui.pid=e,this.ui.open("portal");return}if(t.target?.id!=null&&t.target.id!==4){t.target.train=!0,t.auto=1;return}i>=0&&i!==4&&t.power>=at[i].cost?(!t.duration||t.action==="walk"||t.phase>.65)&&(t.auto=1):this.go(t,pi(t),!0)}rebirth(e){xu(e)&&(this.clearInput(),Object.assign(e,{action:"rebirth",phase:0,elapsed:0,duration:1.88,speed:0,zone:4,x:this.seen&&Xi(this.players[1-e.id])===4?e.id?.8:-.8:0,z:-3.24,yaw:0,target:null,auto:0}),this.burst("rebirth"),yt("rise"),this.save(e),this.requestSync(),this.ui.toast("Перерождение "+et(e.rebirth)+"! Сила растёт быстрее",3100),this.world.reset())}burst(e){Ge.reduced||this.fx.burst(e,innerWidth/2,innerHeight*.46,e==="buy"?"#ffcd32":"#ad74ff")}earn(e){let t=at[e.zone],i=this.mode==="solo"&&e.id===1,r=e.coins,s=En(e),a=Up(e,e.zone,this.time,this.together);if(!a)return;if(i){s&&e.coins>=s.price&&(e.coins-=s.price,e.tier++);return}this.save(e);let o=e.streak%5===0;if(!Ge.reduced){let c=this.world.project(e.x+(t.id===1?Math.sin(e.yaw)*1.12:0),t.id===1?1.27:1.02,e.z+(t.id===1?Math.cos(e.yaw)*1.12:0));this.fx.burst(o?"combo":"rep",c.x,c.y,o?"#ffc82f":t.color)}this.hud.float(e,a.added),o&&!Ge.reduced&&this.hud.float(e,a.coins,!0),yt(t.id===1?"punch":"up",.86+e.streak*.011+Math.random()*.06);let l=this.both?ji[e.id]+" · ":"";a.ascend?(this.ui.toast(l+"Портал открыт! Можно переродиться"),yt("rise",1.25,.78)):a.unlock?(this.ui.toast(l+"Новый тренажёр — "+at[pi(e)].name,2300),yt("coin",1.06)):s&&r<s.price&&e.coins>=s.price?(this.ui.toast(l+"Хватит на улучшение! Нажми на монеты"),yt("coin")):o&&yt("coin",1.13,.53)}axis(e){if(this.mode==="solo"&&e.id===1)return[0,0];let t=this.keys,i=0,r=0;(!this.both||e.id===0)&&(i+=Number(t.has("KeyD"))-Number(t.has("KeyA")),r+=Number(t.has("KeyS"))-Number(t.has("KeyW"))),(!this.both||e.id===1)&&(i+=Number(t.has("ArrowRight"))-Number(t.has("ArrowLeft")),r+=Number(t.has("ArrowDown"))-Number(t.has("ArrowUp"))),this.both||(i+=this.stickX,r+=this.stickY);let s=Math.max(1,Math.hypot(i,r));return[i/s,r/s]}bot(e){if(this.time>e.botDue&&this.time>=e.botUntil){let t=pi(e),i=t;e.botStage%3===2&&t>0&&(i=t-1),e.botStage++,e.botDue=this.time+10+Math.random()*5,this.go(e,i,!0),e.botUntil=e.botDue-1.6}e.power>=St(e)&&e.action==="idle"&&this.time>e.botUntil-.5&&(xu(e),e.botDue=this.time+2.6,e.botUntil=0,Object.assign(e,{action:"rebirth",phase:0,elapsed:0,duration:1.88,speed:0,x:0,z:-3.25,yaw:0,auto:0,target:null}))}playerStep(e,t){let i=this.mode==="solo"&&e.id===1;i&&this.bot(e);let r=this.players[1-e.id],[s,a]=this.axis(e),o=Math.hypot(s,a)>.11,l=i?this.time<e.botUntil:this.pressed(e.id);if(o&&e.action!=="rebirth"&&(e.target=null,e.auto=0,e.duration=0),e.streak&&this.time-e.lastRep>1.6&&(e.streak=0),e.duration){e.elapsed+=t;let u=e.phase,p=e.action==="rebirth";if(e.phase=Math.min(e.elapsed/e.duration,1),!p&&u<.46&&e.phase>=.46&&this.earn(e),e.phase<1)return;if(e.duration=0,e.elapsed=0,e.phase=0,e.action="idle",p){e.z=-1.05;return}}let c=s,h=a,d=o;if(!o&&!e.target&&(l||e.auto)){let u=Xi(e),p=u>=0&&u<4&&e.power>=at[u].cost?u:pi(e);this.go(e,p,!0)}if(!o&&e.target){let u=e.target,p=u.x,f=u.z,v=this.seen&&u.id!=null&&(Xi(r)===u.id||r.target?.id===u.id&&Number.isInteger(u.id));v&&(p+=e.id?1.01:-1.01);let g=p-e.x,m=f-e.z,y=Math.hypot(g,m);if(y<Math.max(.09,t*4.85)){if(e.x=p,e.z=f,e.target=null,e.speed=0,u.portal){e.auto=0,e.action="idle",e.yaw=0,i||(this.ui.pid=e.id,this.ui.open("portal"));return}if(u.id!=null&&(u.train||l)&&e.power>=at[u.id].cost){let _=at[u.id];e.zone=_.id,e.action=_.action,e.phase=0,e.duration=_.duration,e.auto=0,e.elapsed=0,e.yaw=_.id===1?v?e.id?1.07:-1.07:1.09:e.id?-.09:.09;return}}else c=g/y,h=m/y,d=!0}if(d){let u=4.98*(o?.98:1.06);e.x=$e(e.x+c*u*t,-7.55,7.55),e.z=$e(e.z+h*u*t,-5.4,5.4),e.speed=Math.min(1,Math.hypot(c,h)),e.action=e.speed>.78?"run":"walk",e.yaw+=Ls(e.yaw,Math.atan2(c,h))*(1-Math.exp(-t*17)),Math.abs(e.yaw)>Math.PI&&(e.yaw=Ls(0,e.yaw))}else e.action="idle",e.speed=0,e.yaw+=Ls(e.yaw,e.id?-.1:.1)*(1-Math.exp(-t*8)),Math.abs(e.yaw)>Math.PI&&(e.yaw=Ls(0,e.yaw))}async reduceLoad(e=!1){if(this.switching||this.world?.mode!=="3D")return;this.switching=!0;let t=this.runId;try{let i=ge("world").cloneNode(!1),r=await(await Promise.resolve().then(()=>(Ou(),Nu))).arena2D(i);if(this.runId!==t||e&&!this.world.needsFallback?.()||!e&&Ge.quality!=="auto"){r.dispose();return}this.world.dispose(),ge("world").replaceWith(i),this.world=r,this.bindWorld(),this.autoLite=!0,this.ui.toast("Включён лёгкий режим. Вернуть 3D можно в настройках.",3650)}catch{this.noLite=!0}finally{this.switching=!1}}update(e,t,i){if(this.pending&&Date.now()>this.pending.expires){let r=this.pending.role==="sent";this.cancelInvite(!0),r&&this.ui.toast("Друг не успел ответить. Можно вызвать снова")}if(!this.paused)if(this.time+=t,this.fight)this.fight.tick(t),this.fight?.pose(t);else{let r=this.seen&&this.mode!=="solo"&&this.players.every(s=>["barbell","curl","squat","punch"].includes(s.action)||this.time-s.lastRep<1.12);this.together=r;for(let s of this.players){if(this.online&&s.id!==this.me){Bp(s,t);continue}this.playerStep(s,t)}this.working=!!this.mine.duration&&this.mine.action!=="rebirth",this.sync()}if(!this.fight&&(e-this.lastHUD>55||this.lastHUD===0)&&(this.hud.refresh(),this.lastHUD=e),!this.ui.page||!this.paused&&e-this.lastPaint>335||e-this.lastPaint>1800){if(this.world.render(this,this.time,t,i),this.world.needsFallback?.()&&!this.noLite&&this.reduceLoad(!0),this.world.mode==="3D"&&Ge.quality==="auto"&&!this.ui.page&&!this.switching&&!this.noLite){let r=this.timings;!r.tick||e-r.tick>2e3?(r.frames=0,r.spent=0):(r.frames++,r.spent+=e-r.tick),r.tick=e,(r.frames>=10&&r.spent/r.frames>225||r.frames>=48&&r.spent/r.frames>96)&&this.reduceLoad(),r.frames>=78&&(r.frames=0,r.spent=0)}this.lastPaint=e,this.fight||this.hud.labels()}this.fx.update(t)}clearInput(){this.keys.clear(),this.hold.fill(null),this.stickX=0,this.stickY=0,this.hud?.release?.();for(let e of this.players)e.auto=0,e.target=null}bindWorld(){let e=ge("world"),t=null;e.addEventListener("pointerdown",i=>{i.button!==0||this.ui.page||this.fight||this.mode==="home"||(t={id:i.pointerId,x:i.clientX,y:i.clientY})}),e.addEventListener("pointerup",i=>{if(!t||i.pointerId!==t.id||this.ui.page||this.fight||this.mode==="home")return;let r=t;if(t=null,Math.hypot(i.clientX-r.x,i.clientY-r.y)>18||this.mine.action==="rebirth")return;let s=this.world.locate(i.clientX,i.clientY);if(!s)return;let a=Xi(s);if(a>=0){this.go(this.mine,a,a!==4);return}this.mine.target=s,this.mine.auto=0})}listen(){let e=()=>{this.clearInput(),this.saveAll(),this.requestSync()};window.addEventListener("blur",e),window.addEventListener("pagehide",e),document.addEventListener("visibilitychange",()=>{e(),this.lastTick=performance.now(),document.hidden||(this.lastHUD=0,this.syncSoon=!0)}),addEventListener("hashchange",()=>this.hash()),addEventListener("contextmenu",r=>{r.target.tagName!=="INPUT"&&r.preventDefault()});let t=window.visualViewport;function i(){t&&document.activeElement?.id==="code"?(document.documentElement.style.setProperty("--vh",t.height+"px"),document.documentElement.style.setProperty("--vvtop",t.offsetTop+"px")):(document.documentElement.style.removeProperty("--vh"),document.documentElement.style.removeProperty("--vvtop"))}t?.addEventListener("resize",i),t?.addEventListener("scroll",i),window.addEventListener("focusin",i),window.addEventListener("focusout",()=>requestAnimationFrame(i)),addEventListener("keydown",r=>{if(r.defaultPrevented||r.altKey||r.ctrlKey||r.metaKey||r.target.tagName==="INPUT"||this.mode==="home"||this.ui.page)return;let s=r.code==="NumpadEnter"?"Enter":r.code;if(s==="Escape"&&!r.repeat){r.preventDefault(),this.fight?this.stopDuel():this.ui.open("menu");return}s!=="Enter"&&s!=="Space"&&!kg.has(s)||r.target.matches("button:focus-visible")&&(s==="Enter"||s==="Space")&&!this.fight&&!r.repeat&&this.lastWasTab||(r.preventDefault(),!(r.repeat||this.keys.has(s))&&(this.keys.add(s),(s==="Enter"||s==="Space")&&this.press(this.both?+(s==="Enter"):this.me)))}),document.addEventListener("keydown",r=>{r.code==="Tab"&&(this.lastWasTab=!0)}),document.addEventListener("pointerdown",()=>this.lastWasTab=!1,!0),addEventListener("keyup",r=>this.keys.delete(r.code==="NumpadEnter"?"Enter":r.code)),document.addEventListener("click",r=>{r.target.closest('[data-do="reload"]')&&location.reload()})}};new Bu;})();
