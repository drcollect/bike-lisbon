import{$ as e,$n as t,A as n,At as r,B as i,Bn as a,C as o,Cn as s,Ct as c,D as l,Dt as u,E as d,En as f,Et as p,Fn as m,Ft as h,G as g,Gn as _,H as v,Ht as y,I as b,It as x,J as S,Jn as C,K as w,Kn as T,L as E,M as D,Mn as O,Mt as k,N as A,Nn as ee,Nt as j,Ot as te,P as M,Pn as ne,Pt as re,Qn as ie,R as ae,Rt as oe,S as N,Sn as se,St as ce,T as le,Tn as ue,Tt as de,U as fe,Un as pe,Ut as me,V as he,W as ge,Wn as _e,Wt as ve,X as ye,Xn as be,Y as xe,Zn as Se,_r as Ce,_t as P,a as we,bn as Te,bt as Ee,c as et,cr as tt,dr as nt,dt as rt,er as it,et as at,f as ot,fr as st,ft as ct,g as lt,gr as ut,gt as F,h as dt,hr as ft,ht as pt,ir as mt,j as ht,jn as gt,jt as I,k as _t,l as vt,lr as yt,m as L,mr as bt,mt as xt,nr as St,o as Ct,or as wt,pr as Tt,pt as Et,q as en,r as tn,rr as nn,rt as rn,s as an,sr as on,st as sn,t as R,tr as z,tt as cn,u as ln,ur as un,ut as dn,vr as fn,vt as pn,wn as mn,wt as hn,x as gn,xn as _n,xt as vn,y as yn,yt as bn,z as xn,zn as Sn}from"./kit-DK6Lompf.js";function Cn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Tn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
#include <envmap_physical_pars_fragment>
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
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
#include <envmap_physical_pars_fragment>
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
	#include <premultiplied_alpha_fragment>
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
}`},En=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new M(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),i=new ne({name:`CubemapFromEquirect`,uniforms:on(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bn(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ct),new D(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},er=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new D(1,10,null),this._boxMesh=new bn(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ir(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rr(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ir(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tr(t,n,r){return new En(t,{minFilter:Et,generateMipmaps:n,type:e,colorSpace:pt,depthBuffer:r})}function nr(e,t,n){return new ne({name:e,uniforms:t,vertexShader:Tn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rr(e){return nr(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ir(e){return nr(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ar=256,or=256,sr=512,cr=class{constructor(e){this._cubeMapGenerator=new er(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nt(6/i),16),ar),o=Math.min(2*a,or),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tr(a,!1,!1),n.texture.minFilter=ct);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lr());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nt(n),or),sr);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lr(){return nr(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var B={common:{diffuse:{value:new n(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new P},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new P}},envmap:{envMap:{value:null},envMapRotation:{value:new P},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new P}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new P}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new P},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new P},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new P},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new P}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new P}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new P}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new n(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new n(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0},uvTransform:{value:new P}},sprite:{diffuse:{value:new n(0xffffff)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new P},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0}}},ur={basic:{uniforms:ft([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Tn.meshbasic_vert,fragmentShader:Tn.meshbasic_frag},lambert:{uniforms:ft([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new n(0)},envMapIntensity:{value:1}}]),vertexShader:Tn.meshlambert_vert,fragmentShader:Tn.meshlambert_frag},phong:{uniforms:ft([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tn.meshphong_vert,fragmentShader:Tn.meshphong_frag},standard:{uniforms:ft([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tn.meshphysical_vert,fragmentShader:Tn.meshphysical_frag},toon:{uniforms:ft([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new n(0)}}]),vertexShader:Tn.meshtoon_vert,fragmentShader:Tn.meshtoon_frag},matcap:{uniforms:ft([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Tn.meshmatcap_vert,fragmentShader:Tn.meshmatcap_frag},points:{uniforms:ft([B.points,B.fog]),vertexShader:Tn.points_vert,fragmentShader:Tn.points_frag},dashed:{uniforms:ft([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tn.linedashed_vert,fragmentShader:Tn.linedashed_frag},depth:{uniforms:ft([B.common,B.displacementmap]),vertexShader:Tn.depth_vert,fragmentShader:Tn.depth_frag},normal:{uniforms:ft([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Tn.meshnormal_vert,fragmentShader:Tn.meshnormal_frag},sprite:{uniforms:ft([B.sprite,B.fog]),vertexShader:Tn.sprite_vert,fragmentShader:Tn.sprite_frag},background:{uniforms:{uvTransform:{value:new P},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tn.background_vert,fragmentShader:Tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new P}},vertexShader:Tn.backgroundCube_vert,fragmentShader:Tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tn.cube_vert,fragmentShader:Tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tn.equirect_vert,fragmentShader:Tn.equirect_frag},distance:{uniforms:ft([B.common,B.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tn.distance_vert,fragmentShader:Tn.distance_frag},shadow:{uniforms:ft([B.lights,B.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:Tn.shadow_vert,fragmentShader:Tn.shadow_frag}};ur.physical={uniforms:ft([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new P},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new P},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new P},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new P},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new P},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new P},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new P},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new P},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new P},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new P},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new P},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new P},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new P}}]),vertexShader:Tn.meshphysical_vert,fragmentShader:Tn.meshphysical_frag};var dr={r:0,b:0,g:0},fr=new pn,pr=new P;pr.set(-1,0,0,0,1,0,0,0,1);function mr(e,t,r,i,a,o){let s=new n(0),c=a===!0?0:1,l,u,d=null,f=0,p=null,m=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?_(e):t.get(n)}return n}function _(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new cr(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function v(t,n){t.getRGB(dr,Tt(e)),r.buffers.color.setClear(dr.r,dr.g,dr.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,v(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,v(s,c)},render:function(t){let n=!1,i=g(t);i===null?v(s,c):i&&i.isColor&&(v(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=g(n);r&&r.isCubeTexture?(u===void 0&&(u=new bn(new gn(1,1,1),new ne({name:`BackgroundCubeMaterial`,uniforms:on(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=r,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fr.makeRotationFromEuler(n.backgroundRotation)).transpose(),r.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(pr),u.material.toneMapped=ht.getTransfer(r.colorSpace)!==O,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new bn(new re(2,2),new ne({name:`BackgroundMaterial`,uniforms:on(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=ht.getTransfer(r.colorSpace)!==O,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function hr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function gr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _r(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Ce(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Ce(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Ce(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new j,s=new P,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yr=256,br=3,xr=20,Sr=256,Cr=16,wr=3,Tr=new z,Er=new n,ei=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new er(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Er));let h=new D(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yr,nt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tr(e,!1,!1),n=Math.log2(e)-br;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tr(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ti(),this._integrationMaterial=ni());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wr)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ri());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ti(){return nr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ni(){return nr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ri(){return nr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ii(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new En(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ei(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ei(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ai(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function oi(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_e:pe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function si(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ci(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:un(`WebGLInfo: Unknown draw mode:`,r)}}}}function li(e,t,n){let r=new WeakMap,i=new St;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new E(h,p,m,u);g.type=S,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new it(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ui(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var di={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fi(t,n,i,a,s,c){let l=new mt(n,i,{type:t,depthBuffer:s,stencilBuffer:c,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,d=null,f=null,p=new o;p.setAttribute(`position`,new en([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new en([0,2,0,0,2,0],2));let m=new se({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new bn(p,m),g=new r(-1,1,1,-1,0,1),_=null,y=null,b=!1,x,S=null,w=[],T=!1,E=performance.now();this.setSize=function(e,t){l.setSize(e,t),u!==null&&u.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<w.length;n++){let r=w[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(t){w=t,T=w.length>0&&w[0].isRenderPass===!0;let n=l.width,r=l.height;w.length>0&&u===null&&(u=new mt(n,r,{type:e,depthBuffer:!1,stencilBuffer:!1}),d=new mt(n,r,{type:e,depthBuffer:!1,stencilBuffer:!1}));let i=s===!0&&w.some(e=>e.needsDepthTexture===!0);i!==(l.depthTexture!==null)&&(i===!0&&f===null&&(f=new v(n,r),c===!0&&(f.format=he,f.type=C)),l.dispose(),l.depthTexture=i?f:null,l.resolveDepthBuffer=i,l.storeMultisampledDepthBuffer=i);for(let e=0;e<w.length;e++){let t=w[e];t.setSize&&t.setSize(n,r),i&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(f)}},this.begin=function(e,t){if(b||e.toneMapping===0&&w.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(l.width!==e||l.height!==n)&&this.setSize(e,n)}return T===!1&&e.setRenderTarget(l),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return T},this.end=function(e){e.toneMapping=x,b=!0;let t=performance.now(),n=(t-E)/1e3;E=t;let r=l,i=u;for(let t=0;t<w.length;t++){let a=w[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===u?d:u))}if(_!==e.outputColorSpace||y!==e.toneMapping){_=e.outputColorSpace,y=e.toneMapping,m.defines={},ht.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=di[y];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(h,g),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),p.dispose(),m.dispose()}}var pi=new a,mi=new v(1,1),hi=new A(1),gi=new E,_i=new b,vi=new M,yi=[],bi=[],xi=new Float32Array(16),Si=new Float32Array(9),Ci=new Float32Array(4);function wi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yi[i];if(a===void 0&&(a=new Float32Array(i),yi[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ti(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ei(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ea(e,t){let n=bi[t];n===void 0&&(n=new Int32Array(t),bi[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ta(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function na(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ti(n,t))return;e.uniform2fv(this.addr,t),Ei(n,t)}}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ti(n,t))return;e.uniform3fv(this.addr,t),Ei(n,t)}}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ti(n,t))return;e.uniform4fv(this.addr,t),Ei(n,t)}}function aa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ti(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ei(n,t)}else{if(Ti(n,r))return;Ci.set(r),e.uniformMatrix2fv(this.addr,!1,Ci),Ei(n,r)}}function oa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ti(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ei(n,t)}else{if(Ti(n,r))return;Si.set(r),e.uniformMatrix3fv(this.addr,!1,Si),Ei(n,r)}}function sa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ti(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ei(n,t)}else{if(Ti(n,r))return;xi.set(r),e.uniformMatrix4fv(this.addr,!1,xi),Ei(n,r)}}function ca(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ti(n,t))return;e.uniform2iv(this.addr,t),Ei(n,t)}}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ti(n,t))return;e.uniform3iv(this.addr,t),Ei(n,t)}}function da(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ti(n,t))return;e.uniform4iv(this.addr,t),Ei(n,t)}}function fa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ti(n,t))return;e.uniform2uiv(this.addr,t),Ei(n,t)}}function ma(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ti(n,t))return;e.uniform3uiv(this.addr,t),Ei(n,t)}}function ha(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ti(n,t))return;e.uniform4uiv(this.addr,t),Ei(n,t)}}function ga(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _a(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ga(mi):pi,n.setTexture2D(t||a,i)}function va(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_i,i)}function ya(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ga(hi):vi,n.setTextureCube(t||a,i)}function ba(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gi,i)}function xa(e){switch(e){case 5126:return ta;case 35664:return na;case 35665:return ra;case 35666:return ia;case 35674:return aa;case 35675:return oa;case 35676:return sa;case 5124:case 35670:return ca;case 35667:case 35671:return la;case 35668:case 35672:return ua;case 35669:case 35673:return da;case 5125:return fa;case 36294:return pa;case 36295:return ma;case 36296:return ha;case 35678:case 36198:case 36298:case 36306:case 35682:return _a;case 35679:case 36299:case 36307:return va;case 35680:case 36300:case 36308:case 36293:return ya;case 36289:case 36303:case 36311:case 36292:return ba}}function Sa(e,t){e.uniform1fv(this.addr,t)}function Ca(e,t){let n=wi(t,this.size,2);e.uniform2fv(this.addr,n)}function wa(e,t){let n=wi(t,this.size,3);e.uniform3fv(this.addr,n)}function Ta(e,t){let n=wi(t,this.size,4);e.uniform4fv(this.addr,n)}function Ea(e,t){let n=wi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function eo(e,t){let n=wi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function to(e,t){let n=wi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function no(e,t){e.uniform1iv(this.addr,t)}function ro(e,t){e.uniform2iv(this.addr,t)}function io(e,t){e.uniform3iv(this.addr,t)}function ao(e,t){e.uniform4iv(this.addr,t)}function oo(e,t){e.uniform1uiv(this.addr,t)}function so(e,t){e.uniform2uiv(this.addr,t)}function co(e,t){e.uniform3uiv(this.addr,t)}function lo(e,t){e.uniform4uiv(this.addr,t)}function uo(e,t,n){let r=this.cache,i=t.length,a=ea(n,i),o;Ti(r,a)||(e.uniform1iv(this.addr,a),Ei(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ga(mi):pi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fo(e,t,n){let r=this.cache,i=t.length,a=ea(n,i);Ti(r,a)||(e.uniform1iv(this.addr,a),Ei(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_i,a[e])}function po(e,t,n){let r=this.cache,i=t.length,a=ea(n,i),o;Ti(r,a)||(e.uniform1iv(this.addr,a),Ei(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ga(hi):vi;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function mo(e,t,n){let r=this.cache,i=t.length,a=ea(n,i);Ti(r,a)||(e.uniform1iv(this.addr,a),Ei(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gi,a[e])}function ho(e){switch(e){case 5126:return Sa;case 35664:return Ca;case 35665:return wa;case 35666:return Ta;case 35674:return Ea;case 35675:return eo;case 35676:return to;case 5124:case 35670:return no;case 35667:case 35671:return ro;case 35668:case 35672:return io;case 35669:case 35673:return ao;case 5125:return oo;case 36294:return so;case 36295:return co;case 36296:return lo;case 35678:case 36198:case 36298:case 36306:case 35682:return uo;case 35679:case 36299:case 36307:return fo;case 35680:case 36300:case 36308:case 36293:return po;case 36289:case 36303:case 36311:case 36292:return mo}}var go=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xa(t.type)}},_o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ho(t.type)}},vo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yo=/(\w+)(\])?(\[|\.)?/g;function bo(e,t){e.seq.push(t),e.map[t.id]=t}function xo(e,t,n){let r=e.name,i=r.length;for(yo.lastIndex=0;;){let a=yo.exec(r),o=yo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bo(n,l===void 0?new go(s,e,t):new _o(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vo(s),bo(n,e)),n=e}}}var So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xo(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Co(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wo=37297,To=0;function Eo(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var es=new P;function ts(e){ht._getMatrix(es,ht.workingColorSpace,e);let t=`mat3( ${es.elements.map(e=>e.toFixed(4))} )`;switch(ht.getTransfer(e)){case F:return[t,`LinearTransferOETF`];case O:return[t,`sRGBTransferOETF`];default:return Ce(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ns(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Eo(e.getShaderSource(t),r)}return i}var rs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},is=new z;function as(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function os(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ss(e){return e!==``}function cs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ls(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var us=/^[ \t]*#include +<([\w\d./]+)>/gm;function ds(e){return e.replace(us,fs)}function fs(e,t){let n=Tn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ds(n)}var ps=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ms(e){return e.replace(ps,hs)}function hs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gs(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var _s={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},vs={302:`ENVMAP_MODE_REFRACTION`},ys={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bs(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _s[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:vs[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ys[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ss).join(`
`),p=as(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ss).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ss).join(`
`)).length>0&&(g+=`
`)):(h=[gs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ss).join(`
`),g=[gs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tn.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=rs[t];return n===void 0?(Ce(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tn.colorspace_pars_fragment,function(e,t){let n=ts(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ht.getLuminanceCoefficients(is),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${is.x.toFixed(4)}, ${is.y.toFixed(4)}, ${is.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ss).join(`
`)),o=ds(o),o=cs(o,n),o=ls(o,n),s=ds(s),s=cs(s,n),s=ls(s,n),o=ms(o),s=ms(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Co(i,i.VERTEX_SHADER,v),x=Co(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ns(i,b,`vertex`),n=ns(i,x,`fragment`);un(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ce(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new So(i,m),w=os(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wo)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=To++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var xs=0,Ss=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cs(e),t.set(e,n)),n}},Cs=class{constructor(e){this.id=xs++,this.code=e,this.usedTimes=0}};function ws(e,t,n,r,i,a){let o=new sn,s=new Ss,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Ce(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ur[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,N=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,P=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,F=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?pt.length-1:null,envMapSize:ae?pt[0].width:null,aoMap:oe,lightMap:N,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:P,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ur[t];n=_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new bs(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ts(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Es(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ec(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Es),r.length>1&&r.sort(t||ec),i.length>1&&i.sort(t||ec)}}}function nc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new tc,e.set(t,[i])):n>=r.length?(i=new tc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function rc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case`SunLight`:case`DirectionalLight`:r={direction:new z,color:new n};break;case`SpotLight`:r={position:new z,direction:new z,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:r={position:new z,color:new n,distance:0,decay:0};break;case`HemisphereLight`:r={direction:new z,skyColor:new n,groundColor:new n};break;case`RectAreaLight`:r={color:new n,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=r,r}}}function ic(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ac=0;function oc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sc(e){let t=new rc,n=ic(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new pn,o=new pn;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(oc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ac++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cc(e){let t=new sc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cc(e),t.set(n,[a])):r>=i.length?(a=new cc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fc=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],pc=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],mc=new pn,hc=new z,gc=new z;function _c(t,n,r){let a=new xe,s=new it,c=new it,l=new St,u=new vn,d=new ce,f={},m=r.maxTextureSize,h={0:1,1:0,2:2},g=new ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:uc,fragmentShader:dc}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let y=new o;y.setAttribute(`position`,new N(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new bn(y,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(n,r,o){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||n.length===0)return;this.type===2&&(Ce(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),h=t.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=C!==this.type;g&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=n.length;u<d;u++){let d=n[u],f=d.shadow;if(f===void 0){Ce(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;s.copy(f.mapSize);let _=f.getFrameExtents();s.multiply(_),c.copy(f.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(c.x=Math.floor(m/_.x),s.x=c.x*_.x,f.mapSize.x=c.x),s.y>m&&(c.y=Math.floor(m/_.y),s.y=c.y*_.y,f.mapSize.y=c.y));let y=t.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||g===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(d.isPointLight){Ce(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new mt(s.x,s.y,{format:Te,type:e,minFilter:ct,magFilter:ct,generateMipmaps:!1}),f.map.texture.name=d.name+`.shadowMap`,f.map.depthTexture=new v(s.x,s.y,S),f.map.depthTexture.name=d.name+`.shadowMapDepth`,f.map.depthTexture.format=i,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p}else d.isPointLight?(f.map=new En(s.x),f.map.depthTexture=new A(s.x,be)):(f.map=new mt(s.x,s.y),f.map.depthTexture=new v(s.x,s.y,be)),f.map.depthTexture.name=d.name+`.shadowMap`,f.map.depthTexture.format=i,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=ct,f.map.depthTexture.magFilter=ct):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==s.x||f.map.height!==s.y)&&f.map.setSize(s.x,s.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();d.isPointLight!==!0&&f.updateMatrices(d,o);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:o.layers;for(let e=0;e<b;e++){let n=f.getCamera(e);if(d.isPointLight){let t=f.camera,n=f.matrix,r=d.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),hc.setFromMatrixPosition(d.matrixWorld),t.position.copy(hc),gc.copy(t.position),gc.add(fc[e]),t.up.copy(pc[e]),t.lookAt(gc),t.updateMatrixWorld(),n.makeTranslation(-hc.x,-hc.y,-hc.z),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f._frustum.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)t.setRenderTarget(f.map,e),t.clear();else{e===0&&(t.setRenderTarget(f.map),t.clear());let n=f.getViewport(e);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),h.viewport(l)}a=f.getFrustum(e),E(r,o,n,d,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&w(f,o),f.needsUpdate=!1}C=this.type,x.needsUpdate=!1,t.setRenderTarget(u,d,f)};function w(r,i){let a=n.update(b);g.defines.VSM_SAMPLES!==r.blurSamples&&(g.defines.VSM_SAMPLES=r.blurSamples,_.defines.VSM_SAMPLES=r.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),r.mapPass===null?r.mapPass=new mt(s.x,s.y,{format:Te,type:e}):(r.mapPass.width!==r.map.width||r.mapPass.height!==r.map.height)&&r.mapPass.setSize(r.map.width,r.map.height),g.uniforms.shadow_pass.value=r.map.depthTexture,g.uniforms.resolution.value.set(r.map.width,r.map.height),g.uniforms.radius.value=r.radius,t.setRenderTarget(r.mapPass),t.clear(),t.renderBufferDirect(i,null,a,g,b,null),_.uniforms.shadow_pass.value=r.mapPass.texture,_.uniforms.resolution.value.set(r.map.width,r.map.height),_.uniforms.radius.value=r.radius,t.setRenderTarget(r.map),t.clear(),t.renderBufferDirect(i,null,a,_,b,null)}function T(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function E(e,r,i,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(a))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let a=n.update(e),s=e.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=T(e,d,o,c);e.onBeforeShadow(t,e,r,i,a,n,u),t.renderBufferDirect(i,null,a,n,e,u),e.onAfterShadow(t,e,r,i,a,n,u)}}}else if(s.visible){let n=T(e,s,o,c);e.onBeforeShadow(t,e,r,i,a,n,null),t.renderBufferDirect(i,null,a,n,e,null),e.onAfterShadow(t,e,r,i,a,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,i,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vc(e,t){let r=new function(){let t=!1,n=new St,r=null,i=new St(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},i=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=f[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},a=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new n(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,te=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),j=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(M)[1]),j=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new St().fromArray(ie),N=new St().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),i.setClear(1),a.setClear(0),le(e.DEPTH_TEST),i.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function ue(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(ue(e.BLEND),h=!1);else if(h===!1&&(le(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:un(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:un(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:un(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:un(`WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(de[n],de[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function me(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ge(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,i.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:i,stencil:a},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){let r=p,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return m!==t&&(e.useProgram(t),m=t,!0)},setBlending:pe,setMaterial:function(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;n&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),i.setFunc(t.depthFunc),i.setTest(t.depthTest),i.setMask(t.depthWrite),r.setMask(t.colorWrite);let s=t.stencilWrite;a.setTest(s),s&&(a.setMask(t.stencilWriteMask),a.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),a.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==O&&(j&&e.lineWidth(t),O=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){un(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){un(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},ne=null,re={},u={},o={},d=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new n(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,oe.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),r.reset(),i.reset(),a.reset()}}}function yc(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,d=new WeakMap,f=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):yt(`canvas`)}function b(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ce(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ce(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ce(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Ce(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?F:ht.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ce(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function k(e){ee(e.target)}function A(e){j(e.target)}function ee(e){e.removeEventListener(`dispose`,k),O(e),M(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function j(e){e.removeEventListener(`dispose`,A),O(e),re(e)}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ce(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ce(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[ue]:e.REPEAT,[_t]:e.CLAMP_TO_EDGE,[de]:e.MIRRORED_REPEAT},ce={[p]:e.NEAREST,[te]:e.NEAREST_MIPMAP_NEAREST,[u]:e.NEAREST_MIPMAP_LINEAR,[ct]:e.LINEAR,[xt]:e.LINEAR_MIPMAP_NEAREST,[Et]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=p,s=s!==1003&&s!==1006&&a.mipmaps.length>0?te:p),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ht.getPrimaries(ht.workingColorSpace),r=o.colorSpace===``?null:ht.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=b(o.image,!1,i.maxTextureSize);r=Ee(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=w(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=d.__version===void 0||l===!0,C=u.dataReady,D=E(o,r);if(o.isDepthTexture)h=T(o.format===he,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),C&&ge(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(C){if(o.layerUpdates.size>0){let r=st(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else Ce(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?Ce(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),C){if(o.layerUpdates.size>0){let t=st(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),f.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=et(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=et(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ht.getPrimaries(ht.workingColorSpace),r=o.colorSpace===``?null:ht.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=w(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,h),k;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=T(o.format===he,o.type),C){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Ce(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,y&&C){k.length>0&&O++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let P=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ce(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):un(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&Ce(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(P.length=0,P.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&P.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,P))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):ee(t))}g.clear(),f.clear()}}function bc(e,t){return{convert:function(n,r=``){let i,a=ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sc=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new g(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ne({vertexShader:xc,fragmentShader:Sc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bn(new re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends ge{constructor(e,t){super();let n=this,r=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new Cc,y={},b=t.getContextAttributes(),x=null,S=null,w=[],E=[],D=new it,O=null,A=null,ee=new k;ee.viewport=new St;let j=new k;j.viewport=new St;let te=[ee,j],M=new yn,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new wt,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new wt,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new wt,w[e]=t),t.getHandSpace()};function ie(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&Ce(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&Ce(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,N),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?he:i,o=b.stencil?C:be);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new mt(f.textureWidth,f.textureHeight,{format:me,type:T,depthTexture:new v(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mt(p.framebufferWidth,p.framebufferHeight,{format:me,type:T,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;se(M,i);for(let e=0;e<a.length;e++)se(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,M,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return y[e]};let le=null,ue=new Cn;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||o),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new k,o.layers.enable(n),o.viewport=new St,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new g,y[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,l||o)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Tc=new pn,Ec=new P;Ec.set(-1,0,0,0,1,0,0,0,1);function el(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Tc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ec),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tl(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Ce(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Ce(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rl=null;function il(){return rl===null&&(rl=new ae(nl,16,16,Te,e),rl.name=`DFG_LUT`,rl.minFilter=ct,rl.magFilter=ct,rl.wrapS=_t,rl.wrapT=_t,rl.generateMipmaps=!1,rl.needsUpdate=!0),rl}var al=class{constructor(r={}){let{canvas:i=tt(),context:a=null,depth:o=!0,stencil:s=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=T}=r;this.isWebGLRenderer=!0;let g;if(a!==null){if(typeof WebGLRenderingContext<`u`&&a instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=a.getContextAttributes().alpha}else g=c;let _=h,v=new Set([ve,_n,mn]),y=new Set([T,be,t,C,Se,ie]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,D=[],O=[],k=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,ee=!1,j=null,te=null,M=null,ne=null;this._outputColorSpace=gt;let re=0,ae=0,oe=null,N=-1,se=null,ce=new St,le=new St,ue=null,de=new n(0),fe=0,pe=i.width,me=i.height,he=1,ge=null,_e=null,P=new St(0,0,pe,me),we=new St(0,0,pe,me),Te=!1,Ee=new xe,et=new ye,nt=!1,rt=!1,it=new pn,at=new z,ot=new St,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return oe===null?he:1}let F=a;function dt(e,t){return i.getContext(e,t)}let ft,pt,I,_t,vt,yt,L,xt,Ct,wt,Tt,en,tn,rn,an,on,sn,R,cn,ln,dn,fn,hn;try{let e={alpha:!0,depth:o,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in i&&i.setAttribute(`data-engine`,`three.js r188`),i.addEventListener(`webglcontextlost`,yn,!1),i.addEventListener(`webglcontextrestored`,bn,!1),i.addEventListener(`webglcontextcreationerror`,xn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gn()}catch(e){throw i.removeEventListener(`webglcontextlost`,yn,!1),i.removeEventListener(`webglcontextrestored`,bn,!1),i.removeEventListener(`webglcontextcreationerror`,xn,!1),un(`WebGLRenderer: `+e.message),e}function gn(){ft=new ai(F),ft.init(),dn=new bc(F,ft),pt=new _r(F,ft,r,dn),I=new vc(F,ft),pt.reversedDepthBuffer&&m&&I.buffers.depth.setReversed(!0),te=F.createFramebuffer(),M=F.createFramebuffer(),ne=F.createFramebuffer(),_t=new ci(F),vt=new Ts,yt=new yc(F,ft,I,vt,pt,dn,_t),L=new ii(A),xt=new wn(F),fn=new hr(F,xt),Ct=new oi(F,xt,_t,fn),wt=new ui(F,Ct,xt,fn,_t),R=new li(F,pt,yt),an=new vr(vt),Tt=new ws(A,L,ft,pt,fn,an),en=new el(A,vt),tn=new nc,rn=new lc(ft),sn=new mr(A,L,I,wt,g,u),on=new _c(A,wt,pt),hn=new tl(F,_t,pt,I),cn=new gr(F,ft,_t),ln=new si(F,ft,_t),_t.programs=Tt.programs,A.capabilities=pt,A.extensions=ft,A.properties=vt,A.renderLists=tn,A.shadowMap=on,A.state=I,A.info=_t}_!==1009&&(k=new fi(_,i.width,i.height,l,o,s));let vn=new wc(A,F);this.xr=vn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,t,n=!0){vn.isPresenting?Ce(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=t,i.width=Math.floor(e*he),i.height=Math.floor(t*he),n===!0&&(i.style.width=e+`px`,i.style.height=t+`px`),k!==null&&k.setSize(i.width,i.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,t,n){pe=e,me=t,he=n,i.width=Math.floor(e*n),i.height=Math.floor(t*n),k!==null&&k.setSize(i.width,i.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(_===1009)un(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ce(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(P)},this.setViewport=function(e,t,n,r){e.isVector4?P.set(e.x,e.y,e.z,e.w):P.set(e,t,n,r),I.viewport(ce.copy(P).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.scissor(le.copy(we).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){I.setScissorTest(Te=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(sn.getClearColor())},this.setClearColor=function(){sn.setClearColor(...arguments)},this.getClearAlpha=function(){return sn.getClearAlpha()},this.setClearAlpha=function(){sn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=v.has(t)}if(e){let e=oe.texture.type,t=y.has(e),n=sn.getClearColor(),r=sn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferuiv(F.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,F.clearBufferiv(F.COLOR,0,x))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){i.removeEventListener(`webglcontextlost`,yn,!1),i.removeEventListener(`webglcontextrestored`,bn,!1),i.removeEventListener(`webglcontextcreationerror`,xn,!1),k!==null&&k.dispose(),sn.dispose(),tn.dispose(),rn.dispose(),yt.dispose(),vt.dispose(),L.dispose(),wt.dispose(),Ct.dispose(),fn.dispose(),hn.dispose(),Tt.dispose(),vn.dispose(),vn.removeEventListener(`sessionstart`,er),vn.removeEventListener(`sessionend`,tr),nr.stop()};function yn(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),ee=!0}function bn(){bt(`WebGLRenderer: Context Restored.`),ee=!1;let e=_t.autoReset,t=on.enabled,n=on.autoUpdate,r=on.needsUpdate,i=on.type;gn(),_t.autoReset=e,on.enabled=t,on.autoUpdate=n,on.needsUpdate=r,on.type=i}function xn(e){un(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Sn(e){let t=e.target;t.removeEventListener(`dispose`,Sn),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),vt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=fr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;fn.setup(i,r,s,n,c);let h,g=cn;if(c!==null&&(h=xt.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xt.get(c).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tn(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),nt===!0&&an.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lr(e,t,r),e.side=0,e.needsUpdate=!0,lr(e,t,r),e.side=2):lr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),E=rn.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),j!==null&&j.updateLights(E.state.lightsArray),rt=this.localClippingEnabled,(nt=an.init(this.clippingPlanes,rt))===!0&&an.setGlobalState(this.clippingPlanes,t),j!==null&&on.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tn(o,n,t,e),r.add(o)}else Tn(i,n,t,e),r.add(i)}}),E=O.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let En=null;function er(){nr.stop()}function tr(){nr.start()}let nr=new Cn;nr.setAnimationLoop(function(e){En&&En(e)}),typeof self<`u`&&nr.setContext(self),this.setAnimationLoop=function(e){En=e,vn.setAnimationLoop(e),e===null?nr.stop():nr.start()},vn.addEventListener(`sessionstart`,er),vn.addEventListener(`sessionend`,tr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){un(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;j!==null&&j.renderStart(e,t);let n=vn.enabled===!0&&vn.isPresenting===!0,r=k!==null&&(oe===null||n)&&k.begin(A,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vn.enabled===!0&&vn.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(vn.cameraAutoUpdate===!0&&vn.updateCamera(t),t=vn.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,oe),E=rn.get(e,O.length),E.init(t),E.state.textureUnits=yt.getTextureUnits(),O.push(E),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(it,nn,t.reversedDepth),rt=this.localClippingEnabled,nt=an.init(this.clippingPlanes,rt),w=tn.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,vn.enabled===!0&&vn.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&rr(e,t,-1/0,A.sortObjects)}rr(e,t,0,A.sortObjects),w.finish(),j!==null&&j.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ge,_e),(ct=vn.enabled===!1||vn.isPresenting===!1||vn.hasDepthSensing()===!1)&&sn.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&an.beginShadows();let i=E.state.shadowsArray;if(on.render(i,e,t),nt===!0&&an.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ar(n,r,e,i[t]);ct&&sn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ir(w,e,n,n.viewport)}}else r.length>0&&ar(n,r,e,t),ct&&sn.render(e),ir(w,e,t)}oe!==null&&ae===0&&(yt.updateMultisampleRenderTarget(oe),yt.updateRenderTargetMipmap(oe)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),fn.resetDefaultState(),N=-1,se=null,O.pop(),O.length>0?(E=O[O.length-1],yt.setTextureUnits(E.state.textureUnits),nt===!0&&an.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),w=D.length>0?D[D.length-1]:null,j!==null&&j.renderEnd()};function rr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=wt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ot.z,s,t)}}else a.visible&&w.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rr(i[e],t,n,r)}function ir(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),nt===!0&&an.setGlobalState(A.clippingPlanes,n),r&&I.viewport(ce.copy(r)),i.length>0&&or(i,t,n),a.length>0&&or(a,t,n),o.length>0&&or(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function ar(t,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[i.id]===void 0){let t=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[i.id]=new mt(1,1,{generateMipmaps:!0,type:t?e:T,minFilter:Et,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let a=E.state.transmissionRenderTarget[i.id],o=i.viewport||ce;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let c=A.getRenderTarget(),l=A.getActiveCubeFace(),u=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(de),(fe=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),ct&&sn.render(r);let d=A.toneMapping;A.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),E.setupLightsView(i),nt===!0&&an.setGlobalState(A.clippingPlanes,i),or(t,r,i),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,a=n.length;t<a;t++){let{object:a,geometry:o,material:s,group:c}=n[t];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sr(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}A.setRenderTarget(c,l,u),A.setClearColor(de,fe),f!==void 0&&(i.viewport=f),A.toneMapping=d}function or(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sr(o,t,n,s,l,c)}}function sr(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function cr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lr(e,t,n){t.isScene!==!0&&(t=st);let r=vt.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=L.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dr(e,s),d}else s.uniforms=Tt.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,A),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=an.uniform),dr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cr(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function B(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ur(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=So.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dr(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fr(e,t,n,r,i){t.isScene!==!0&&(t=st),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?A.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=L.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=vt.get(r),y=E.state.lights;if(nt===!0&&(rt===!0||e!==se)){let t=e===se&&r.id===N;an.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==an.numPlanes||v.numIntersection!==an.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cr(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?B(r,t,i,s,h):lr(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,C,v));let w=!1,T=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(I.useProgram(C.program)&&(D=T=w=!0),r.id!==N&&(N=r.id,T=!0),w||se!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,D=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,yt),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,yt),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,yt),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,yt)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,yt),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,yt),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,yt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&R.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=il()),T){if(O.setValue(F,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&pr(k,D),a&&r.fog===!0&&en.refreshFogUniforms(k,a),en.refreshMaterialUniforms(k,r,he,me,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}So.upload(F,ur(v),k,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(So.upload(F,ur(v),k,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];hn.update(n,C),hn.bind(n,C)}}return C}function pr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,re=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,I.viewport(ce),I.scissor(le),I.setScissorTest(ue),N=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(P).multiplyScalar(he).round(),le.copy(we).multiplyScalar(he).round(),ue=Te;if(n!==0&&(r=te),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ce),I.scissor(le),I.setScissorTest(ue),i){let r=vt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=vt.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=vt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}N=-1};function yr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){un(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=yr(o);if(u.__formatReadable===!1){un(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){un(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,dn.convert(c),dn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=yr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,dn.convert(u),dn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ut(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dn.convert(t.format),_=dn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,M),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){re=0,ae=0,oe=null,I.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}},ol={uTime:{value:0},uNight:{value:0},uSun:{value:new z(0,1,0)},uEye:{value:new z},uWet:{value:0},uRain:{value:0},uMist:{value:0},uCover:{value:0},uLamps:{value:Array.from({length:10},()=>new St(0,-999,0,0))},uLampCol:{value:new n(`#ffb765`)},uFogCol2:{value:new n},uFogSun:{value:new n},uHead:{value:new St(0,-999,0,0)},tSt0:{value:null},tSt1:{value:null},tIrr:{value:null},uSt0:{value:new St(0,-999,0,0)},uSt1:{value:new St(0,-999,0,0)},uStMix:{value:1},uStOn:{value:0},uStG:{value:0},uProbe:{value:0}},sl={street:!0};{let t=new Uint16Array(65536),n=7;for(let e=0;e<t.length;e++)n=Math.imul(n^n>>>15,0x85ebca77)+e*40503>>>0,t[e]=xn.toHalfFloat(((n^n>>>13)&65535)/65535);let r=new ae(t,256,256,s,e);r.wrapS=r.wrapT=ue,r.minFilter=r.magFilter=ct,r.needsUpdate=!0,ol.tNoise={value:r}}{let e=Tn,t=e.shadowmap_pars_fragment.indexOf(`float getSunShadow(`),n=e.shadowmap_pars_fragment.lastIndexOf(`#if NUM_SUN_LIGHT_SHADOWS > 0`,t),r=e.shadowmap_pars_fragment.indexOf(`#if NUM_POINT_LIGHT_SHADOWS > 0`,n);t>0&&n>0&&r>n?e.shadowmap_pars_fragment=e.shadowmap_pars_fragment.slice(0,n)+`#if NUM_SUN_LIGHT_SHADOWS > 0 && defined( SHADOWMAP_TYPE_PCF )
    float sunCone(sampler2DShadow m, mat4 M, vec3 q, vec2 px, float ph, float wide) { float a = 0.; for (int i = 0; i < 4; i++) a += texture(m, vec3(q.xy + vogelDiskSample(i, 4, ph) * px * 1.25, q.z)); if (a < .01) return 0.; a *= .25; if (wide < .01) return a;
      vec3 k = vec3(length(vec3(M[0].x, M[1].x, M[2].x)), length(vec3(M[0].y, M[1].y, M[2].y)), length(vec3(M[0].z, M[1].z, M[2].z))); float b = 0.; for (int i = 0; i < 6; i++) { float R = .07 + .085 * float(i), t = float(i) * 2.399963 + ph; b += texture(m, vec3(q.xy + vec2(cos(t), sin(t)) * R * k.xy, q.z - R * 52. * k.z)); } return a * b / 6.; }
    float inside(vec3 q, float x0, vec2 px) { vec2 a = min(q.xy - vec2(x0, 0.), vec2(x0 + .5, 1.) - q.xy) - px * 5.; return min(min(a.x * 2., a.y), (1. - q.z) * 4.); }
    float getSunShadow(sampler2DShadow m, SunLightShadow s, int idx) {
      vec4 P = vec4(vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * s.shadowNormalBias, 1.); vec2 px = vec2(.5, 1.) / s.shadowMapSize; float ph = interleavedGradientNoise(gl_FragCoord.xy) * PI2, k = 0., near = 1.;
      vec3 q = (sunShadowMatrix[0] * P).xyz; float e = inside(q, 0., px); if (e > 0.) { q.z += s.shadowBias; near = sunCone(m, sunShadowMatrix[0], q, px, ph, 1.); k = smoothstep(0., .035, e); if (k >= 1.) return mix(1., near, s.shadowIntensity); }
      vec4 P1 = vec4(vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * s.shadowNormalBias * 2.5, 1.); vec3 r = (sunShadowMatrix[1] * P1).xyz; float f = inside(r, .5, px), wide = 1.; if (f > 0.) { r.z += s.shadowBias; wide = mix(1., sunCone(m, sunShadowMatrix[1], r, px, ph, 0.), smoothstep(0., .03, f)); }
      return mix(1., mix(wide, near, k), s.shadowIntensity); }
  #endif
  `+e.shadowmap_pars_fragment.slice(r):console.warn(`sun shadows: three.js changed, using its own`)}var cl=`
uniform float uNight, uTime, uMist; uniform vec4 uLamps[10]; uniform vec3 uLampCol, uEye, uSun, uFogCol2, uFogSun; uniform vec4 uHead; // front light: place and heading
vec3 lampLight(vec3 p, vec3 n) { vec3 s = vec3(0.); for (int i = 0; i < 10; i++) { vec3 d = uLamps[i].xyz - p; float r2 = dot(d, d); if (r2 > 700.) continue; float k = max(dot(n, d) * inversesqrt(r2 + .01), 0.) * .85 + .15; s += k * uLamps[i].w / (1.2 + r2 * .55) * (1. - smoothstep(150., 700., r2)); } vec3 h = p - uHead.xyz; float hd = length(h), hf = dot(h.xz, vec2(sin(uHead.w), -cos(uHead.w))) / max(hd, .01); vec3 c = s * uLampCol; if (hf > .5 && hd < 42.) c += vec3(1., .96, .88) * smoothstep(.72, .985, hf) * (1. - smoothstep(.1, 1.6, h.y)) * 13. / (5. + hd * hd * .42) * (.35 + .65 * max(dot(n, -h) / max(hd, .01), 0.)); return c; }
vec3 haze(vec3 c, vec3 p) { vec3 v = p - uEye; float d = length(v); v /= max(d, .001); float h = exp(-max(p.y, 0.) * .006), f = 1. - exp(-pow(d * .00062 * (.45 + .65 * h), 1.08)); if (uMist > .003) f = 1. - (1. - f) * exp(-d * uMist * .0085 * (.16 + .84 * exp(-max((p.y + uEye.y) * .5 - 5., 0.) * .034))); /* mist lies low */ float s = pow(max(dot(v, uSun), 0.), 6.); return mix(c, mix(uFogCol2, uFogSun, s * .75), clamp(f, 0., .97)); }`,ll=`
uniform samplerCube tSt0, tSt1, tIrr; uniform vec4 uSt0, uSt1; uniform float uStMix, uStOn, uStG, uProbe;
float stNear(vec3 p) { return uStOn * (1. - smoothstep(34., 56., distance(p, uSt1.xyz))); }
float stLod(float r) { return clamp(7.6 + 2. * log2(max(r, .04)), 0., 8.); }
vec3 stOne(samplerCube t, vec3 o, vec3 R, float lod) { float b = dot(o, R), q = b * b - dot(o, o), r = 1. / max(textureLod(t, R, 3.).a, .003); vec3 d = o + R * (sqrt(max(q + r * r, 0.)) - b); r = 1. / max(textureLod(t, d, 1.).a, .003); d = o + R * (sqrt(max(q + r * r, 0.)) - b); return textureLod(t, d, max(lod, 3.2 - 3.2 * smoothstep(-.42, .0, d.y / length(d)))).rgb; } // the ground is only a soft tone in a mirror
vec3 stMirror(vec3 p, vec3 R, float lod) { vec3 c = stOne(tSt1, p - uSt1.xyz, R, lod); if (uStMix < .995) c = mix(stOne(tSt0, p - uSt0.xyz, R, lod), c, uStMix); return c; }
vec3 stSoft(vec3 p, vec3 R, float lod) { vec3 o = p - uSt1.xyz; o *= min(1., 9. / max(length(o), .1)); float b = dot(o, R); vec3 d = o + R * (sqrt(max(b * b - dot(o, o) + 170., 0.)) - b), c = textureLod(tSt1, d, lod).rgb; if (uStMix < .995) c = mix(textureLod(tSt0, d, lod).rgb, c, uStMix); return c; }`,ul=`
#ifdef STREET
vec3 shadeLight(vec3 sky, vec3 n, vec3 p, out float open) { vec4 e = texture(tIrr, n); float h = smoothstep(5., 26., p.y - uStG) * .75; open = mix(.6, mix(e.a, 1., h), uStOn); return mix(sky * .7, max(mix(e.rgb, max(sky, e.rgb), h), sky * .52), uStOn); } // never less than some open sky: the picture is taken at the rider, and a tree over him does not darken the whole street
#else
vec3 shadeLight(vec3 sky, vec3 n, vec3 p, out float open) { float h = smoothstep(3., 24., p.y - uStG); open = mix(.6, 1., h); return sky * mix(1., 1.12, h); }
#endif`,dl=`
#ifndef OWN_SHADE
{ float o_; vec3 wn_ = inverseTransformDirection(normal, viewMatrix); irradiance = shadeLight(irradiance, wn_, vWp, o_); radiance *= o_;
  #if defined(STREET) && defined(GLOSS)
    { float r_ = material.roughness; radiance = mix(radiance, stSoft(vWp, normalize(mix(reflect(normalize(vWp - uEye), wn_), wn_, r_ * r_ * r_ * r_)), stLod(r_)), uStOn); } // stone underfoot picks up the bright end of the street
  #endif
}
#endif
`;function fl(e,t,n=``){let r=e.onBeforeCompile;return e.customProgramCacheKey,e.fog=!1,e.onBeforeCompile=(n,i)=>{r?.call(e,n,i);for(let e of[`uTime`,`uNight`,`uLamps`,`uLampCol`,`uEye`,`uSun`,`uFogCol2`,`uFogSun`,`uMist`,`uHead`,`tNoise`,`uStG`,...sl.street?[`tSt0`,`tSt1`,`tIrr`,`uSt0`,`uSt1`,`uStMix`,`uStOn`,`uProbe`]:[]])n.uniforms[e]=ol[e];n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 q_ = vec4(transformed, 1.); 
      #ifdef USE_INSTANCING
        q_ = instanceMatrix * q_;
      #endif
      vWp = (modelMatrix * q_).xyz; }`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,(sl.street?`#define STREET
`:``)+`#include <common>
varying vec3 vWp;`+cl+(sl.street?ll:`uniform float uStG;`)+ul).replace(`#include <lights_fragment_end>`,dl+`#include <lights_fragment_end>`).replace(`#include <opaque_fragment>`,`if (uNight > .02) { vec3 wn_ = inverseTransformDirection(normal, viewMatrix); outgoingLight += diffuseColor.rgb * lampLight(vWp, wn_) * uNight; }
#include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = haze(gl_FragColor.rgb, vWp);
      #ifdef STREET
        if (uProbe > .5) gl_FragColor.a = 1. / max(length(vWp - uEye), .3);
      #endif
      #include <tonemapping_fragment>`),t?.(n)},e.customProgramCacheKey=()=>`w`+n,e}var pl=(e={},t,n=`p`)=>fl(new hn({vertexColors:!0,roughness:.72,metalness:.05,...e}),t,n),ml=`varying vec2 vUv; uniform samplerCube tSrc; uniform vec3 uX, uY, uZ; uniform float uSkyK, uSat, uTurn;
void main() { vec3 n = normalize(uZ + uX * (vUv.x * 2. - 1.) + uY * (vUv.y * 2. - 1.)), t = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.))), b = cross(n, t); vec4 s = vec4(0.);
  for (int i = 0; i < 72; i++) { float r2 = (float(i) + .5) / 72., a = float(i) * 2.39996323 + uTurn, r = sqrt(r2); vec4 c = textureLod(tSrc, t * cos(a) * r + b * sin(a) * r + n * sqrt(1. - r2), 3.); float sky = 1. - smoothstep(.002, .018, c.a); c.rgb = min(c.rgb, 9.); c.rgb = mix(mix(vec3(dot(c.rgb, vec3(.25, .6, .15))), c.rgb, .62), mix(vec3(dot(c.rgb, vec3(.25, .6, .15))), c.rgb, uSat) * uSkyK, sky); s += vec4(c.rgb, sky); }
  gl_FragColor = vec4(s.rgb / 72. * 3.14159265, s.a / 72.); gl_FragColor.a = clamp(gl_FragColor.a, 0., 1.); }`,hl=class{constructor(t,n,{size:r=256}={}){this.r=t,this.scene=n;let i=(t,n)=>new En(t,{type:e,format:me,generateMipmaps:n,minFilter:n?Et:ct,magFilter:ct,depthBuffer:n});this.c=[i(r,!0),i(r,!0)],this.irr=[i(8,!1),i(8,!1)],this.cc=new D(.35,700,this.c[0]),this.cc.layers.set(2),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),this.cc.updateMatrixWorld(!0),this.now=0,this.face=-1,this.fade=1,this.wait=0,this.at=new z(1e9,0,0),this.pos=new z,this.hour=-9,this.ready=!1,this.jump=this.quick=0,this.trees=new Map,this.k=0,this.f=0,this.m=new ne({vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:ml,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,blending:5,blendSrc:213,blendDst:214,blendSrcAlpha:213,blendDstAlpha:214,blendAlpha:1,uniforms:{tSrc:{value:null},uX:{value:new z},uY:{value:new z},uZ:{value:new z},uSkyK:{value:1},uSat:{value:.36},uTurn:{value:0}}}),this.q=new bn(new re(2,2),this.m),this.q.frustumCulled=!1,this.s=new ee,this.s.add(this.q),this.cam=new le,ol.tSt0.value=ol.tSt1.value=this.c[0].texture,ol.tIrr.value=this.irr[0].texture}extras(e){!this.lamps&&e.gg&&(this.lamps=new h(e.gg,new ne({uniforms:{uNight:ol.uNight,uCol:ol.uLampCol},vertexShader:`void main() { vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = clamp(70. / max(-p.z, .1), 1.5, 14.); }`,fragmentShader:`uniform vec3 uCol; uniform float uNight; void main() { float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; gl_FragColor = vec4(uCol * (6. + 12. * smoothstep(0., .6, 1. - d)) * uNight, .05); }`})),this.lamps.frustumCulled=!1,this.lamps.layers.set(2),this.scene.add(this.lamps)),this.lamps&&(this.lamps.visible=ol.uNight.value>.05);let t=e.real;if(t?.t&&t.R?.trees)for(let[e,n]of Object.entries(t.t))for(let r of[0,1]){let i=t.R.trees[e]?.far?.[r],a=n.mid?.[r],o=i?.material?.userData?.u?.uFade;if(!i||!a?.mx||!o)continue;let s=this.trees.get(e+r);s||(s=new rn(i.geometry,i.material,1),s.frustumCulled=!1,s.layers.set(2),s.matrixAutoUpdate=!1,s.userData.u=o,this.trees.set(e+r,s),this.scene.add(s)),s.instanceMatrix=a.mx,s.count=a.n,s.visible=a.n>0}}shoot(e){let t=this.r,n=this.c[1-this.now],r=n.texture,i=t.shadowMap.autoUpdate,a=this.scene.matrixWorldAutoUpdate,o=ol.uEye.value,s=o.x,c=o.y,l=o.z,u=[];e===0&&(this.cc.position.copy(this.pos),this.cc.updateMatrixWorld(!0),this.at.copy(this.pos));for(let e of this.trees.values())u.push(e.userData.u.value.clone()),e.userData.u.value.set(-2,-1,1e7,1e7+1);o.copy(this.at),ol.uProbe.value=1,ol.tSt0.value=ol.tSt1.value=this.c[this.now].texture,r.mipmapsAutoUpdate=e===5,t.shadowMap.autoUpdate=!1,this.scene.matrixWorldAutoUpdate=!1,t.setRenderTarget(n,e),t.render(this.scene,this.cc.children[e]),t.setRenderTarget(null),t.shadowMap.autoUpdate=i,this.scene.matrixWorldAutoUpdate=a,ol.uProbe.value=0,o.set(s,c,l);let d=0;for(let e of this.trees.values())e.userData.u.value.copy(u[d++])}soak(e,t,n=this.now){let r=this.r,i=this.m.uniforms,a=gl[e];i.tSrc.value=this.c[n].texture,i.uX.value.set(...a[0]),i.uY.value.set(...a[1]),i.uZ.value.set(...a[2]),i.uSkyK.value=(this.skyK??1.4)+3.4*ol.uNight.value,i.uTurn.value=this.k*1.7,this.m.blendAlpha=t,r.setRenderTarget(this.irr[0],e);let o=r.autoClear;r.autoClear=!1,r.render(this.s,this.cam),r.autoClear=o,r.setRenderTarget(null)}all(e,t,n){this.pos.copy(e);for(let e=0;e<2;e++){for(let e=0;e<6;e++)this.shoot(e);this.now=1-this.now;for(let e=0;e<6;e++)this.soak(e,1);ol.uStOn.value=1,ol.uStG.value=t,this.place(1)}this.hour=n,this.face=-1,this.fade=1,this.wait=0,this.ready=!0}place(e){let t=ol.uSt1.value,n=ol.uSt0.value;e?n.copy(this.at):n.copy(t),t.copy(this.at),ol.tSt0.value=e?this.c[this.now].texture:this.c[1-this.now].texture,ol.tSt1.value=this.c[this.now].texture,ol.uStMix.value=+!!e}step(e,t,n,r,i){if(!this.ready)return;let a=this.at.distanceTo(e);if(a>40)return this.extras(i),this.all(e,t,n);ol.uStG.value+=(t-ol.uStG.value)*Math.min(1,r*2),this.f++,this.face>=0?this.f%2==0?(this.face===0&&this.extras(i),this.shoot(this.face++),this.face===6&&(this.face=-1,this.now=1-this.now,this.fade=0,this.place(!1),this.jump&&(this.jump--,this.quick=14,this.wait=9))):this.soak(this.k++%6,.16,this.now):(this.fade<1?(this.fade=Math.min(1,this.fade+r/.28),ol.uStMix.value=this.fade*this.fade*(3-2*this.fade),this.fade===1&&(ol.tSt0.value=ol.tSt1.value,ol.uSt0.value.copy(ol.uSt1.value))):(a>.5||Math.abs(n-this.hour)>.01||(this.wait+=r)>1.5)&&(Math.abs(n-this.hour)>.06&&(this.jump=3),this.wait=0,this.hour=n,this.pos.copy(e),this.face=0),this.soak(this.k++%6,this.quick>0?(this.quick--,.85):.16))}},gl=[[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]],_l=e=>e>>>0;function vl(e,t,n){let r=_l(Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x85ebca77));return r=_l(Math.imul(r^r>>>13,0x4bf19f61)),r=_l(r^r>>>16),[(r&1023)/1023,(r>>>10&1023)/1023,(r>>>20&1023)/1023]}var yl=[4,3,4.3,4,4,3.7,4],bl=[3.1,2.6,3.2,3.3,3.3,2.9,3.1],xl=[3.25,2.78,3.66,3.3,3.3,3.1,3.25],Sl=(e,t)=>t>0?yl[e]+(t-1)*bl[e]:t*bl[e],Cl=(e,t,n)=>Math.min(Math.max(t+xl[e],n+(e===1?2.45:2.7)),n+5.2),wl=(e,t)=>t<-.9?Math.max(-4,Math.floor(t/bl[e])):0,Tl=[`#3a659f`,`#cf9b46`,`#8f918c`,`#7b3630`,`#4f7059`,`#3a659f`],El=e=>Math.min(5,Math.floor(e*6));function eu({T:e,style:t,kind:n,shop:r,stairs:i,bal:a,seed:o,rs:s,rs2:c,bay:l,lv:u,q:d,f,g:p}){r&&!f&&(p>.85||p<-1.9)&&(r=!1);let m=vl(d,f+40,o),h=e===1?(d+o)%2==0:(d+o)%3==0,g=n===1,_=p-Sl(e,f),v=.52,y=.75,b=2.45,x=.16,S=0,C=0,w=!1,T=!1;if(f<0){let t=bl[e];if(_>t-.9)return null;x=e===1?.11:e===5?.07:.13,v=.46,y=1,b=Math.min(2.3,t-.5);let n=_>-.8&&_<.55;if(g&&n&&h)w=!0,v=e===1?.46:.56,y=-9;else if(g&&n&&m[0]<.42)T=!0,v=Math.min(1.2,l*.4),y=-9;else if(m[1]<.2)return null;else if(_>y-.45&&(y=_+.4,v=.36,b-y<.4))return null;return{r:m,w:v,lo:y,hi:b,fw:x,rise:S,ox:C,door:w,gate:T}}t===2&&(v=l*.38,y=s>.6?.15:.85,b=2.35,x=0),t===3&&(v=.62,y=.6,b=2.6,x=.24),t===4&&(v=l*.36,y=.9,b=2.5,x=.1);let E=f>0&&t!==2&&t!==4&&(a===2||a===1&&f<2);if(E&&(y=.06),f||(v=.5,y=1.05,b=2.75,g&&h&&(w=!0,y=-9,v=.62),t===4&&!r&&(w=m[0]>.5,v=1.4,y=w?-9:1.2,b=3.1)),!g&&f&&(v=.45,y=1,b=2.2,x=m[0]>.5?.1:0,m[1]<.22))return null;if(g&&e===1){if(x=.11,C=(m[2]-.5)*Math.min(.55,l-1.65),!f){if(b=2.08,h)w=!0,y=-9,v=.46,b=2.12;else{if(w=!1,m[1]<.22)return null;v=.3+.14*m[2],y=1.12+.22*m[0]}}else if(v=.34+.16*m[2],y=.68+.28*m[0],b=1.86+.2*m[1],a===1&&f<2&&m[0]>.5)y=.06,v=.42;else if(m[1]<.13)return null}return g&&e===2&&(x=.17,f?(v=.54,b=2.55,y=f<2||f<3&&a===2?.06:.62,f===u-1&&u>3&&(v=.5,y=.7,b=1.95)):(v=.72,b=3.22,x=.2,w=m[0]>.3,y=w?-9:.7)),g&&e===3&&(x=.17,f?(v=.54,b=2.66,E||(y=.6)):(x=.2,b=2.95,v=w?.68:.55,w||(y=.85),S=c>.5?v*.8:0)),g&&e===4&&(x=.17,f?(v=.6,b=2.72,S=s>.68?.55:.24,E||(y=.62)):(b=3.05,v=.7,S=.42,w||(y=.85))),g&&e===5&&(x=.07,f?(v=l*.29,y=.95,b=2.32,d%3==o%3&&(y=.06,v=l*.36)):(b=2.4,v=Math.min(.95,l*.3),y=1.1,(w=h)?(y=-9,v=.78,b=2.55):m[0]>.72&&(T=!0,y=-9,v=1.25,b=2.5))),r&&!f&&(v=e===2?.92:l*.42,y=m[0]>.4&&p>-.7?-9:.45,b=e===1?2.36:e===2?3.22:2.75,x=.14,w=T=!1,C=S=0),!f&&!r&&(w||T)&&(w&&i&&p<-.45&&p>-1.9?y=0:p<-.8&&(w=T=!1,y=e===2?.7:1.05)),f&&g&&h&&_>-.5&&_<.5&&(w=!0,y=-9,S=0),(w||T)&&b-_<Math.min(1.95,b-.4)||!r&&!w&&!T&&y>-1&&_>y-.45&&(y=_+.7,b-S-y<.55)?null:{r:m,w:v,lo:y,hi:b,fw:x,rise:S,ox:C,door:w,gate:T}}var tu=`
const float GF_[7] = float[7](4., 3., 4.3, 4., 4., 3.7, 4.), FH_[7] = float[7](3.1, 2.6, 3.2, 3.3, 3.3, 2.9, 3.1);
bool opening(int T, int style, bool one, bool shop, bool stairs, int bal, float seed, float rs, float rs2, float bay, float lv, float q, float f, float g, vec3 r, out vec4 o, out float fw, out float rise, out float ox, out bool door, out bool gate) {
  float w = .52, lo = .75, hi = 2.45; fw = .16; rise = 0.; ox = 0.; door = false; gate = false; o = vec4(0.); float sd = floor(seed + .5); bool pick = mod(q + sd, T == 1 ? 2. : 3.) < .5; float y = g - (f < -.5 ? f * FH_[T] : f > .5 ? GF_[T] + (f - 1.) * FH_[T] : 0.);
  if (f < -.5) { float fh = FH_[T]; if (y > fh - .9) return false; fw = T == 1 ? .11 : T == 5 ? .07 : .13; w = .46; lo = 1.; hi = min(2.3, fh - .5); bool flush = y > -.8 && y < .55;
    if (one && flush && pick) { door = true; w = T == 1 ? .46 : .56; lo = -9.; } else if (one && flush && r.x < .42) { gate = true; w = min(1.2, bay * .4); lo = -9.; } else if (r.y < .2) return false; else if (y > lo - .45) { lo = y + .4; w = .36; if (hi - lo < .4) return false; }
    o = vec4(-w, lo, w, hi); return true; }
  if (style == 2) { w = bay * .38; lo = rs > .6 ? .15 : .85; hi = 2.35; fw = 0.; } if (style == 3) { w = .62; lo = .6; hi = 2.6; fw = .24; } if (style == 4) { w = bay * .36; lo = .9; hi = 2.5; fw = .1; }
  bool up = f > .5, tall = up && style != 2 && style != 4 && (bal == 2 || (bal == 1 && f < 1.5)); if (tall) lo = .06;
  if (!up) { w = .5; lo = 1.05; hi = 2.75; if (one && pick) { door = true; lo = -9.; w = .62; } if (style == 4 && !shop) { door = r.x > .5; w = 1.4; lo = door ? -9. : 1.2; hi = 3.1; } }
  if (!one && up) { w = .45; lo = 1.; hi = 2.2; fw = r.x > .5 ? .1 : 0.; if (r.y < .22) return false; }
  if (one && T > 0) {
    if (T == 1) { fw = .11; ox = (r.z - .5) * min(.55, bay - 1.65); if (!up) { hi = 2.08; if (pick) { door = true; lo = -9.; w = .46; hi = 2.12; } else { door = false; if (r.y < .22) return false; w = .3 + .14 * r.z; lo = 1.12 + .22 * r.x; } } else { w = .34 + .16 * r.z; lo = .68 + .28 * r.x; hi = 1.86 + .2 * r.y; if (bal == 1 && f < 1.5 && r.x > .5) { lo = .06; w = .42; } else if (r.y < .13) return false; } }
    else if (T == 2) { fw = .17; if (!up) { w = .72; hi = 3.22; fw = .2; door = r.x > .3; lo = door ? -9. : .7; } else { w = .54; hi = 2.55; lo = f < 1.5 || (f < 2.5 && bal == 2) ? .06 : .62; if (abs(f - lv + 1.) < .5 && lv > 3.5) { w = .5; lo = .7; hi = 1.95; } } }
    else if (T == 3) { fw = .17; if (!up) { fw = .2; hi = 2.95; w = door ? .68 : .55; if (!door) lo = .85; rise = rs2 > .5 ? w * .8 : 0.; } else { w = .54; hi = 2.66; if (!tall) lo = .6; } }
    else if (T == 4) { fw = .17; if (!up) { hi = 3.05; w = .7; rise = .42; if (!door) lo = .85; } else { w = .6; hi = 2.72; rise = rs > .68 ? .55 : .24; if (!tall) lo = .62; } }
    else if (T == 5) { fw = .07; if (!up) { hi = 2.4; w = min(.95, bay * .3); lo = 1.1; door = pick; if (door) { lo = -9.; w = .78; hi = 2.55; } else if (r.x > .72) { gate = true; lo = -9.; w = 1.25; hi = 2.5; } } else { w = bay * .29; lo = .95; hi = 2.32; if (mod(q, 3.) == mod(sd, 3.)) { lo = .06; w = bay * .36; } } } }
  if (shop && !up) { w = T == 2 ? .92 : bay * .42; lo = r.x > .4 && g > -.7 ? -9. : .45; hi = T == 1 ? 2.36 : T == 2 ? 3.22 : 2.75; fw = .14; door = gate = false; rise = 0.; ox = 0.; }
  if (!up && !shop && (door || gate)) { if (door && stairs && g < -.45 && g > -1.9) lo = 0.; else if (g < -.8) { door = gate = false; lo = T == 2 ? .7 : 1.05; } }
  if (up && one && pick && y > -.5 && y < .5) { door = true; lo = -9.; rise = 0.; }
  if ((door || gate) && hi - y < min(1.95, hi - .4)) return false; if (!shop && !door && !gate && lo > -1. && y > lo - .45) { lo = y + .7; if (hi - rise - lo < .55) return false; }
  o = vec4(-w, lo, w, hi); return true; }`;function nu(e,t,n,r,i,a,o){return e!==4||o||t<3||n<3||i>24||r>.45?null:{q:n>>1,f0:1,f1:t>3?t-2:1,w:Math.min(a*.9,2.4),out:.58}}var ru=Uint8Array,iu=Uint16Array,au=Int32Array,ou=new ru([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),su=new ru([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cu=new ru([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),lu=function(e,t){for(var n=new iu(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new au(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},uu=lu(ou,2),du=uu.b,fu=uu.r;du[28]=258,fu[258]=28;var pu=lu(su,0),mu=pu.b;pu.r;for(var hu=new iu(32768),gu=0;gu<32768;++gu){var _u=(gu&43690)>>1|(gu&21845)<<1;_u=(_u&52428)>>2|(_u&13107)<<2,_u=(_u&61680)>>4|(_u&3855)<<4,hu[gu]=((_u&65280)>>8|(_u&255)<<8)>>1}for(var vu=(function(e,t,n){for(var r=e.length,i=0,a=new iu(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new iu(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new iu(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[hu[d]>>c]=l}else for(s=new iu(r),i=0;i<r;++i)e[i]&&(s[i]=hu[o[e[i]-1]++]>>15-e[i]);return s}),yu=new ru(288),gu=0;gu<144;++gu)yu[gu]=8;for(var gu=144;gu<256;++gu)yu[gu]=9;for(var gu=256;gu<280;++gu)yu[gu]=7;for(var gu=280;gu<288;++gu)yu[gu]=8;for(var bu=new ru(32),gu=0;gu<32;++gu)bu[gu]=5;var xu=vu(yu,9,1),Su=vu(bu,5,1),Cu=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},wu=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},Tu=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Eu=function(e){return(e+7)/8|0},ed=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new ru(e.subarray(t,n))},td=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],nd=function(e,t,n){var r=Error(t||td[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,nd),!n)throw r;return r},rd=function(e,t,n,r){var i=e.length,a=r?r.length:0,o=i*8,s=!n,c=t.i,l=s||c!=2,u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n;if(!i||u&&!p)return s?new ru(0):n.subarray(0,t.b||0);s&&(n=new ru(i*3));var _=function(e){var t=n.length;if(e>t){var r=new ru(Math.max(t*2,e));r.set(n),n=r}};do{if(!p){u=wu(e,d,1);var v=wu(e,d+1,3);if(d+=3,!v){var y=Eu(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&nd(0);break}l&&_(f+b),n.set(e.subarray(y,Math.min(x,y+n.length-f)),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=xu,m=Su,h=9,g=5;else if(v==2){var S=wu(e,d,31)+257,C=wu(e,d+10,15)+4,w=S+wu(e,d+5,31)+1;d+=14;for(var T=new ru(w),E=new ru(19),D=0;D<C;++D)E[cu[D]]=wu(e,d+D*3,7);d+=C*3;for(var O=Cu(E),k=(1<<O)-1,A=vu(E,O,1),D=0;D<w;){var ee=A[wu(e,d,k)];d+=ee&15;var y=ee>>4;if(y<16)T[D++]=y;else{var j=0,te=0;for(y==16?(te=3+wu(e,d,3),d+=2,j=T[D-1]):y==17?(te=3+wu(e,d,7),d+=3):y==18&&(te=11+wu(e,d,127),d+=7);te--;)T[D++]=j}}var M=T.subarray(0,S),ne=T.subarray(S);h=Cu(M),g=Cu(ne),p=vu(M,h,1),m=vu(ne,g,1)}else nd(1);if(d>o){c&&nd(0);break}}l&&_(f+131072);for(var re=(1<<h)-1,ie=(1<<g)-1,ae=d;;ae=d){var j=p[Tu(e,d)&re],oe=j>>4;if((d+=j&15)>o){c&&nd(0);break}if(j||nd(2),oe<256)n[f++]=oe;else if(oe==256){ae=d,p=null;break}else{var N=oe-254;if(oe>264){var D=oe-257,se=ou[D];N=wu(e,d,(1<<se)-1)+du[D],d+=se}var ce=m[Tu(e,d)&ie],le=ce>>4;ce||nd(3),d+=ce&15;var ne=mu[le];if(le>3){var se=su[le];ne+=Tu(e,d)&(1<<se)-1,d+=se}if(d>o){c&&nd(0);break}l&&_(f+131072);var ue=f+N;if(f<ne){var de=a-ne,fe=Math.min(ne,ue);for(de+f<0&&nd(3);f<fe;++f)n[f]=r[de+f]}for(;f<ue;++f)n[f]=n[f-ne]}}t.l=p,t.p=ae,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u&&(l||f<n.length));return f!=n.length&&s?ed(n,0,f):n.subarray(0,f)},id=new ru(0),ad=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&nd(6,`invalid zlib data`),(e[1]>>5&1)==+!t&&nd(6,`invalid zlib data: `+(e[1]&32?`need`:`unexpected`)+` dictionary`),(e[1]>>3&4)+2},od=typeof TextDecoder<`u`&&new TextDecoder;try{od.decode(id,{stream:!0})}catch{}var sd=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),cd={i16:Int16Array,i8:Int8Array,u8:Uint8Array,u16:Uint16Array,u32:Uint32Array};async function ld(e,t){await sd.ready;let n=function(e,t){return rd(e.subarray(ad(e,t),-4),{i:2},t,t)}(e),r=new DataView(n.buffer,n.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=4+r,o={};for(let[e,r]of Object.entries(i.buffers)){if(t&&!t.includes(e))continue;let i=n.subarray(a+r.off,a+r.off+r.len),s=cd[r.t];if(r.k===`raw`){o[e]=new s(i.slice().buffer);continue}let c=new Uint8Array(r.n*r.s);r.k===`v`?sd.decodeVertexBuffer(c,r.n,r.s,i):sd.decodeIndexBuffer(c,r.n,r.s,i),o[e]=new s(c.buffer)}return{...i.data,buf:o}}var ud=[0,3.58,0],dd=[0,.33,-.58],fd=[[-.72,.05,-Math.PI/2-.1],[.7,-.12,Math.PI/2-.2]],pd=[[0,.82,0],[0,-.82,Math.PI],[-.82,0,-Math.PI/2],[.82,0,Math.PI/2]],md=`#353b3c`,hd=`#9aa1a4`,gd=`#d8d0bf`,_d=`#fff0c2`,vd=e=>new z(e[0],e[1],e[2]),yd=(e,t=1)=>new n(e).multiplyScalar(t);function bd(...e){let t=Ct(...e),n=t.attributes.position,r=[],i=new z,a=new z,s=new z;for(let e=0;e<n.count;e+=3)i.fromBufferAttribute(n,e),a.fromBufferAttribute(n,e+1).sub(i),s.fromBufferAttribute(n,e+2).sub(i),!([0,1,2].every(t=>Math.abs(n.getY(e+t))<.001)&&a.clone().cross(s).y<0)&&a.cross(s).lengthSq()>1e-14&&r.push(e,e+1,e+2);let c=new o;for(let e of[`position`,`normal`,`color`]){let n=t.attributes[e].array,i=new Float32Array(r.length*3);r.forEach((e,t)=>{i[t*3]=n[e*3],i[t*3+1]=n[e*3+1],i[t*3+2]=n[e*3+2]}),c.setAttribute(e,new N(i,3))}return c.computeBoundingBox(),c.computeBoundingSphere(),c}var xd=e=>(e.deleteAttribute(`normal`),e.computeVertexNormals(),e);function V(e,t,n=!1,r=null){let i=[],a=[],s=(n,o,s)=>{for(let c of[n,o,s]){i.push(...e[c]);let n=r?r[c]:yd(t);a.push(n.r,n.g,n.b)}};for(let t=1;t<e.length-1;t++)s(0,t,t+1),n&&s(0,t+1,t);let c=new o;return c.setAttribute(`position`,new N(new Float32Array(i),3)),c.computeVertexNormals(),c.setAttribute(`color`,new N(new Float32Array(a),3)),c}function Sd(e,t,n,r=4,i=!1){let a=e.map(vd),s=a.length,c=typeof t==`function`?t:()=>t,l=[],u=null;for(let e=0;e<s;e++){let t=a[i?(e-1+s)%s:Math.max(0,e-1)],n=a[i?(e+1)%s:Math.min(s-1,e+1)].clone().sub(t).normalize();u||=Math.abs(n.y)>.7?new z(1,0,0):new z(0,1,0),u=u.clone().addScaledVector(n,-u.dot(n)).normalize();let o=u.clone().cross(n),d=c(e/(s-1));l.push(Array.from({length:r},(t,n)=>{let i=(n+.5)/r*Math.PI*2,s=u.clone().multiplyScalar(Math.cos(i)).addScaledVector(o,Math.sin(i));return[a[e].clone().addScaledVector(s,d),s]}))}let d=[],f=[],p=e=>{d.push(...e[0].toArray()),f.push(...e[1].toArray())};for(let e=0;e<(i?s:s-1);e++)for(let t=0;t<r;t++){let n=(t+1)%r,i=l[e],a=l[(e+1)%s];[i[t],a[t],a[n],i[t],a[n],i[n]].forEach(p)}let m=new o;return m.setAttribute(`position`,new N(new Float32Array(d),3)),m.setAttribute(`normal`,new N(new Float32Array(f),3)),vt(m,n)}var Cd=(e,t,n,r,i=4)=>Sd([e,t],n,r,i),wd=(e,t,n=0,r=0,i=0)=>an(xd(we(e.map(e=>[e[0]*Math.SQRT2,e[1]]),t,4)),n,r,i,[0,Math.PI/4,0]),Td=(e,t,n,r=10,i=0,a=0)=>V(Array.from({length:r},(n,o)=>{let s=-o/r*Math.PI*2;return[i+Math.cos(s)*e,t,a+Math.sin(s)*e]}),n);function Ed(e,t){let n=e.attributes.position,r=e.attributes.color;for(let e=0;e<n.count;e++){let i=t(n.getY(e),n.getX(e),n.getZ(e));r.setXYZ(e,r.getX(e)*i,r.getY(e)*i,r.getZ(e)*i)}return e}function ef(e,t,n,r,i=()=>1){let a=.02,s=(t,n)=>{let r=vd(e(t+a,n)).sub(vd(e(t-a,n))),i=vd(e(t,n+a)).sub(vd(e(t,n-a)));return r.cross(i).normalize()},c=[],l=[],u=[],d=yd(r),f=(t,n,r)=>{c.push(...e(t,n));let a=s(t,n).multiplyScalar(r);l.push(a.x,a.y,a.z);let o=i(t,n);u.push(d.r*o,d.g*o,d.b*o)};for(let e=0;e<t;e++)for(let r=0;r<n;r++){let i=[e/t,r/n],a=[(e+1)/t,r/n],o=[(e+1)/t,(r+1)/n],s=[e/t,(r+1)/n];for(let e of[i,a,o,i,o,s])f(...e,1);for(let e of[i,o,a,i,s,o])f(...e,-1)}let p=new o;return[[`position`,c],[`normal`,l],[`color`,u]].forEach(([e,t])=>p.setAttribute(e,new N(new Float32Array(t),3))),p}function tf(e,t,n,r,i=1){let a=.115,o=.185,s=[];s.push(wd([[.045,0],[.13,.045]],e),wd([[a,.045],[o,.445]],_d));for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(Cd([t*a,.045,n*a],[t*o,.445,n*o],.012,e,3));return s.push(wd([[.19,.44],[.22,.455],[.205,.48],[.105,.585],[.07,.6],[.075,.655],[.02,.7]],e),we([[.012,.69],[.032,.735],[0,.8]],e,5)),an(bd(Ed(s[1],e=>L(.8,1.15,e/.5)),s[0],s.slice(2)),t,n,r,[0,0,0],i)}function nf(){let e=md,t=[R(.1,.52,.025,e,0,-.36,-.0125),Cd([0,0,0],[0,0,-.7],.017,e,4)],n=(e,t,n,r,i,a)=>Array.from({length:a+1},(o,s)=>{let c=s/a,l=r+i*c,u=n*(1-.72*c);return[0,t+Math.sin(l)*u,e+Math.cos(l)*u]});return t.push(Sd([[0,-.32,-.02],[0,-.3,-.16],[0,-.2,-.31],[0,-.07,-.4],...n(-.5,-.095,.1,.3,-4.4,5)],e=>.015-.006*e,e,3)),t.push(Sd(n(-.1,-.1,.085,1.2,4.2,3),.01,e,3),tf(e,0,.02,-.58,.98)),bd(t)}function rf(){let e=[`#8d4024`,`#7d3820`,`#984a2b`],t=[],n=1.75;for(let r=0;r<4;r++)t.push(R(n,.034,.098,e[r%3],0,.43+(r===0?-.008:0)-r*.006,-.2+r*.115,[r===0?-.12:0,0,0]));for(let r=0;r<3;r++)t.push(an(R(n,.098,.032,e[(r+1)%3]),0,.56+r*.125,.245+r*.036,[.28,0,0]));for(let e of[-1,1]){let r=e*(n/2-.16);t.push(Sd([[r,0,-.25],[r,.2,-.16],[r,.415,-.2]],.021,md,3),Sd([[r,0,.3],[r,.41,.19],[r,.9,.345]],.021,md,3),Cd([r,.405,-.24],[r,.39,.22],.02,md,3))}return bd(t)}function af(){let e=`#36694f`,t=[we([[.19,0],[.205,.1],[.235,.79]],e,10),we([[.262,.765],[.25,.86],[0,.93]],`#2a5441`,10)];return t.push(V([[-.11,.6,-.232],[-.11,.7,-.236],[.11,.7,-.236],[.11,.6,-.232]],`#0d1210`),V([[-.125,.705,-.232],[-.125,.73,-.285],[.125,.73,-.285],[.125,.705,-.232]],e,!0)),bd(Ed(t[0],e=>L(.7,1.05,e)),t.slice(1))}function of(){let e=[we([[.235,0],[.235,.1],[.2,.13]],`#2a1c1c`,10),we([[.2,.13],[.2,1.2],[.245,1.24],[.245,1.3],[.17,1.4],[0,1.45]],`#d8262f`,10)];return e.push(V([[-.085,1.04,-.2],[-.085,1.075,-.2],[.085,1.075,-.2],[.085,1.04,-.2]],`#160a0a`),V([[-.11,1.085,-.19],[-.1,1.07,-.245],[.1,1.07,-.245],[.11,1.085,-.19]],`#a01820`,!0)),e.push(V([[-.07,.76,-.202],[-.07,.94,-.202],[.07,.94,-.202],[.07,.76,-.202]],`#efe7d2`),V([[-.09,.34,-.2005],[-.09,.69,-.2005],[.09,.69,-.2005],[.09,.34,-.2005]],`#ab1a24`)),bd(Ed(e[1],e=>L(.82,1.08,e/1.4)),e[0],e.slice(2))}function sf(){return bd(Sd([[-.36,0,0],...Array.from({length:6},(e,t)=>{let n=Math.PI*t/5;return[-Math.cos(n)*.36,.52+Math.sin(n)*.28,0]}),[.36,0,0]],.025,hd,5),Td(.075,.008,hd,6,-.36),Td(.075,.008,hd,6,.36))}function cf(){let e=`#49524e`,t=`#262b2c`,n=[we([[.11,0],[.11,.3],[.055,.36],[.05,3.35]],e,6),R(.27,.86,.17,t,0,2.55,-.13),Cd([0,2.72,0],[0,2.72,-.1],.025,e,3),Cd([0,3.24,0],[0,3.24,-.1],.025,e,3)];return[[`#ff3a24`,3.27],[`#ffb021`,2.985],[`#2fe07a`,2.7]].forEach(([e,r],i)=>{let a=Array.from({length:8},(e,t)=>{let n=t/8*Math.PI*2;return[Math.cos(n)*.088,r+Math.sin(n)*.088,-.217]});n.push(V(a.slice().reverse(),yd(e,.16)));let o=[30,70,110,150].map(e=>[Math.cos(e/57.3)*.105,r+Math.sin(e/57.3)*.105]);for(let e=0;e<3;e++)n.push(V([[...o[e],-.215],[...o[e+1],-.215],[o[e+1][0],o[e+1][1]-.01,-.35],[o[e][0],o[e][1]-.01,-.35]],t,!0))}),n.push(R(.2,.2,.1,t,0,1,-.09),V([[-.05,1.05,-.142],[-.05,1.15,-.142],[.05,1.15,-.142],[.05,1.05,-.142]],`#e8b53a`)),bd(n)}function lf(){let e=`#4b5357`,t=[],n=3.9,r=1.35,i=2.45;t.push(an(R(4.2,.09,1.7000000000000002,`#d7dbd9`),0,i,-.08,[-.03,0,0]),R(4.22,.05,.04,`#e0a92e`,0,2.4200000000000004,-.675-.27));for(let i of[-1.95,0,n/2])t.push(an(Cd([0,0,0],[0,2.47,0],.042,e,4),i,0,r/2));for(let r of[-1.95,n/2])t.push(Cd([r,0,-.625],[r,i,-.625],.036,e,4));let a=(e,t,n,r)=>{let i=yd(`#7f9ca0`),a=yd(`#cfe2e6`),o=(n,r)=>[L(e[0],t[0],n),r,L(e[1],t[1],n)],s=(n,r,i)=>{let a=o(n,r),s=[t[1]-e[1],e[0]-t[0]],c=Math.hypot(...s);return[a[0]+s[0]/c*i,a[1],a[2]+s[1]/c*i]},c=[V([o(0,n),o(0,r),o(1,r),o(1,n)],null,!0,[i,a,a,i])];for(let e of[.004,-.004]){let t=[s(.25,n,e),s(.62,r,e),s(.8,r,e),s(.43,n,e)];c.push(V(+e>0?t.slice().reverse():t,`#e2eef0`))}return c};t.push(a([-1.9,r/2],[-.05,r/2],.25,2.2),a([.05,r/2],[n/2-.05,r/2],.25,2.2),a([n/2,-.555],[n/2,r/2-.06],.25,2.2)),t.push(R(.14,1.95,1.1500000000000001,e,-1.95,.25,.02));for(let e of[-1,1]){let n=-1.95+e*.072,i=-.675+.2,a=r/2-.16,o=(t,r,o)=>{let s=[[n,t,i],[n,r,i],[n,r,a],[n,t,a]];return V(e>0?s:s.reverse(),o)};t.push(o(.36,1,`#e6b84a`),o(1,1.6,`#d8684a`),o(1.6,2.1,`#2f7f8f`))}for(let e=0;e<3;e++)t.push(R(2.3,.03,.1,`#8d4a2b`,.25,.46,r/2-.42+e*.12));for(let n of[-.7,1.2])t.push(Cd([n,0,r/2-.3],[n,.46,r/2-.3],.03,e,4));return bd(t)}function uf(e,t){let n=.255,r=[],i=[[-.265,0,-.23],[-.255,.62,-.2],[-.255,.685,-.1],[-.255,.7,.12],[-.17,.775,.245],[.17,.775,.245],[n,.7,.12],[n,.685,-.1],[n,.62,-.2],[.265,0,-.23]];r.push(Sd(i,.0135,e,3));for(let t of[-1,1])r.push(Cd([t*.245,.7,.13],[t*.265,0,.24],.0135,e,3));return r.push(wd([[.215,.425],[.225,.452],[0,.44]],t,0,0,-.01)),r.push(ef((e,t)=>{let n=L(-.95,.95,e);return[Math.sin(n)*.245,L(.53,.8,t)+(t>.5?.02*Math.cos(n):0),.035+Math.cos(n)*.2+t*.035]},3,1,t)),bd(r)}var df=(e,t,n)=>[Td(.062,t+.006,`#f3f0e8`,6,e,n),we([[.022,.006],[.036,.055]],`#f7f4ec`,5,e,t,n),Td(.031,t+.046,`#3b2114`,5,e,n)];function ff(e,t,n,r){return[we([[0,t-.028],[e-.01,t-.028],[e,t-.014],[e-.006,t],[0,t]],n,12),Sd([[0,.03,0],[0,t-.02,0]],.026,r,5),...[0,1,2].map(e=>{let t=e*2.094+.4;return Sd([[0,.1,0],[Math.cos(t)*.16,.07,Math.sin(t)*.16],[Math.cos(t)*.27,.012,Math.sin(t)*.27]],.018,r,3)})]}var pf=(e,t,n)=>e.map(([e,r,i])=>an(uf(t,n),e,0,r,[0,i,0]));function mf(e=`#b9bfc0`){return bd(ff(.33,.72,`#e9e4da`,md),df(-.13,.72,.03),df(.12,.72,-.06),R(.075,.1,.05,`#c9382f`,.02,.72,.16),pf(fd,`#a7adaf`,e))}function hf(e=`#efe6d2`){let t=[ff(.42,.72,`#e9e4da`,md),df(-.2,.72,.1),df(.18,.72,.14),Cd([0,.02,0],[0,2.66,0],.022,`#cfc8b8`,5),pf(pd,`#8c9496`,`#a9342e`)],n=1.42,r=[yd(e),yd(e,.86)],i=(e,t,n)=>[Math.cos((e+.5)/8*6.2832)*t,n,Math.sin((e+.5)/8*6.2832)*t];for(let a=0;a<8;a++){let o=i(a,n,2.16),s=i(a+1,n,2.16),c=[0,2.64,0],l=r[a%2];t.push(V([o,c,s],null,!1,[l,l,l]),V([o,s,[0,2.6,0]],yd(e,.55))),t.push(V([o,s,i(a+1,n,1.99),i(a,n,1.99)],yd(l,.95),!0))}return t.push(we([[.24,0],[.24,.06],[.05,.09]],`#8f8b84`,6)),bd(t)}function gf(e=`green`){let t=e===`green`?`#1f4a3a`:e===`pink`?`#d59a93`:e,n=e===`green`?`#2f6650`:yd(t,1.22),r=1.35,i=[],a=(e,t)=>xd(we(e,t,8).rotateY(Math.PI/8)),o=Math.cos(Math.PI/8),s=r*Math.sin(Math.PI/8),c=(e,t)=>t.flat(1/0).map(t=>t.rotateY(e*Math.PI/4)),l=[0,2,6];i.push(a([[1.62,0],[1.62,.12],[1.45,.14],[1.42,.24],[r,.27],[r,1]],t),a([[r,.98],[1.6,1.01],[1.62,1.06],[1.6,1.08],[1,1.08]],`#e7dcc6`)),i.push(a([[1.33,2.32],[1.3900000000000001,2.36],[1.3900000000000001,2.6],[1.52,2.72],[1.6,2.74],[1.6,2.8]],t)),i.push(a([[1.6,2.79],[1.66,2.78]],n),Ed(a([[1.66,2.78],[1.36,2.88],[1.12,3.04],[.98,3.24],[.8,3.42],[.52,3.55],[.26,3.62]],t),e=>L(.9,1.35,(e-2.8)/.8))),i.push(we([[.25,3.6],[.25,3.76],[.31,3.8],[.12,3.92],[.055,3.97],[.1,4.06],[.05,4.15],[.018,4.2],[0,4.52]],`#c9a24a`,8));for(let a=0;a<8;a++){let u=-1.35*o,d=(a+.5)*Math.PI/4,f=(e,t)=>[Math.sin(d)*e,t,Math.cos(d)*e],p=[];i.push(Sd([f(r,1.06),f(r,2.34)],.052,n,4),Sd([f(r,2.16),f(1.3800000000000001,2.34)],.078,n,4)),i.push(Sd([[1.66,2.79],[1.13,3.05],[.81,3.43],[.27,3.63]].map(([e,t])=>f(e,t)),.026,n,3));let m=[[-s+.1,.36],[-s+.1,.9],[s-.1,.9],[s-.1,.36]],h=[[-s+.16,.42],[-s+.16,.84],[s-.16,.84],[s-.16,.42]];for(let e=0;e<4;e++){let t=(e+1)%4;p.push(V([[...m[e],u-.022],[...m[t],u-.022],[...h[t],u-.004],[...h[e],u-.004]],n))}p.push(V(h.map(e=>[...e,u-.004]),yd(t,.8)));for(let e=0;e<5;e++){let t=1.57*Math.tan(Math.PI/8)*2,r=(e-2)*t/5;p.push(V([[r-t/10,2.8,-1.6*o],[r+t/10,2.8,-1.6*o],[r,2.62,-1.6*o]],n,!0))}if(l.includes(a)){p.push(V([[-s,2.33,u],[s,2.33,u],[s,2.24,u],[-s,2.24,u]],n,!0));let t=2.3,r=1.98,i=u-.95,a=s+.05;for(let n=0;n<6;n++){let o=L(-a,a,n/6),s=L(-a,a,(n+1)/6),c=n%2?e===`green`?`#2f6b52`:`#c97f78`:`#f3ead8`;p.push(V([[o,t,u],[s,t,u],[s,r,i],[o,r,i]],c),V([[o,r,i],[s,r,i],[s,1.8699999999999999,i],[(o+s)/2,1.82,i],[o,1.8699999999999999,i]],c))}p.push(V([[-a,2.29,u],[-a,1.97,i],[a,1.97,i],[a,2.29,u]],`#b3aa98`),V([[-a,r,i+.004],[-a,1.8699999999999999,i+.004],[a,1.8699999999999999,i+.004],[a,r,i+.004]],`#b3aa98`));for(let e of[-1,1])p.push(V([[e*a,t,u],[e*a,r,i],[e*a,1.8699999999999999,i]],`#e2d8c4`,!0))}else{p.push(V([[-s,1.08,u+.02],[-s,2.33,u+.02],[s,2.33,u+.02],[s,1.08,u+.02]],null,!1,[yd(`#33484a`),yd(`#8fb0b4`),yd(`#a9c6c8`),yd(`#46605f`)]));for(let[e,t,r,i]of[[-s,s,1.92,1.97],[-.02,.02,1.08,2.33],[-s,s,1.08,1.13]])p.push(V([[e,r,u],[e,i,u],[t,i,u],[t,r,u]],n))}i.push(c(a,p))}i.push(a([[.62,1.08],[.62,2.4]],`#7a5234`),V(Array.from({length:8},(e,t)=>{let n=(t+.5)*Math.PI/4;return[Math.cos(n)*1.3,2.33,Math.sin(n)*1.3]}),`#d8b98a`));let u=dt(3),d=[`#3f7a4a`,`#b5472f`,`#d9a441`,`#e9e2cf`,`#7d3a5a`,`#3d6f8f`];for(let e of l){let t=[];for(let n of[1.45,1.85]){t.push(V([[-.26,n,-.58],[.26,n,-.58],[.26,n,-.74],[-.26,n,-.74]].reverse(),`#caa877`),V([[-.26,n,-.74],[.26,n,-.74],[.26,n-.03,-.74],[-.26,n-.03,-.74]],`#a07a4c`));for(let r=0;r<5-!!e;r++)t.push(an(we([[.034,0],[.034,.16],[.011,.25]],d[Math.floor(u()*6)],3),-.21+r*.105,n,-.67))}t.push(df(.28,1.08,-1.38)),i.push(c(e,t))}return bd(i)}function _f(){let e=gd,t=[];t.push(Ed(we([[3.25,0],[3.25,.12],[3.02,.16],[2.92,.26],[2.9,.46],[3.02,.54],[3.05,.62],[2.98,.66],[2.72,.66],[2.68,.6],[2.68,.4]],e,22),e=>L(.78,1.05,e/.66)));let n=we([[.6,0],[1.42,0],[2.69,0]].reverse(),`#5f9aa6`,24,0,.5,0);Ed(n,(e,t,n)=>Math.hypot(t,n)<1.6?1.75:.92),t.push(n),t.push(Ed(we([[.72,.4],[.72,.72],[.6,.78],[.34,.9],[.26,1.15],[.3,1.42],[.4,1.52],[.95,1.72],[1.12,1.86],[1.1,1.92],[1.02,1.9]],e,14),e=>L(.8,1.05,e/1.9))),t.push(we([[1.04,1.875],[.1,1.885]],`#7fb4bd`,14)),t.push(we([[.17,1.86],[.13,2.05],[.1,2.3],[.15,2.38],[.4,2.5],[.46,2.58],[.4,2.57],[.07,2.56]],e,9),we([[.07,2.55],[.1,2.68],[.05,2.8],[0,2.9]],e,7));let r=(e,t,n,r,i,a,o)=>{let s=e=>[L(t,r,Math.sqrt(e)),L(n,i,e*e*.85+e*.15)],c=[];for(let t=0;t<o;t++){let[n,r]=s(t/o),[i,l]=s((t+1)/o),u=a*(1-.7*t/o),d=a*(1-.7*(t+1)/o),f=(t,n,r)=>[Math.cos(e)*t-Math.sin(e)*r,n,Math.sin(e)*t+Math.cos(e)*r];c.push(V([f(n,r,-u),f(n,r,u),f(i,l,d),f(i,l,-d)],null,!0,[t,t,t+1,t+1].map(e=>yd(`#e6f1f4`,L(1.05,1.45,e/o)))))}return c};for(let e=0;e<17;e++)t.push(r((e+.5)/17*6.2832,1.1,1.93,1.6+e%3*.05,.505,.045,2));for(let e=0;e<6;e++)t.push(r(e/6*6.2832,.45,2.585,.8,1.885,.03,2));return bd(t)}function vf(e=2.4){let t=e/2,n=-.52,r=-1.2,i=.17,a=[],o=[yd(`#ffffff`),yd(`#ffffff`,.8)];for(let e=0;e<5;e++){let s=L(-t,t,e/5),c=L(-t,t,(e+1)/5),l=o[e%2],u=(s+c)/2;a.push(V([[s,0,0],[c,0,0],[c,n,r],[s,n,r]],l),V([[s,n,r],[c,n,r],[c,n-i*.72,r],[u,-.6900000000000001,r],[s,n-i*.72,r]],yd(l,.96)))}a.push(V([[-t,-.012,0],[-t,-.532,r],[t,-.532,r],[t,-.012,0]],yd(`#ffffff`,.55)),V([[-t,n,-1.194],[-t,n-i*.75,-1.194],[t,n-i*.75,-1.194],[t,n,-1.194]],yd(`#ffffff`,.6)));for(let e of[-1,1])a.push(V([[e*t,0,0],[e*t,n,r],[e*t,n-i*.72,r],[e*t,n-i*.72,r*.9]],yd(`#ffffff`,.82),!0));return bd(a)}function yf(e=1){let t=dt(e+11),n=[],r=-.45,i=e=>-.055*(1-(e/1.3)**2),a=e=>e[Math.floor(t()*e.length)];for(let e of[-1,1])n.push(Cd([e*1.3,0,0],[e*1.3,0,-.5],.012,md,3),Cd([e*1.3,-.22,0],[e*1.3,-.01,-.36],.009,md,3));n.push(Sd([-1.3,-.65,0,.65,1.3].map(e=>[e,i(e),r]),.0045,`#d9d6cc`,3));let o=[`#f6f3ea`,`#f3e6c8`,`#cfe0ea`,`#f2cfc6`,`#dfe8cf`],s=[`#c43d36`,`#2f6fa8`,`#e2a62e`,`#3f8f6b`,`#7a4f8f`,`#e07f4f`,`#f3efe6`,`#3f5f8a`],c=(e,t,n)=>(r,i)=>Math.sin(r*t+n+i*1.3)*e*(.25+i),l=(e,t)=>.86+.14*Math.cos(e*9+t*2),u=(e,n,a,o,s)=>u=>{let d=c(.045,7,t()*6),f=(t()-.5)*.05;return[ef((t,a)=>{let o=u+e*(1-t);return[o,i(o)-a*n-a*f*t,r+d(t,a)]},a,o,s,l)]},d=e=>n=>{let a=.42,o=.56,s=c(.03,5,t()*6),u=ef((e,t)=>{let c=n+.06+a*(1-e);return[c,i(c)-t*o*(1+.06*Math.sin(e*3.14)),r+s(e,t)]},3,2,e,l),d=i(n+.25)-o,f=i=>{let o=n+.06+(i>0?a:0),c=.03*t();return ef((e,t)=>{let n=i>0?1-e:e;return[o+i*(n*.06+t*.055)-i*.025*(1-n),d+.15-n*0-t*.27-(1-n)*.02,r+s(i>0?0:1,.8)+c*t+.006]},1,2,e,()=>.82)};return[u,f(-1),f(1)]},f=e=>n=>{let a=c(.03,4,t()*6),o=.36,s=ef((e,t)=>{let s=n+o*(1-e);return[s,i(s)-t*.26,r+a(e,t*.3)]},2,1,e,l),u=i(n+o/2)-.26,d=[t()*.05,t()*.05],f=t=>ef((e,i)=>{let s=(t?.5:0)+e*(.5-.06*i)+(t?.06*i:0);return[n+o*(1-s),u-i*.62,r+a(s,.3+i*.6)+d[t]*i]},1,3,e,(e,t)=>.84+.12*e-.05*t);return[s,f(0),f(1)]},p=e=>n=>[0,1].map(a=>{let o=n+a*.12,s=i(o),c=(t()-.5)*.04,l=[[o+.075,s,r],[o,s,r],[o+.004,s-.19,r+c],[o+.02,s-.235,r+c],[o+.135,s-.235,r+c],[o+.125,s-.185,r+c],[o+.075,s-.165,r+c]];return V([l[0],l[1],l[2],l[6]],e,!0,null).constructor&&bd(V([l[0],l[1],l[2],l[6]],e,!0),V([l[6],l[2],l[3],l[4],l[5]],yd(e,.9),!0))}),m={sheet:()=>[.72,32,u(.72,.78+.2*t(),4,2,a(o))],towel:()=>[.38,24,u(.38,.5+.15*t(),2,3,a(s))],shirt:()=>[.54,24,d(a(t()<.5?s:o))],trousers:()=>[.36,24,f(a([`#2f4a73`,`#3a3f48`,`#8a7a5c`,`#23303f`,`#5d7fa8`]))],socks:()=>[.26,20,p(a(s))]},h=null;for(let e=0;e<60&&!h;e++){let e=5+Math.floor(t()*3),n=[a([`sheet`,`sheet`,`towel`]),`shirt`,a([`trousers`,`towel`]),`socks`];for(;n.length<e;)n.push(a([`shirt`,`towel`,`trousers`,`socks`]));let r=n.reduce((e,t)=>e+{sheet:.72,towel:.38,shirt:.54,trousers:.36,socks:.26}[t],0);r<2.42&&r>1.95&&(h=[n,r])}let[g,_]=h??[[`towel`,`shirt`,`trousers`,`socks`,`towel`],1.92];for(let e=g.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[g[e],g[n]]=[g[n],g[e]]}let v=(2.5-_)/(g.length+1),y=-1.25+v;for(let e of g){let[t,,r]=m[e]();n.push(r(y)),y+=t+v}return bd(n)}function bf(e=1.5){let t=e/2,n=[],r=`#20282a`;n.push(R(e+.06,.06,.48,`#ddd5c4`,0,-.06,-.24),R(e-.02,.06,.42000000000000004,`#c9c0ad`,0,-.12,-.21000000000000002));for(let e of[-1,1])n.push(xf(e*(t-.22)));let i=[[-t,0],[-t,-.45],[t,-.45],[t,0]],a=e=>i.map(([t,n])=>[t,e,n]);for(let e=0;e<3;e++){let t=a(1),i=a(.09);n.push(Sd([t[e],t[e+1]],.022,r,3)),n.push(V([[...i[e]],[...i[e+1]],[i[e+1][0],.115,i[e+1][2]],[i[e][0],.115,i[e][2]]],r,!0))}let o=Math.max(6,Math.min(15,Math.round(e/.115))),s=(e,t,i)=>{let a=.011;n.push(V(i?[[e-a,.02,t],[e+a,.02,t],[e+a,1,t],[e-a,1,t]]:[[e,.02,t-a],[e,.02,t+a],[e,1,t+a],[e,1,t-a]],r,!0))};for(let e=0;e<o;e++)s(L(-t,t,(e+.5)/o),-.45,!0);for(let e of[-1,1]){for(let n=0;n<2;n++)s(e*t,-.45*(n+.6)/2.2,!1);n.push(Cd([e*t,0,-.45],[e*t,1.03,-.45],.016,r,3))}return bd(n)}function xf(e){let t=[[-.12,0],[-.12,-.34],[-.36,0]],n=n=>t.map(([t,r])=>[e+n*.055,t,r]),r=n(-1),i=n(1);return[V([r[0],r[1],r[2]].reverse(),`#cfc6b3`),V(i,`#cfc6b3`),V([r[1],i[1],i[2],r[2]].reverse(),`#b9b09d`)]}function Sf(e=8){let t=[],n=[`#e5352d`,`#f4b52a`,`#2f8f4e`,`#2f7cc4`,`#e85c9b`,`#f3efe4`,`#f07b28`],r=Math.min(.6,e*.055),i=t=>-r*(1-(2*t/e)**2),a=Math.max(8,Math.min(34,Math.round(e/.3))),o=e/a*.4,s=Math.min(.34,o*2.3),c=Array.from({length:7},(t,n)=>{let r=L(-e/2,e/2,n/6);return[r,i(r),0]});t.push(Sd(c,.006,`#e8e2d2`,3));for(let r=0;r<a;r++){let c=L(-e/2,e/2,(r+.5)/a),l=Math.sin(r*2.7)*.07,u=n[r%7],d=[c-o,i(c-o),0],f=[c+o,i(c+o),0],p=[c,i(c),0];r%2?t.push(V([d,[c,i(c)-s,l],f],u,!0)):t.push(V([d,[c-o*.8,i(c)-s*.9,l],p],u,!0),V([p,[c+o*.8,i(c)-s*.9,l],f],u,!0))}return bd(t)}var Cf=[`plane`,`nettle`,`jacaranda`,`palm`,`pine`,`cypress`,`olive`,`orange`],H=(e=0,t=0,n=0)=>new z(e,t,n),wf=H(0,1,0),Tf=e=>{let t=new n(e);return[t.r,t.g,t.b]},Ef=(e,t,n)=>[L(e[0],t[0],n),L(e[1],t[1],n),L(e[2],t[2],n)],ep=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],tp=1024,np=tp/2,rp={broad:[0,.5,.5,1],fine:[.5,.5,1,1],frond:[0,0,352/tp,.5],needle:[.5,0,1,.5]},ip=[408/tp,.14,488/tp,.47],ap=[392/tp,8/tp,504/tp,120/tp],op=(e,t=0)=>{let n=e=>Math.round(255*ot(e,0,1));return`rgb(${n(e*(1+t*.06))},${n(e)},${n(e*(.93-t*.1))})`};function sp(e,t,n,r,i,a,o,s,c){e.save(),e.translate(t,n),e.rotate(r);let l=()=>{e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*.12,-a*.72,i*.55,-a*.62,i,0),e.bezierCurveTo(i*.55,a*.62,i*.12,a*.72,0,0)};if(l(),e.fillStyle=op(o,s),e.fill(),c){e.save(),l(),e.clip(),e.fillStyle=`rgba(0,0,0,.13)`,e.fillRect(0,0,i,a),e.strokeStyle=`rgba(255,255,255,.35)`,e.lineWidth=2.2,e.beginPath(),e.moveTo(0,0),e.lineTo(i*.95,0),e.stroke(),e.strokeStyle=`rgba(0,0,0,.10)`,e.lineWidth=1.4;for(let t=1;t<5;t++)for(let n of[-1,1])e.beginPath(),e.moveTo(i*t*.17,0),e.lineTo(i*(t*.17+.17),n*a*.5),e.stroke();e.restore()}e.restore()}var cp=(e,t,n,r,i,a,o=.5)=>{for(let s=0;s<a;s++){let a=t()*6.283,s=n*Math.sqrt(t()),c=t()*6.283;sp(e,np/2+Math.cos(a)*s-Math.cos(c)*r/2,np/2+Math.sin(a)*s-Math.sin(c)*r/2,c,r,i,o+.16*t(),t()*2-1,!1)}};function lp(e,t){cp(e,t,120,60,34,90);for(let n=0;n<3;n++){let r=[9,8,6][n],i=[.66,.8,.94][n],a=[236,226,180][n];for(let o=0;o<r;o++){let s=(o+t()*.8)/r*Math.PI*2+n,c=a*(.66+.34*t()),l=(t()-.5)*.9,u=Math.round(c/27),d=e=>{let t=s+l*e;return[np/2+Math.cos(t)*c*e*.8,np/2+Math.sin(t)*c*e*.8]};e.strokeStyle=op(.5,.8),e.lineWidth=3.5,e.beginPath(),e.moveTo(np/2,np/2);for(let t=1;t<=8;t++)e.lineTo(...d(t/8));e.stroke();for(let n=1;n<=u;n++){let r=n/u,[a,o]=d(r),c=n%2?1:-1,f=n===u,p=s+l*r+(f?0:c*(.65+.5*t())),m=(58+26*t())*(f?.9:1),h=m*(.5+.12*t()),g=a+Math.cos(p)*m-np/2,_=o+Math.sin(p)*m-np/2;Math.hypot(g,_)>250||sp(e,a,o,p,m,h,i*(.9+.16*t()),t()*2-1,!0)}}}for(let n=0;n<6;n++)sp(e,np/2+(t()-.5)*26,np/2+(t()-.5)*26,n*1.05+t()*.5,56+16*t(),34,.88+.1*t(),t()*2-1,!0)}function up(e,t){cp(e,t,105,34,11,420);for(let n=0;n<3;n++){let r=[15,14,11][n],i=[.66,.82,.97][n];for(let a=0;a<r;a++){let o=(a+t()*.8)/r*Math.PI*2+n*.7,s=[238,226,176][n]*(.74+.26*t()),c=(t()-.5)*1.1,l=e=>{let t=o+c*e;return[np/2+Math.cos(t)*s*e,np/2+Math.sin(t)*s*e]};e.strokeStyle=op(.55,.5),e.lineWidth=2.6,e.beginPath(),e.moveTo(np/2,np/2);for(let t=1;t<=8;t++)e.lineTo(...l(t/8));e.stroke();let u=Math.round(s/15.5),d=i*(.92+.12*t()),f=t()*2-1;for(let n=2;n<=u;n++){let r=n/u,[i,a]=l(r),s=(24+9*t())*Math.sin(Math.PI*ot(r*.8+.14,0,1))+12;for(let n of[-1,1]){let l=o+c*r*1.6+n*(.7+.35*t());Math.hypot(i+Math.cos(l)*s-np/2,a+Math.sin(l)*s-np/2)>250||sp(e,i,a,l,s,11,d*(.88+.18*t()),f,!1)}}}}cp(e,t,34,32,11,46,.76)}function dp(e,t){for(let n=0;n<74;n++){let r=n/73,i=L(472,22,r),a=164*Math.sin(Math.PI*L(.13,.985,r**.85))**.62*(.9+.12*t());for(let o of[-1,1]){let s=L(20,58,r*r)*(.8+.5*t()),c=L(6.4,5,r),l=(.76+.24*t())*(n%2?1:.88),u=176+o*a,d=Math.max(4,i-s);e.fillStyle=op(l,t()-.3),e.beginPath(),e.moveTo(176,i+c*.5),e.quadraticCurveTo(176+o*a*.5,i-s*.35+c*.75,u,d),e.quadraticCurveTo(176+o*a*.5,i-s*.35-c*.55,176,i-c*.5),e.fill()}}e.fillStyle=op(.98,1),e.beginPath(),e.moveTo(168,512),e.lineTo(174,16),e.lineTo(178,16),e.lineTo(184,512),e.fill()}function fp(e,t){cp(e,t,150,60,5,900);let n=[];for(let e=0;e<40;e++){let r=e*2.39996,i=184*Math.sqrt((e+.5)/40);n.push([np/2+Math.cos(r)*i+(t()-.5)*24,np/2+Math.sin(r)*i+(t()-.5)*24,t()])}n.sort((e,t)=>e[2]-t[2]);for(let[r,i,a]of n){let n=L(.62,.98,a),o=Math.atan2(i-np/2,r-np/2);for(let a=0;a<46;a++){let a=o+(t()+t()-1)*2.5,s=40+24*t(),c=r+Math.cos(a)*s,l=i+Math.sin(a)*s;Math.hypot(c-np/2,l-np/2)>250||(e.strokeStyle=op(n*(.86+.22*t()),t()-.5),e.lineWidth=3.1,e.beginPath(),e.moveTo(r,i),e.quadraticCurveTo((r+c)/2+(t()-.5)*8,(i+l)/2+(t()-.5)*8,c,l),e.stroke())}}}var pp=null;function mp(){if(pp)return pp;let e=document.createElement(`canvas`);e.width=e.height=tp;let t=e.getContext(`2d`,{willReadFrequently:!0});[[lp,0,0],[up,np,0],[dp,0,np],[fp,np,np]].forEach(([e,n,r],i)=>{t.save(),t.beginPath(),t.rect(n,r,np,np),t.clip(),t.translate(n,r),e(t,dt(71+i)),t.restore()});let n=dt(9);for(let e=388;e<504;e+=4)t.fillStyle=op(.8+.2*n()),t.fillRect(e,522,4,372);t.fillStyle=op(1),t.beginPath(),t.arc(448,960,53,0,7),t.fill();let r=t.getImageData(0,0,tp,tp),i=r.data;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=[0,0,0],r=0,a=n=>{for(let r=e*np;r<(e+1)*np;r++)for(let e=t*np;e<(t+1)*np;e++)n((r*tp+e)*4)};a(e=>{i[e+3]>200&&(n[0]+=i[e],n[1]+=i[e+1],n[2]+=i[e+2],r++)}),a(e=>{i[e+3]<24&&(i[e]=n[0]/r,i[e+1]=n[1]/r,i[e+2]=n[2]/r)})}let a=(e,t,n,r,i)=>{let a=t/2,o=r&&!n?Math.max(1,Math.floor(a*352/512)):a,s=0;for(let c=r*a;c<(r+1)*a;c++)for(let r=n*a;r<n*a+o;r++)e[(c*t+r)*4+3]*i>=128&&s++;return s/(o*a)},o=[0,1,2,3].map(e=>a(i,tp,e&1,e>>1,1)),s=[r],c={data:Float32Array.from(i),size:tp};for(;c.size>8;){let e=c.size/2,t=new Float32Array(e*e*4),n=c.data,r=c.size;for(let i=0;i<e;i++)for(let a=0;a<e;a++)for(let o=0;o<4;o++)t[(i*e+a)*4+o]=(n[(2*i*r+2*a)*4+o]+n[(2*i*r+2*a+1)*4+o]+n[((2*i+1)*r+2*a)*4+o]+n[((2*i+1)*r+2*a+1)*4+o])/4;let i=new ImageData(e,e);i.data.set(t);for(let n=0;n<4;n++){let r=.5,s=6,c=n&1,l=n>>1,u=e/2;for(let i=0;i<12;i++){let i=(r+s)/2;a(t,e,c,l,i)<o[n]?r=i:s=i}for(let r=l*u;r<(l+1)*u;r++)for(let a=c*u;a<(c+1)*u;a++){let o=(r*e+a)*4+3,d=a===c*u||r===l*u||a===(c+1)*u-1||r===(l+1)*u-1;i.data[o]=n===2&&a>=u*.77&&a<u*.97&&r<u*1.72?255:d?Math.min(t[o],90):t[o]*s}}s.push(i),c={data:t,size:e}}return t.putImageData(r,0,0),pp=new d(e),pp.mipmaps=s,pp.generateMipmaps=!1,pp.colorSpace=gt,pp.anisotropy=4,pp.minFilter=Et,pp.magFilter=ct,pp.name=`leaves`,pp}function hp(e={}){let t=new hn({map:mp(),vertexColors:!0,alphaTest:.5,side:2,roughness:.85,...e});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * .14;`).replace(`#include <normal_fragment_begin>`,Tn.normal_fragment_begin.replace(`normal *= faceDirection;`,``))},t.customProgramCacheKey=()=>`leaves`,t}var gp=class{constructor(e){this.p=[],this.n=[],this.c=[],this.t=e?[]:null,this.i=[]}get count(){return this.p.length/3}get tris(){return this.i.length/3}v(e,t,n,r=0,i=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(n[0],n[1],n[2]),this.t&&this.t.push(r,i),this.count-1}build(){let e=new o,t=(e,t)=>new N(new Float32Array(e),t);return e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`color`,t(this.c,3)),this.t&&e.setAttribute(`uv`,t(this.t,2)),e.setIndex(new N(new Uint16Array(this.i),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function _p(e,t,n,r,i,{uvBox:a=null}={}){let o=t.length,s=[],c=null;for(let e=0;e<o;e++){let i=t[Math.min(o-1,e+1)].clone().sub(t[Math.max(0,e-1)]).normalize();c??=Math.abs(i.x)<.9?H(1,0,0):H(0,0,1),c=c.clone().addScaledVector(i,-c.dot(i)).normalize();let a=i.clone().cross(c),l=e/(o-1),u=n(l);s.push(Array.from({length:r},(n,i)=>{let o=i/r*Math.PI*2,s=c.clone().multiplyScalar(Math.cos(o)).addScaledVector(a,-Math.sin(o));return{p:t[e].clone().addScaledVector(s,u),n:s,t:l,a:o}}))}let l=(e,t)=>a?[L(a[0],a[2],e/r),L(a[1],a[3],t)]:[0,0],u=(t,n,r,i)=>e.i.push(t,n,r,t,r,i),d=s.map(t=>t.map((t,n)=>e.v(t.p,t.n,i(t.t,t.a),...l(n,t.t))));for(let e=0;e<o-1;e++)for(let t=0;t<r;t++)u(d[e][t],d[e+1][t],d[e+1][(t+1)%r],d[e][(t+1)%r])}var vp=(e,t,n,r)=>Array.from({length:r+1},(i,a)=>{let o=a/r,s=1-o;return H(s*s*e.x+2*s*o*t.x+o*o*n.x,s*s*e.y+2*s*o*t.y+o*o*n.y,s*s*e.z+2*s*o*t.z+o*o*n.z)});function yp(e,t,n,r,i,a,o,s){let c=n.clone().normalize();s(t).n.dot(c)<0&&c.negate();let l=r.clone().addScaledVector(c,-r.dot(c)).normalize(),u=l.clone().cross(c),d=.006,f=o[0]+d,p=o[1]+d,m=o[2]-d,h=o[3]-d,g=[];for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let o=t.clone().addScaledVector(u,n*i/2).addScaledVector(l,r*a/2),c=s(o);g.push(e.v(o,c.n,c.c,n<0?f:m,r<0?p:h))}e.i.push(g[0],g[1],g[2],g[0],g[2],g[3])}var bp=e=>{let t=e()*2-1,n=e()*Math.PI*2,r=Math.sqrt(1-t*t);return H(Math.cos(n)*r,t,Math.sin(n)*r)},xp={plane:{h:16,env:[[0,10.4,0],[5.6,5.5,5.6]],clumps:15,cr:[2,2.7],squash:.82,size:2.25,cells:[`broad`],tint:[`#93ad58`,`#789a4c`,`#abb766`],dark:`#40562f`,fork:4.6,trunk:.36,bark:[`#d9d0b6`,`#b9b294`,`#8f8b70`,`#a89b7c`,`#e6dfc9`],limbs:6,depth:.42},nettle:{h:11,env:[[0,7.2,0],[4.1,3.7,4.1]],clumps:13,cr:[1.4,1.9],squash:.8,size:1.7,cells:[`broad`,`fine`],tint:[`#8caa60`,`#749552`,`#a2b670`],dark:`#3f5833`,fork:3.1,trunk:.24,bark:[`#8d8a82`,`#7d7a72`,`#99958b`],limbs:6,depth:.45},jacaranda:{h:9,env:[[0,6.3,0],[4.3,2.7,4.3]],clumps:13,cr:[1.1,1.6],squash:.72,size:1.5,cells:[`broad`,`fine`,`broad`],tint:[`#ab98e2`,`#9785da`,`#c0afec`],dark:`#62559c`,fork:2.3,trunk:.22,bark:[`#6b5f54`,`#5a5047`,`#7a6d60`],limbs:7,depth:.5,second:`#7d9a4a`},olive:{h:5,env:[[0,3.35,0],[2.25,1.65,2.15]],clumps:11,cr:[.75,1.05],squash:.82,size:.95,cells:[`fine`],tint:[`#a9b79a`,`#93a585`,`#c0c9b0`],dark:`#485440`,fork:1.25,trunk:.27,bark:[`#8b8274`,`#6f675b`,`#9c9384`],limbs:5,depth:.45},orange:{h:4.5,env:[[0,3.05,0],[1.5,1.42,1.5]],clumps:9,cr:[.72,.95],squash:.95,size:.72,cells:[`broad`],tint:[`#5c8f3f`,`#4a7d36`,`#6e9c46`],dark:`#1c3417`,fork:1.55,trunk:.085,bark:[`#7b7264`,`#6a6255`,`#8a8172`],limbs:4,depth:.4}};function Sp(e,t,n,r,i,{floor:a=.5,clump:o=null,second:s=null}={}){let c=Ef(Tf(n[Math.floor(i()*n.length)]),Tf(n[Math.floor(i()*n.length)]),i());s&&(c=s);let l=Tf(r),u=.9+.2*i();return n=>{let r=H((n.x-e.x)/t[0],(n.y-e.y)/t[1],(n.z-e.z)/t[2]),i=r.length(),s=H(r.x/t[0],r.y/t[1],r.z/t[2]).normalize(),d=L(.25,1,lt(.3,1,i))*L(a,1,lt(-1,.7,r.y));if(o){let e=n.clone().sub(o.p);e.y/=o.sq;let t=e.length()/o.r;e.normalize(),d*=L(.6,1,lt(-.9,.6,e.y))*L(.5,1,lt(.4,1,t)),s=s.multiplyScalar(.62).addScaledVector(e,.38).normalize()}return{n:s,c:ep(Ef(l,c,ot(d*1.12,0,1)),u*L(.82,1.12,ot(d,0,1)))}}}function Cp(e,t){let[n,r]=e.env,i=[];for(let a=0;a<e.clumps;a++){let o=L(e.cr[0],e.cr[1],t()),s=null,c=-1;for(let l=0;l<24;l++){let l=bp(t);if(l.y<-.62)continue;let u=a<2?.25:1,d=.9+.18*t(),f=H(n[0]+l.x*(r[0]-o)*u*d,n[1]+l.y*(r[1]-o*e.squash)*u*d,n[2]+l.z*(r[2]-o)*u*d),p=Math.min(9,...i.map(e=>f.distanceTo(e.p)/(o+e.r)));p>c&&(c=p,s=f)}i.push({p:s,r:o,sq:e.squash})}return i}function wp(e,t,n){let r=xp[e],i=new gp,a=new gp(!0),o=H(...r.env[0]),s=r.env[1],c=Cp(r,n),l=r.bark.map(Tf),u=()=>l[Math.floor(n()*l.length)],d=H((n()-.5)*.07*r.h,0,(n()-.5)*.07*r.h),f=H(d.x,r.fork,d.z),p=e===`olive`,m=r.trunk,h=e===`plane`?6:e===`olive`?5:4,g=e===`plane`?8:e===`orange`?6:8;_p(i,vp(H(0,-.05,0),H(d.x*(p?-1.5:.1),r.fork*.5,d.z*.1),f,h),e=>m*(L(1,.74,e)+.5*(1-e)**7+(p?.16*Math.sin(e*9):0)),g,e===`plane`?e=>ep(u(),L(.72,1,lt(0,.12,e))*(.92+.14*n())):(e,t)=>ep(Ef(l[0],u(),.7),L(.6,1,lt(0,.2,e))*(p?.8+.3*Math.sin(t*3+e*5):1)));let _=c.map((e,t)=>[e,t]).sort((e,t)=>t[0].p.distanceTo(o)-e[0].p.distanceTo(o)).map(e=>e[0]),v=(e,t)=>ep(t,L(.45,.95,ot(e,0,1))),y=[];_.slice(0,r.limbs).forEach(t=>{let a=f.clone().addScaledVector(wf,-.12*n()*r.fork),o=H(L(a.x,t.p.x,.62),L(a.y,t.p.y,.42),L(a.z,t.p.z,.62)),s=u(),c=vp(a,o,t.p,3);_p(i,c,e=>m*L(.66,.12,e**.7),e===`orange`?3:5,e=>v(1-e*.9,s)),y.push(c)}),_.slice(r.limbs,r.limbs+(e===`orange`?0:5)).forEach(e=>{let t=null,n=1e9;for(let r of y)for(let i of[r[1],r[2]]){let r=i.distanceTo(e.p);r<n&&(n=r,t=i)}_p(i,vp(t,t.clone().lerp(e.p,.5).add(H(0,.3,0)),e.p,2),e=>m*L(.26,.08,e),3,e=>v(.5-e*.4,u()))});let b=e===`orange`?450-Tp*3:450,x=c.map(e=>e.r*e.r),S=x.reduce((e,t)=>e+t,0),C=0;return c.forEach((e,t)=>{let i=t===c.length-1?b-C:Math.round(b*x[t]/S);C+=i;let l=r.second?Tf(r.second):null,u=n();for(let t=0;t<i;t++){let i,d;for(let t=0;t<14&&(d=bp(n),i=e.p.clone().add(H(d.x,d.y*e.sq,d.z).multiplyScalar(e.r*L(1-r.depth,1,Math.sqrt(n())))),!(!c.some(t=>t!==e&&H(i.x-t.p.x,(i.y-t.p.y)/t.sq,i.z-t.p.z).length()<t.r*.72)&&i.y>r.env[0][1]-s[1]*.93));t++);let f=d.clone().addScaledVector(bp(n),.85),p=r.size*L(.78,1.22,n()),m=l&&n()<.13+u*.1;yp(a,i,f,bp(n),p,p,rp[m?`fine`:r.cells[t%r.cells.length]],Sp(o,s,r.tint,m?`#2c4420`:r.dark,n,{clump:e,second:m?l:null}))}}),e===`orange`&&Ep(i,a,c,n),{trunk:i,leaves:a,clumps:c}}var Tp=20;function Ep(e,t,n,r){let i=new at(1,0).attributes.position,a=[`#f08a18`,`#e8760f`,`#f59a2a`].map(Tf);for(let o=0;o<31;o++){let s=n[o%n.length],c=o<11,l=a[o%3],u;for(let e=0;e<24;e++){let e=bp(r);if(!(c?e.y>.2:e.y<-.35)&&(u=s.p.clone().add(H(e.x,e.y*s.sq,e.z).multiplyScalar(s.r*1.08)),!n.some(e=>e!==s&&u.distanceTo(e.p)<e.r)))break}let d=(e,t,n,r)=>e.v(u.clone().addScaledVector(t,.06*t.length()),t.clone().normalize(),ep(l,L(.62,1.05,t.y*.5+.5)),n,r);if(c)for(let t=0;t<i.count;t+=3)e.i.push(...[0,1,2].map(n=>d(e,H().fromBufferAttribute(i,t+n).normalize())));else for(let[e,n]of[[H(1),H(0,1)],[H(0,0,1),H(0,1)],[H(1),H(0,0,1)]]){let r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>d(t,e.clone().multiplyScalar(r).addScaledVector(n,i),r<0?ap[0]:ap[2],i<0?ap[1]:ap[3]));t.i.push(r[0],r[1],r[2],r[0],r[2],r[3])}}}function em(e,t){let n=new gp,r=new gp(!0),i=[`#8a6a52`,`#7a5a45`,`#9b7a60`,`#6b5142`].map(Tf),a=()=>i[Math.floor(t()*i.length)],o=e?.9:-.5,s=H(o,8.6,.3),c=H(o,10.7,.3);_p(n,vp(H(0,-.05,0),H(-o*.5,4.5,0),s,7),e=>L(.34,.22,e)+.16*(1-e)**9,8,e=>ep(Ef(a(),Tf(`#a98468`),e*.5),L(.65,1,lt(0,.15,e))));let l=[{p:H(o,11.65,.3),r:1.75,sq:.62}];for(let[e,n,r,i]of[[5,2.15,11.4,1.65],[9,4,10.65,1.5]])for(let a=0;a<e;a++){let s=(a+t()*.5)/e*6.283+n,c=n*(.92+.16*t());l.push({p:H(o+Math.cos(s)*c,r+(t()-.5)*.45,.3+Math.sin(s)*c*.97),r:i*(.88+.24*t()),sq:.58})}l.slice(6).forEach((e,r)=>{let i=s.clone().add(H(0,-.9*t(),0)),o=e.p.clone().add(H(0,-.35,0)),c=a();_p(n,vp(i,H(L(i.x,o.x,.55),L(i.y,o.y,.35),L(i.z,o.z,.55)),o,3),e=>L(.15,.045,e),4,e=>ep(c,L(.8,.45,e)))});let u=0;return l.forEach((e,n)=>{let i=n===l.length-1?450-u:30;u+=i;for(let n=0;n<i;n++){let n=bp(t);n.y<-.25&&(n.y*=-.7),n.normalize();let i=e.p.clone().add(H(n.x,n.y*e.sq,n.z).multiplyScalar(e.r*L(.6,1,Math.sqrt(t())))),a=L(1.05,1.6,t());yp(r,i,n.clone().add(H(0,.25,0)).addScaledVector(bp(t),.9),bp(t),a,a,rp.needle,Sp(H(c.x,9.6,c.z),[5.6,3.1,5.4],[`#7f9a4c`,`#6b8a44`,`#8fa556`],`#24381c`,t,{clump:e,floor:.12}))}}),{trunk:n,leaves:r,clumps:l}}function tm(e,t){let n=new gp,r=new gp(!0),i=e?11.6:12,a=e?1.02:.86,o=Tf(`#6f5d4d`);_p(n,[H(0,-.05,0),H(0,.5,0),H(.03,4,0),H(0,9.5,0)],e=>L(.2,.03,e)+.1*(1-e)**8,6,e=>ep(o,L(1,.4,lt(0,.4,e))));let s=e=>a*Math.sin(Math.PI*ot(.13+e*.87,0,1))**.62*L(1.08,.72,e),c=Array.from({length:5},()=>[t()*6.283,1.5+t()*2,t()*6]);for(let e=0;e<450;e++){let n=((e+.5)/450)**.92,a=L(.75,i-.55,n),o=e*2.39996+t()*.4,l=1+.1*c.reduce((e,t)=>e+Math.sin(o*2+t[0]+a*t[1]),0)/2,u=s(n)*l*L(.66,1,Math.sqrt(t())),d=H(Math.cos(o),0,Math.sin(o)),f=H(d.x*u,a,d.z*u),p=L(.52,.8,t())*L(1.05,.62,n),m=Sp(H(0,a-.25,0),[s(n)+.12,1.6,s(n)+.12],[`#5f8048`,`#4d6f3e`,`#6f8c50`],`#182a18`,t,{floor:.5});yp(r,f,d.clone().add(H(0,.22,0)).addScaledVector(bp(t),.7),H(d.x*.22,1,d.z*.22),p,p*1.75,rp[e%3?`needle`:`fine`],e=>{let t=m(e);return t.c=ep(t.c,L(.72,1.1,n)*(.86+.28*(l-.85))),t.n=H(e.x,.35,e.z).normalize(),t})}return{trunk:n,leaves:r,clumps:null,prof:s,hgt:i}}function nm(e,t){let n=new gp,r=new gp(!0),i=e?7.1:6.7,a=e?.35:-.15,o=[`#8f7a62`,`#76634f`,`#a18b70`].map(Tf);_p(n,vp(H(0,-.05,0),H(a*.2,i*.5,0),H(a,i,0),15),e=>.4+.16*(1-e)**6+.2*lt(.8,.93,e)-.22*lt(.95,1,e)+(Math.round(e*15)%2?.022:-.012),10,(e,t)=>{let n=Math.round(e*15),r=Math.round(t/6.283*10);return ep(e>.82?Ef(Tf(`#a5763f`),o[0],.35):Ef(o[n%3],o[(n*3+r*2)%3],.4),(n%2?1.08:.66)*L(.75,1,lt(0,.15,e)))});let s=H(a,i+.12,0),c=H(a,i-.1,0),l=[`#8fa65a`,`#7c9750`,`#a2b468`].map(Tf),u=Tf(`#2f4522`),d=Tf(`#b39a5c`);for(let e=0;e<70;e++){let n=e/69,i=e*2.39996+(t()-.5)*.3,a=e%7<3,o=a?4:e%7<5?6:4,f=L(1.45,-.62,n**.86)+(t()-.5)*.14,p=L(3.3,4.25,Math.sin(Math.PI*ot(n*.8+.2,0,1)))*(.92+.14*t()),m=L(1.05,1.2,n)*(.85+.3*t()),h=o,g=L(1.05,1.3,t()),_=(t()-.5)*(a?.5:1.7),v=n>.9?.6*t():0,y=l[Math.floor(t()*3)],b=H(Math.cos(i),0,Math.sin(i)),x=H(-Math.sin(i),0,Math.cos(i)),S=s.clone().addScaledVector(b,.22).add(H(0,L(.35,-.25,n),0)),C=[];for(let e=0;e<=h;e++){let t=e/h,i=b.clone().multiplyScalar(Math.cos(f)).add(H(0,Math.sin(f),0)),o=x.clone().cross(i).normalize();o.y<0&&f<1.5&&o.negate();let s=x.clone().applyAxisAngle(i,_),l=o.clone().applyAxisAngle(i,_),w=g/2,T=L(.32,1,lt(0,.55,t))*L(1.05,.62,n),E=ep(Ef(Ef(u,y,ot(T,0,1)),d,v),L(.8,1.1,T)),D=S.clone().sub(c).normalize().multiplyScalar(.6).addScaledVector(o,.55).normalize(),O=L(rp.frond[1],rp.frond[3],t),k=a?.34:0,A=e=>S.clone().addScaledVector(s,e*w*(a?.93:1)).addScaledVector(l,k*w),ee=(rp.frond[0]+rp.frond[2])/2;C.push(a?[j(A(-1),rp.frond[0]),j(S,ee),j(A(1),rp.frond[2])]:[j(A(-1),rp.frond[0]),j(A(1),rp.frond[2])]);function j(e,t){return r.v(e,D,E,t,O)}S=S.clone().addScaledVector(i,p/h),f-=m/h*(.45+1.1*t)}for(let e=0;e<h;e++)for(let t=0;t<C[0].length-1;t++)r.i.push(C[e][t],C[e+1][t+1],C[e+1][t],C[e][t],C[e][t+1],C[e+1][t+1])}return{trunk:n,leaves:r,top:i,lx:a}}var rm=(e,t)=>{let n=dt(1e3+Cf.indexOf(e)*37+t*7);return e===`palm`?nm(t,n):e===`pine`?em(t,n):e===`cypress`?tm(t,n):wp(e,t,n)};function im(e,t=0){let n=rm(e,t%2);return{trunk:n.trunk.build(),leaves:n.leaves.build()}}function am(e){let t=new gp(!0),n=rm(e,0),r=dt(77+Cf.indexOf(e)),i=xp[e],a=(e,n,r,i)=>_p(t,e,e=>L(n,r,e),3,()=>i,{uvBox:ip});if(e===`palm`){a([H(0,0,0),H(n.lx,n.top+.2,0)],.52,.52,Tf(`#8a7660`));for(let e=0;e<27;e++){let r=e/26,i=e*2.39996,a=L(1.3,-.85,r**.8),o=H(Math.cos(i),0,Math.sin(i)),s=H(n.lx,n.top+.2,0),c=[],l=L(3.3,3.9,Math.sin(r*3)),u=o.clone().multiplyScalar(Math.cos(a)).add(H(0,Math.sin(a),0)),d=H(-o.x*Math.sin(a),Math.cos(a),-o.z*Math.sin(a)),f=H(-o.z,0,o.x).applyAxisAngle(u,(e%3-1)*.7);for(let e of[0,1])for(let n of[-1,1])c.push(t.v(s.clone().addScaledVector(u,l*e).addScaledVector(f,n*.95),u.clone().multiplyScalar(e?.7:.1).addScaledVector(d,.6).normalize(),ep(Ef(Tf(`#5a7340`),Tf(`#93a95e`),e),L(1.05,.68,r)),n<0?rp.frond[0]:rp.frond[2],e*.5));t.i.push(c[0],c[3],c[2],c[0],c[1],c[3])}return t.build()}let o=e===`pine`?{c:H(-.5,10.95,.3),R:[5.5,1.75,5.3],y0:9.3,tr:.3,bark:`#86674f`,tint:[`#7f9a4c`,`#6b8a44`],dark:`#3a5229`,cell:`needle`,core:.86}:e===`cypress`?{c:H(0,5.9,0),R:[.85,5.5,.85],y0:1.2,tr:.16,bark:`#6f5d4d`,tint:[`#5f8048`,`#4d6f3e`],dark:`#2a4028`,cell:`needle`,core:.9}:{c:H(...i.env[0]),R:i.env[1],y0:i.env[0][1]-i.env[1][1]*.5,tr:i.trunk,bark:i.bark[1],tint:i.tint,dark:i.dark,cell:i.cells[0],core:.84};a([H(0,0,0),H(e===`pine`?o.c.x:0,o.y0,e===`pine`?.3:0)],o.tr*1.1,o.tr*.8,Tf(o.bark));let s=rp[o.cell],c=(s[0]+s[2])/2,l=(s[1]+s[3])/2,u=Sp(o.c,o.R,o.tint,o.dark,r,{floor:.35}),d=new at(1,0).attributes.position,f=new Map;for(let n=0;n<d.count;n++){let i=H().fromBufferAttribute(d,n).normalize(),a=i.toArray().map(e=>e.toFixed(3)).join();if(!f.has(a)){let n=o.core*(.9+.2*r()),s=H(i.x*o.R[0],i.y*o.R[1],i.z*o.R[2]),d=u(o.c.clone().add(s));e===`cypress`&&(d.n=H(i.x,.35,i.z).normalize()),f.set(a,t.v(s.clone().multiplyScalar(n).add(o.c),d.n,ep(d.c,.92),c+(r()-.5)*.17,l+(r()-.5)*.17))}t.i.push(f.get(a))}for(let i=0;i<17;i++){let a=n.clumps&&n.clumps[i%n.clumps.length],c=i*2.39996,l=L(.86,-.7,(i+.5)/17),u=Math.sqrt(1-l*l),d=e===`cypress`?H(Math.cos(c)*.3,L(4.5,-4.3,i/16),Math.sin(c)*.3):a&&i<n.clumps.length?a.p.clone().sub(o.c):H(Math.cos(c)*u*o.R[0]*.7,l*o.R[1]*.7,Math.sin(c)*u*o.R[2]*.7),f=Math.hypot(d.x,d.z)>.01?H(d.x,0,d.z).normalize():H(1),p=i%2&&e!==`cypress`,m=p?d.clone().normalize().addScaledVector(bp(r),.35):H(-f.z,0,f.x).multiplyScalar(i%4?1:-1).addScaledVector(f,(i%3-1)*.8).add(H(0,(r()-.5)*.7,0));p&&d.multiply(H(1/o.R[0],1/o.R[1],1/o.R[2])).normalize().multiply(H(...o.R)).multiplyScalar(o.core*.96);let h=(p?.72:1)*(e===`cypress`?2.5*n.prof(ot((d.y+6)/11.6,0,.93)):e===`pine`?3.9:(a?a.r:1)*2.75);yp(t,o.c.clone().add(d),m,e===`cypress`||e===`pine`?wf:bp(r),h,e===`cypress`?3:e===`pine`?2.4:h,s,Sp(o.c,o.R,o.tint,o.dark,r,{floor:.4}))}return t.build()}var U={paint:0,glass:1,metal:2,rubber:3,plastic:4,light:5,cloth:6,skin:7,wood:8,pic:9},om=Math.PI,sm=om*2,W=(e,t,n)=>e+(t-e)*n,cm=(e,t,n)=>Math.min(n,Math.max(t,e)),lm=(e,t,n)=>{let r=cm((n-e)/(t-e),0,1);return r*r*(3-2*r)},um=new Map,dm=e=>e instanceof n?e:um.get(e)??(um.set(e,new n(e)),um.get(e)),G=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],K=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],fm=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],pm=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],mm=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},hm=(e,t,n)=>[W(e[0],t[0],n),W(e[1],t[1],n),W(e[2],t[2],n)];function gm(e){let t=e.length,n=[],r=[];for(let r=0;r<t-1;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));for(let e=0;e<t;e++)r.push(e===0?n[0]:e===t-1?n[t-2]:n[e-1]*n[e]<=0?0:2/(1/n[e-1]+1/n[e]));return n=>{if(n<=e[0][0])return e[0][1];if(n>=e[t-1][0])return e[t-1][1];let i=0;for(;n>e[i+1][0];)i++;let a=e[i+1][0]-e[i][0],o=(n-e[i][0])/a,s=o*o,c=s*o;return(2*c-3*s+1)*e[i][1]+(c-2*s+o)*a*r[i]+(3*s-2*c)*e[i+1][1]+(c-s)*a*r[i+1]}}function _m(e,t,n=0,r=0){if(Array.isArray(e))return e.flat(1/0).map(e=>_m(e,t,n,r));let i=e.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=t,a[e*3+1]=n,a[e*3+2]=r;return e.setAttribute(`aMat`,new N(a,3)),e}function vm(e,t,n=[U.plastic,0,0]){if(Array.isArray(e))return e.flat(1/0).map(e=>vm(e,t,n));let r=(e,t,n)=>Math.round(e*4095)*16777216+Math.round(t*4095)*4096+Math.round(n*4095),i=new Map;for(let[e,...n]of t)for(let t of[e].flat()){let e=dm(t);i.set(r(e.r,e.g,e.b),n)}let a=e.attributes.color.array,o=a.length/3,s=new Float32Array(o*3);for(let e=0;e<o;e++){let t=i.get(r(a[e*3],a[e*3+1],a[e*3+2]))??n;s[e*3]=t[0],s[e*3+1]=t[1]??0,s[e*3+2]=t[2]??0}return e.setAttribute(`aMat`,new N(s,3)),e}function ym(e,t){let n=e.length/9,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Map,o=Array(n*3),s=new Float32Array(e.length),c=Math.cos(t);for(let t=0;t<n;t++){let n=t*9,s=e[n+3]-e[n],c=e[n+4]-e[n+1],l=e[n+5]-e[n+2],u=e[n+6]-e[n],d=e[n+7]-e[n+1],f=e[n+8]-e[n+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u,g=Math.hypot(p,m,h)||1,_=t*3;r[_]=p,r[_+1]=m,r[_+2]=h,i[_]=p/g,i[_+1]=m/g,i[_+2]=h/g;for(let r=0;r<3;r++){let i=n+r*3,s=Math.round(e[i]*8e3)+131072+(Math.round(e[i+1]*8e3)+131072)*262144+(Math.round(e[i+2]*8e3)+65536)*68719476736,c=a.get(s);c||a.set(s,c=[]),c.push(t),o[_+r]=c}}for(let e=0;e<n;e++)for(let t=0;t<3;t++){let n=0,a=0,l=0,u=e*3;for(let e of o[u+t]){let t=e*3;i[t]*i[u]+i[t+1]*i[u+1]+i[t+2]*i[u+2]>=c&&(n+=r[t],a+=r[t+1],l+=r[t+2])}let d=Math.hypot(n,a,l),f=e*9+t*3;d>0?(s[f]=n/d,s[f+1]=a/d,s[f+2]=l/d):(s[f]=i[u],s[f+1]=i[u+1],s[f+2]=i[u+2])}return s}var q=class e{constructor(e=.6){this.crease=e,this.p=[],this.c=[],this.m=[],this.fixed=new Map}tri(e,t,n,r,i,a,o){let s=fm(G(t,e),G(n,e));if(Math.hypot(...s)<1e-9)return;let c=a;typeof c==`function`&&(c=c((e[0]+t[0]+n[0])/3,(e[1]+t[1]+n[1])/3,(e[2]+t[2]+n[2])/3));let l=Array.isArray(i[0])?i:[i,i,i],u=Array.isArray(r)?r:[r,r,r];c&&pm(s,c)<0&&([t,n]=[n,t],l=[l[0],l[2],l[1]],u=[u[0],u[2],u[1]],o&&=[o[0],o[2],o[1]]),o&&this.fixed.set(this.p.length,o),this.p.push(...e,...t,...n);for(let e of u){let t=dm(e);this.c.push(t.r,t.g,t.b)}for(let e of l)this.m.push(e[0],e[1]??0,e[2]??0)}quad(e,t,n,r,i,a,o,s){if(Array.isArray(i)){let c=i,l=Array.isArray(a[0])?a:[a,a,a,a],u=s??null;pm(G(e,n),G(e,n))<=pm(G(t,r),G(t,r))*1.0001?(this.tri(e,t,n,[c[0],c[1],c[2]],[l[0],l[1],l[2]],o,u&&[u[0],u[1],u[2]]),this.tri(e,n,r,[c[0],c[2],c[3]],[l[0],l[2],l[3]],o,u&&[u[0],u[2],u[3]])):(this.tri(e,t,r,[c[0],c[1],c[3]],[l[0],l[1],l[3]],o,u&&[u[0],u[1],u[3]]),this.tri(t,n,r,[c[1],c[2],c[3]],[l[1],l[2],l[3]],o,u&&[u[1],u[2],u[3]]));return}let c=Array.isArray(a[0])?a:null;pm(G(e,n),G(e,n))<=pm(G(t,r),G(t,r))*1.0001?(this.tri(e,t,n,i,c?[c[0],c[1],c[2]]:a,o,s&&[s[0],s[1],s[2]]),this.tri(e,n,r,i,c?[c[0],c[2],c[3]]:a,o,s&&[s[0],s[2],s[3]])):(this.tri(e,t,r,i,c?[c[0],c[1],c[3]]:a,o,s&&[s[0],s[1],s[3]]),this.tri(t,n,r,i,c?[c[1],c[2],c[3]]:a,o,s&&[s[1],s[2],s[3]]))}grid(e,t,n,{loop:r=!1,vc:i}={}){let a=e[0].length;for(let o=0;o<e.length-1;o++)for(let s=0;s<(r?a:a-1);s++){let r=typeof t==`function`?t(o,s):t;if(!r)continue;let c=(s+1)%a;this.quad(e[o][s],e[o+1][s],e[o+1][c],e[o][c],i?[i(o,s),i(o+1,s),i(o+1,c),i(o,c)]:r[0],r[1],n)}return this}cap(e,t,n){let r=[0,1,2].map(t=>e.reduce((e,n)=>e+n[t],0)/e.length);for(let i=0;i<e.length;i++)this.tri(r,e[i],e[(i+1)%e.length],t[0],t[1],n);return this}mirrored(){let t=new e(this.crease),n=this.p;for(let e=0;e<n.length;e+=9){for(let r of[0,6,3]){t.p.push(-n[e+r],n[e+r+1],n[e+r+2]);for(let n of[`c`,`m`])t[n].push(this[n][e+r],this[n][e+r+1],this[n][e+r+2])}let r=this.fixed.get(e);r&&t.fixed.set(e,[r[0],r[2],r[1]].map(([e,t,n])=>[-e,t,n]))}return t}withMirror(){let e=this.mirrored(),t=this.p.length;for(let[n,r]of e.fixed)this.fixed.set(n+t,r);for(let t of[`p`,`c`,`m`])for(let n of e[t])this[t].push(n);return this}done(){let e=new o,t=new Float32Array(this.p),n=ym(t,this.crease),r=new Float32Array(this.c);for(let[e,t]of this.fixed)t.forEach((t,r)=>n.set(t,e+r*3));return e.setAttribute(`position`,new N(t,3)),e.setAttribute(`normal`,new N(n,3)),e.setAttribute(`color`,new N(r,3)),e.setAttribute(`aMat`,new N(new Float32Array(this.m),3)),e}};function bm(e,t,{w:n=.006,b:r=.004,edge:i=[`#ffffff`,[U.paint+32,0,0]],dark:a=`#050606`}={}){let o=t.map(([e,i],a)=>{let o=t[Math.max(a-1,0)][0],s=mm(fm(i,G(t[Math.min(a+1,t.length-1)][0],o))),c=K(e,i,.0012);return[[-n/2-r,.15],[-n/2,.75],[n/2,-.75],[n/2+r,-.15]].map(([e,t])=>[K(c,s,e),mm(K(i,s,t))])}),s=[U.plastic+32,.4,.85];for(let n=0;n<o.length-1;n++)for(let r=0;r<3;r++){if(r!==1&&!i)continue;let c=[o[n][r],o[n+1][r],o[n+1][r+1],o[n][r+1]],l=t[n][1];e.quad(c[0][0],c[1][0],c[2][0],c[3][0],r===1?a:i[0],r===1?s:i[1],l,r===1?[l,l,l,l]:c.map(e=>e[1]))}}function J(e,t,n,r,i,a=12,o=[!1,!0]){let s=mm(n),c=mm(fm(Math.abs(s[1])>.9?[1,0,0]:[0,1,0],s)),l=fm(s,c),u=e=>typeof i==`function`?i(e):i,d=r.map(([e,n])=>Array.from({length:a},(r,i)=>{let o=i/a*sm;return K(K(K(t,s,e),c,n*Math.cos(o)),l,n*Math.sin(o))}));for(let n=0;n<d.length-1;n++){let[i,a]=r[n],[o,c]=r[n+1],l=K(t,s,(i+o)/2),f=a-c,p=o-i;e.grid([d[n],d[n+1]],()=>u(n),(e,t,n)=>{let r=G([e,t,n],l),i=K(r,s,-pm(r,s));return K(s.map(e=>e*f),mm(i),p)},{loop:!0})}o[0]&&e.cap(d[0],u(0),s.map(e=>-e)),o[1]&&e.cap(d[d.length-1],u(d.length-2),s)}function Y(e,t,n,r,{yaw:i=0,pitch:a=0,roll:o=0,taper:s=1,skip:c=``}={}){let l=new pn().makeRotationFromEuler(new fe(a,i,o,`YXZ`)).elements,u=e=>[l[0]*e[0]+l[4]*e[1]+l[8]*e[2],l[1]*e[0]+l[5]*e[1]+l[9]*e[2],l[2]*e[0]+l[6]*e[1]+l[10]*e[2]],d=(e,r,i)=>{let a=r>0?s:1;return K(t,u([e*n[0]*a,r*n[1],i*n[2]*a]))};for(let[t,n]of[[`x`,[1,0,0]],[`X`,[-1,0,0]],[`y`,[0,1,0]],[`Y`,[0,-1,0]],[`z`,[0,0,1]],[`Z`,[0,0,-1]]]){if(c.includes(t))continue;let i=n[0]?[0,1,0]:[1,0,0],a=fm(n,i),o=(e,t)=>d(n[0]+i[0]*e+a[0]*t,n[1]+i[1]*e+a[1]*t,n[2]+i[2]*e+a[2]*t);e.quad(o(-1,-1),o(1,-1),o(1,1),o(-1,1),r[0],r[1],u(n))}}function xm(e,t,n,r,i,a=`#ffffff`,o=0){let s=mm(fm(n,r)),c=1024,l=U.pic+32+o,u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,i])=>K(K(t,n,e),r,i)),d=[[l,i[0]/c,(i[1]+i[3])/c],[l,(i[0]+i[2])/c,(i[1]+i[3])/c],[l,(i[0]+i[2])/c,i[1]/c],[l,i[0]/c,i[1]/c]];e.quad(...u,a,d,s,[s,s,s,s])}function Sm(e,{indexed:t=!0}={}){let n=e.flat(1/0).filter(Boolean).map(e=>(e instanceof q&&(e=e.done()),e.index&&(e=e.toNonIndexed()),e.attributes.aMat||_m(e,U.plastic),e)),r=[`position`,`normal`,`color`,`aMat`],i=n.reduce((e,t)=>e+t.attributes.position.count,0),a=r.map(()=>new Float32Array(i*3)),s=0;for(let e of[0,1])for(let t of n){let n=r.map(e=>t.attributes[e].array),i=n[3];for(let t=0;t<i.length;t+=9)if(+(i[t]%16==1)===e){for(let e=0;e<4;e++){let r=n[e],i=a[e];for(let e=0;e<9;e++)i[s+e]=r[t+e]}s+=9}}let c=new o;if(!t)return r.forEach((e,t)=>c.setAttribute(e,new N(a[t],3))),c;let l=i,u=new Uint32Array(l),d=new Map,f=[],p=new Int32Array(l).fill(-1),[m,h,g,_]=a,v=(e,t,n,r)=>Math.abs(e[t*3]-e[n*3])<r&&Math.abs(e[t*3+1]-e[n*3+1])<r&&Math.abs(e[t*3+2]-e[n*3+2])<r;for(let e=0;e<l;e++){let t=Math.round(m[e*3]*8e3)+131072+(Math.round(m[e*3+1]*8e3)+131072)*262144+(Math.round(m[e*3+2]*8e3)+65536)*68719476736,n=d.get(t),r=-1;for(let t=n??-1;t>=0;t=p[t])if(v(h,e,f[t],.02)&&v(g,e,f[t],1e-4)&&v(_,e,f[t],1e-5)){r=t;break}r<0&&(r=f.length,f.push(e),p[r]=n??-1,d.set(t,r)),u[e]=r}return r.forEach((e,t)=>{let n=new Float32Array(f.length*3),r=a[t];f.forEach((e,t)=>{n[t*3]=r[e*3],n[t*3+1]=r[e*3+1],n[t*3+2]=r[e*3+2]}),c.setAttribute(e,new N(n,3))}),c.setIndex(new N(f.length>65535?u:new Uint16Array(u),1)),c}var Cm={plate:[0,0,512,108],dest:[0,868,384,72],dest2:[0,944,512,76],taxi:[388,868,180,72],dials:[572,868,256,128],label:[832,868,186,60],dots:[832,932,186,60],gears:[832,994,120,28],fleet:[956,994,66,28]};function wm(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.fillRect(0,0,1024,1024),t.textAlign=`center`,t.textBaseline=`middle`,[`BX 41 LQ`,`AF 07 ZD`,`CJ 93 RT`,`AO 62 VN`,`BH 18 GX`,`CB 55 MU`,`AV 30 JP`,`BR 76 EC`,`AL 24 QH`,`CD 89 FS`,`BM 13 TO`,`AZ 47 BI`,`BT 60 NV`,`CF 05 XL`,`AH 98 DU`,`BQ 32 SA`].forEach((e,n)=>{let r=n%2*512,i=(n>>1)*108;t.fillStyle=`#f3f3ef`,t.fillRect(r,i,512,108),t.strokeStyle=`#15171a`,t.lineWidth=5,t.strokeRect(r+5,i+5,502,98),t.fillStyle=`#1c3f8f`,t.fillRect(r+8,i+8,46,92),t.fillStyle=`#fff`,t.font=`700 30px Arial, sans-serif`,t.fillText(`P`,r+31,i+76),t.fillStyle=`#e8c93a`;for(let e=0;e<12;e++){let n=e/12*sm;t.fillRect(r+29.5+Math.cos(n)*14,i+34+Math.sin(n)*14,3.4,3.4)}t.fillStyle=`#0c0d0f`,t.font=`700 86px "DIN Alternate", "Arial Narrow", Arial, sans-serif`,t.save(),t.translate(r+282,i+58),t.scale(Math.min(1.12,425/t.measureText(e).width),1),t.fillText(e,0,0),t.restore()});let n=(e,n,r,i,a)=>{t.fillStyle=n,t.fillRect(...e),t.fillStyle=r,t.font=a,t.fillText(i,e[0]+e[2]/2,e[1]+e[3]/2+3,e[2]-16)};n(Cm.dest,`#f4efdd`,`#14161a`,`28  Prazeres`,`700 50px "Gill Sans", "Avenir Next", Arial, sans-serif`),n(Cm.taxi,`#f2f1ea`,`#101214`,`TAXI`,`700 56px Arial, sans-serif`);{let e=Cm.dest2;t.fillStyle=`#0a0b0c`,t.fillRect(...e),t.fillStyle=`#ffae2b`,t.font=`700 58px "Arial Narrow", Arial, sans-serif`,t.fillText(`15  Algés`,e[0]+e[2]/2,e[1]+e[3]/2+3),t.fillStyle=`#0a0b0c`;for(let n=0;n<e[2];n+=4)t.fillRect(e[0]+n,e[1],1.4,e[3]);for(let n=0;n<e[3];n+=4)t.fillRect(e[0],e[1]+n,e[2],1.4)}{let[e,n,r,i]=Cm.dials;t.fillStyle=`#08090b`,t.fillRect(e,n,r,i);for(let r of[0,1]){let i=e+66+r*124,a=n+66;t.strokeStyle=`#d8dde0`,t.lineWidth=2;for(let e=0;e<25;e++){let n=om*.8+e/24*om*1.4,r=e%4?48:43;t.beginPath(),t.moveTo(i+Math.cos(n)*r,a+Math.sin(n)*r),t.lineTo(i+Math.cos(n)*53,a+Math.sin(n)*53),t.stroke()}t.strokeStyle=`#ff5a2a`,t.lineWidth=4,t.beginPath(),t.moveTo(i,a),t.lineTo(i-34,a+22),t.stroke()}t.fillStyle=`#7fd0ff`,t.fillRect(e+118,n+40,20,46)}{let[e,n,r,i]=Cm.label;t.fillStyle=`#e9ebe8`,t.fillRect(e,n,r,i),t.fillStyle=`#20262a`,t.font=`700 34px "Avenir Next", Arial, sans-serif`,t.fillText(`lisboa`,e+76,n+27),t.font=`600 15px Arial, sans-serif`,t.fillText(`e-bike  0417`,e+76,n+48),t.fillStyle=`#93d50f`,t.fillRect(e+150,n,36,i)}{let[e,n,r,i]=Cm.dots;t.fillStyle=`#1b1c1e`,t.fillRect(e,n,r,i),t.fillStyle=`#c8cdd0`;for(let r=0;r<12;r++)for(let i=0;i<4;i++)t.beginPath(),t.arc(e+8+r*15.5,n+8+i*15,4.5,0,sm),t.fill()}{let[e,n,r,i]=Cm.gears;t.fillStyle=`#0b0c0e`,t.fillRect(e,n,r,i),t.font=`700 22px Arial, sans-serif`,[`1`,`2`,`3`,`4`,`5`].forEach((r,i)=>{t.fillStyle=i===2?`#a6ef2a`:`#d8dcda`,t.fillText(r,e+14+i*23,n+15)})}{let[e,n,r,i]=Cm.fleet;t.fillStyle=`#fff`,t.fillRect(e,n,r,i),t.fillStyle=`#17191b`,t.font=`700 27px "Gill Sans", Arial, sans-serif`,t.fillText(`574`,e+33,n+16)}let r=new d(e);return r.colorSpace=gt,r.flipY=!1,r.anisotropy=8,r}var Tm=[`#c0c5c8`,[U.metal,.14,0]],Em=[`#a4a9ad`,[U.metal,-.04,0]],eh=[`#202327`,[U.plastic,-.08,0]],th=[`#141517`,[U.plastic,-.02,0]],nh=[`#1a1b1d`,[U.rubber,0,0]],rh=[`#121314`,[U.rubber,0,.35]],ih=[`#7fb80f`,[U.metal,.1,0]],ah=[`#c4953f`,[U.metal,-.05,0]],oh=[`#2b2f33`,[U.paint,0,0]],sh=[`#050506`,[U.plastic,.3,.8]];function ch(e,t,n,r,{n:i=12,seg:a=8,side:o=[0,1,0],caps:s=[!0,!0],line:c=!1,closed:u=!1}={}){let d=t.map(e=>new z(...e)),f=c?null:new l(d,u,`centripetal`),p=c?t.length-+!u:i,m=[],h=[];for(let e=0;e<(u?p:p+1);e++){let r=e/p,i=c?t[e]:f.getPoint(r).toArray(),s=t.length,l=c?mm(K(mm(G(t[u?(e+1)%s:Math.min(e+1,s-1)],i)),mm(G(i,t[u?(e+s-1)%s:Math.max(e-1,0)])))):f.getTangent(r).toArray(),d=mm(G(o,l.map(e=>e*pm(o,l)))),g=fm(l,d),_=typeof n==`function`?n(r):n,[v,y]=Array.isArray(_)?_:[_,_];m.push(i),h.push(Array.from({length:a},(e,t)=>{let n=(t+.5)/a*sm;return K(K(i,d,v*Math.cos(n)),g,y*Math.sin(n))}))}let g=(e,t)=>typeof r==`function`?r(e,t):r;for(let t=0;t<p;t++){let n=(t+1)%h.length,r=hm(m[t],m[n],.5);for(let i=0;i<a;i++){let o=(i+1)%a,s=g(t,i);e.quad(h[t][i],h[n][i],h[n][o],h[t][o],s[0],s[1],G(hm(h[t][i],h[n][o],.5),r))}}return u||(s[0]&&e.cap(h[0],g(0,0),G(m[0],m[1])),s[1]&&e.cap(h[h.length-1],g(p-1,0),G(m[p],m[p-1]))),e}var lh=(e,t,n=2)=>e.flatMap((r,i)=>{if(!i||i===e.length-1)return[r];let a=K(r,mm(G(e[i-1],r)),t),o=K(r,mm(G(e[i+1],r)),t);return Array.from({length:n+1},(e,t)=>{let i=t/n;return hm(hm(a,r,i),hm(r,o,i),i)})}),uh=[-.0785,0,-.0385];function dh(){let e=new q(1),t=new q(.5),n=(e,t,n)=>G([e,t,-n],uh);ch(e,[n(-.0815,0,.0365),n(-.076,-5e-4,.0425),n(-.062,-.0015,.0485),n(-.04,-.0025,.0505),n(-.012,-.0035,.0515),n(.018,-.004,.0515),n(.042,-.004,.0512),n(.056,-.0036,.0528),n(.0625,-.003,.0555)],e=>{let t=Math.exp(-(((e-.965)/.035)**2));return[W(.0066,.0054,cm(e*4,0,1))+.0014*t+(e>.995?-.003:0),W(.0052,.0037,cm(e*4,0,1))+.0024*t+(e>.995?-.003:0)]},Tm,{n:17,seg:8});for(let[e,r,i]of[[-.066,.0474,.0021],[-.0585,.0492,.0018]])J(t,n(e,.0042,r),[0,1,0],[[0,i+8e-4],[.0011,i+6e-4],[.0012,i],[.0013,1e-4]],e=>e>1?sh:Tm,6,[!1,!1]);return Sm([e,t])}function fh(e){let t=new q(.9),n=new q(.5),r=mm(G(e(1),e(0))),i=mm(G(e(0,0,1),e(0))),a=[0,1,0],o=(t,i,a,o=16,s=n)=>J(s,e(t),r,i,a,o,[!0,!0]);{let n=[[-.0585,.0166],[-.058,.0205],[-.0558,.0205],[-.0552,.0174]];for(let e=0;e<2;e++){let t=-.0545+e*.0042;n.push([t,.0182],[t+.0022,.0182],[t+.0026,.017],[t+.0038,.017])}n.push([-.045,.0176],[.036,.0176]);for(let e=0;e<5;e++){let t=.0385+e*.0043;n.push([t,.0184],[t+.0022,.0184],[t+.0026,.0171],[t+.0039,.0171])}n.push([.0605,.0196],[.0635,.0196],[.0645,.0168]),J(t,e(0),r,n,e=>n[e][1]<.0174&&n[e+1][1]<.0174?rh:nh,12,[!1,!1])}o(-.0675,[[0,.0163],[8e-4,.0186],[.0075,.0186],[.0085,.0165]],ih,14),Y(n,K(e(-.0632,.0175,.004),a,0),[.0037,.0032,.0062],ih),J(n,e(-.0632,.0185,.0068),i,[[0,.0026],[.0042,.0026],[.0043,.0014],[.003,1e-4]],e=>e>1?sh:Em,6,[!1,!1]),o(.0642,[[0,.0166],[8e-4,.0184],[.0055,.0184],[.0075,.0165]],ih,14),o(.0717,[[0,.0142],[.0015,.0135],[.0018,.006],[4e-4,1e-4]],e=>e>1?sh:th,12),o(-.0875,[[0,.016],[.0012,.018],[.0148,.018],[.016,.016]],eh,14),ch(t,[e(-.0795,0,.01),e(-.0797,0,.024),e(-.0792,0,.0335),e(-.0785,0,.0445)],e=>[W(.0098,.0078,e),W(.01,.0074,e)],eh,{n:3,seg:8}),J(n,e(-.0785,-.0108,.0385),a,[[0,.0058],[.001,.0072],[.0206,.0072],[.0216,.0058]],eh,10,[!0,!0]),J(n,e(-.0785,.0106,.0385),a,[[0,.0044],[.0022,.0042],[.0027,.0034],[.0028,.002],[.0014,1e-4]],e=>e>2?sh:Em,6,[!1,!1]);for(let t of[.0115,-.0115])Y(n,e(-.0795,t,.0145),[.0052,.0036,.0065],eh,{yaw:-Math.atan2(r[2],r[0])}),J(n,e(-.0795,t,.0205),i,[[0,.0031],[.0024,.0031],[.0025,.0017],[.0012,1e-4]],e=>e>1?sh:Em,6,[!1,!1]);let s=mm(K(K([0,.06,0],r,-1),i,.62)),c=e(-.0835,5e-4,.0345);J(n,c,s,[[0,.0052],[.004,.0054],[.0042,.0042],[.006,.0042],[.0061,.0056],[.0085,.0056],[.0086,.0044],[.0098,.0044],[.0099,.0051],[.0205,.0051],[.0212,.004]],e=>e<1?eh:Em,8,[!1,!0]),J(n,K(c,s,.0205),s,[[0,.0037],[.0105,.0037],[.0112,.0027]],[`#d4d8da`,[U.metal,-.08,0]],8,[!1,!1]);let l=K(c,s,.03),u=[0,1,0];((e,n,r=15,i=[`#17181a`,[U.plastic,-.22,0]])=>ch(t,e,n,i,{n:r,seg:5,side:u,caps:[!1,!1]}))([l,K(l,s,.022),[.106,1.0855,-.877],[.066,1.052,-.905],[.034,.985,-.9],[.0175,.905,-.877],[.0145,.842,-.876]],.0027,15),J(n,[.0146,.858,-.8765],[0,-1,.02],[[0,.0044],[.012,.0044],[.013,.006],[.018,.006]],th,8,[!0,!1]);let d=[t,n,t.mirrored(),n.mirrored()],f=new q(.9),p=new q(.5);{let t=[[0,.0158],[.001,.0186],[.0045,.0186],[.005,.0196],[.0195,.0204],[.021,.0192],[.022,.016]],n=fm(r,a),o=t.map(([t,i],o)=>Array.from({length:32},(s,c)=>{let l=c/32*sm,u=i-(o===3||o===4?c%4<2?0:.0012:0);return K(K(K(e(-.1115),r,t),a,u*Math.cos(l)),n,u*Math.sin(l))}));f.grid(o,e=>e===3?nh:th,(t,n,i)=>{let a=G([t,n,i],e(-.1005)),o=pm(a,r);return K(mm(K(a,r,-o)),r,o>.0095?1:o<-.0105?-1:0)},{loop:!0});let s=e(-.1105,.0185,.003);Y(p,s,[.0125,.0035,.0105],th,{yaw:-Math.atan2(r[2],r[0]),pitch:.42,taper:.86});let c=mm(K(K([0,0,0],a,Math.cos(.42)),i,-Math.sin(.42))),l=mm(G(i,c.map(e=>e*pm(i,c))));xm(p,K(K(s,c,.0038),l,5e-4),r.map(e=>e*.0095),l.map(e=>e*.0052),Cm.gears),ch(f,[e(-.111,-.013,.012),e(-.1175,-.013,.034),[.118,1.055,-.862],[.07,1.028,-.889],[.03,.968,-.892],[.007,.9,-.873],[.005,.842,-.876]],.0024,[`#17181a`,[U.plastic,-.22,0]],{n:13,seg:5,caps:[!1,!1]})}{let t=([e,t,n])=>[-e,t,n],n=t(e(-.1035,.0135,5e-4));Math.atan2(r[2],r[0]);let o=.36,s=[r[0],0,-r[2]],c=mm(K(K([0,0,0],a,Math.cos(o)),[-i[0],0,i[2]],-Math.sin(o))),l=mm(fm(c,s)),u=l.map(e=>l[2]>0?-e:e),d=(e,t,r=0)=>K(K(K(n,s,e),u,t),c,r);J(p,t(e(-.0955)),s,[[0,.0158],[8e-4,.0178],[.0112,.0178],[.012,.0158]],th,16,[!0,!0]);let m=(e,t,n,r,i,a,o,s)=>{let l=(i,a)=>{let o=[];for(let[c,l,u]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let f=0;f<4;f++){let p=(u+f/3)*om/2;o.push(d(e+(c*(n-s)+s*Math.cos(p))*a,t+(l*(r-s)+s*Math.sin(p))*a,i))}return o},u=[l(i,1),l(a-.0014,1),l(a,1-.0014/n)];f.grid(u,o,(n,r,o)=>G([n,r,o],d(e,t,(i+a)/2)),{loop:!0}),p.cap(u[2],o,c)};m(0,0,.0185,.0155,-.012,.006,eh,.006),m(-.0085,.001,.0062,.0098,.004,.0078,[`#2f3338`,[U.rubber,.3,0]],.003),m(.0085,.001,.0062,.0098,.004,.0078,[`#2f3338`,[U.rubber,.3,0]],.003);let h=(e,t,n,r,i)=>{let a=.0081;p.quad(d(e-n,t-r,a),d(e+n,t-r,a),d(e+n,t+r,a),d(e-n,t+r,a),i[0],i[1],c)},g=[`#e4e8e6`,[U.plastic+32,0,0]];h(-.0085,.001,.0032,6e-4,g),h(.0085,.001,.0032,6e-4,g),h(.0085,.001,6e-4,.0032,g),h(0,.0118,.0018,9e-4,[`#a6ef2a`,[U.light+32,1.5,0]]),ch(f,[d(.0185,.006,-.006),d(.027,.014,-.006),[-.108,1.071,-.862],[-.066,1.036,-.886],[-.028,.968,-.89],[-.0065,.9,-.873],[-.0045,.842,-.876]],.0019,[`#17181a`,[U.plastic,-.22,0]],{n:13,seg:4,caps:[!1,!1]})}Y(p,[0,.93,-.8845],[.0265,.0035,.0058],th,{pitch:.3});{let e=[.106,1.0655,-.812],t=mm([.1,.93,.33]),n=Array.from({length:7},(e,t)=>{let n=t/6*om/2;return[.0125+.0168*Math.sin(n),.0262*Math.cos(n)+5e-4]});J(p,K(e,[1,.33,.33],-.006),[1,.33,.33],[[0,.0142],[.001,.0158],[.011,.0158],[.012,.0142]],th,14,[!0,!0]),J(f,e,t,[[.008,.008],[.0165,.0095],[.0175,.022],[.0185,.024]],eh,14,[!1,!1]),J(f,K(e,t,.0068),t,[[.0098,.0268],[.0104,.0277],[.0122,.0277],...n],e=>e>7?[`#8d6a2c`,[U.metal,.05,0]]:ah,20,[!1,!1]),J(p,K(e,t,.0355),t,[[0,.0038],[.0016,.0036],[.0022,.0026]],Em,8,[!1,!0]),ch(f,[K(K(e,t,.0145),[.022,0,.012]),K(K(e,t,.0155),[.029,0,.02]),K(K(e,t,.017),[.029,0,.033])],e=>[.0021,.003+.003*e],th,{n:5,seg:6})}return[...d,f,p]}var ph=[.084,.056];function mh(){let e=new q(.7),t=new q(.5),n=(e,t,n,r)=>{let i=[];for(let[a,o,s]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let c=0;c<5;c++){let l=(s+c/4)*om/2;i.push([a*(t-r)+r*Math.cos(l),e,o*(n-r)+r*Math.sin(l)])}return i};e.grid([n(-.013,.036,.024,.008),n(-.009,.045,.031,.009),n(.002,.0495,.0355,.01),n(.0062,.0495,.0355,.01),n(.0082,.0478,.0338,.0088),n(.0082,.0442,.0302,.0056),n(.0072,.0434,.0294,.005)],e=>e>3?[`#101113`,[U.rubber,.3,0]]:e===2?[`#33383d`,[U.metal,.2,0]]:eh,(e,t,n)=>t>.0075?Math.hypot(e/.0438,n/.0298)<1.02&&t<.0079?[-e,.004,-n]:[e*.2,.05,n*.2]:[e,t<-.006?-.03:0,n],{loop:!0}),e.cap(n(.0072,.0434,.0294,.005),[`#05070a`,[U.rubber,.3,0]],[0,1,0]);for(let e of[-.03,0,.03])Y(t,[e,.0026,.0362],[.0075,.0022,.0012],e?[`#3d4247`,[U.rubber,.2,0]]:[`#8fce12`,[U.rubber,.3,0]]);return[e,t]}function hh(){let e=new q(1.45),t=new q(.55),n={y:.945,w:.185,d:.1375,z:-1.072,r:.055},r={y:.794,w:.1425,d:.1025,z:-1.062,r:.04},i=e=>{let t={};for(let i in n)t[i]=W(r[i],n[i],e);return t},a=(e,t=5)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([n,r],i)=>Array.from({length:t+1},(a,o)=>{let s=(i+o/t)*om/2;return[n*(e.w-e.r)+e.r*Math.cos(s),e.y,e.z+r*(e.d-e.r)+e.r*Math.sin(s)]})),o=(t,n,r,o,s=0)=>ch(e,a({...i(t),y:i(t).y+s},o),n,oh,{line:!0,closed:!0,seg:r,side:[0,1,0]});o(1,.0056,7,5),o(.9,.0024,5,3),o(.62,.0021,5,3),o(.33,.0021,5,3),o(0,.0034,5,3);let s=.0021,c=(t,n,r,i)=>ch(e,lh([t,n,r,i],.016),s,oh,{line:!0,seg:5,side:[.3,.2,1],caps:[!1,!1]});for(let e=0;e<6;e++){let t=(e-2.5)/2.5,i=n.z+t*(n.d-n.r),a=r.z+t*(r.d-r.r*.75);c([n.w,n.y,i],[r.w,r.y,a],[-r.w,r.y,a],[-n.w,n.y,i])}for(let e=0;e<9;e++){let t=(e-4)/4,i=t*(n.w-n.r),a=t*(r.w-r.r*.75);c([i,n.y,n.z+n.d],[a,r.y+.004,r.z+r.d],[a,r.y+.004,r.z-r.d],[i,n.y,n.z-n.d])}for(let t of[1,-1])for(let i of[1,-1])for(let a of[.3,.7]){let o=e=>[t*(e.w-e.r+e.r*Math.cos(a*om/2)),e.y,e.z+i*(e.d-e.r+e.r*Math.sin(a*om/2))];ch(e,[o(n),o(r)],s,oh,{line:!0,seg:5,side:[.3,0,1],caps:[!1,!1]})}let l=[0,.868,-1.2035],u=-.215,d=[0,+-Math.sin(.215),-Math.cos(u)],f=[0,Math.cos(u),Math.sin(u)],p=(e,t,n)=>K(K(K(l,[1,0,0],e),f,t),d,n);Y(t,l,[.1,.0425,.0028],[`#e9ebe8`,[U.paint,0,0]],{pitch:u}),xm(t,p(0,.004,.0031),[-.094,0,0],f.map(e=>e*.0303),Cm.label),Y(t,p(0,0,-.0036),[.0965,.039,.001],eh,{pitch:u});for(let e of[-.062,0,.062])Y(t,p(e,0,-.0052),[.0018,.035,.0012],eh,{pitch:u});for(let e of[-.035,.035])Y(t,p(e,.012,-.0085),[.0095,.0055,.0042],th,{pitch:u}),J(t,p(e,.012,-.0127),d.map(e=>-e),[[0,.0033],[.0022,.0031],[.0023,.0018],[.0012,1e-4]],e=>e>1?sh:Em,6,[!1,!1]);let m=[`#8f9599`,[U.metal,.1,0]];for(let t of[1,-1])ch(e,[[t*.03,.8,-.905],[t*.05,.789,-.95],[t*.055,.784,-1],[t*.055,.784,-1.155]],.0062,m,{n:6,seg:7}),ch(e,[[t*.078,.346,-1.1],[t*.078,.5,-1.104],[t*.074,.72,-1.11],[t*.058,.782,-1.112]],.0052,m,{n:6,seg:6});return[e,t]}var gh=Math.PI,_h=gh*2,vh=(()=>{let e=new Map;return t=>t instanceof n?t:e.get(t)??(e.set(t,new n(t)),e.get(t))})();function yh(e,t=.7){e.index&&(e=e.toNonIndexed());let n=e.attributes.position.array,r=n.length/9,i=new Float64Array(r*3),a=new Float64Array(r*3),o=new Map,s=e=>`${Math.round(n[e]*2e4)},${Math.round(n[e+1]*2e4)},${Math.round(n[e+2]*2e4)}`,c=Array(r*3);for(let e=0;e<r;e++){let t=e*9,r=n[t+3]-n[t],l=n[t+4]-n[t+1],u=n[t+5]-n[t+2],d=n[t+6]-n[t],f=n[t+7]-n[t+1],p=n[t+8]-n[t+2],m=l*p-u*f,h=u*d-r*p,g=r*f-l*d,_=Math.hypot(m,h,g)||1;i.set([m,h,g],e*3),a.set([m/_,h/_,g/_],e*3);for(let n=0;n<3;n++){let r=s(t+n*3),i=o.get(r);i||o.set(r,i=[]),i.push(e),c[e*3+n]=i}}let l=new Float32Array(n.length),u=Math.cos(t);for(let e=0;e<r;e++)for(let t=0;t<3;t++){let n=0,r=0,o=0,s=e*3;for(let e of c[s+t]){let t=e*3;a[t]*a[s]+a[t+1]*a[s+1]+a[t+2]*a[s+2]>=u&&(n+=i[t],r+=i[t+1],o+=i[t+2])}let d=Math.hypot(n,r,o);l.set(d>0?[n/d,r/d,o/d]:[a[s],a[s+1],a[s+2]],e*9+t*3)}return e.setAttribute(`normal`,new N(l,3)),e}function bh(e,t,{crease:n=.7,flip:r=`auto`}={}){let i=e.length/9;if(r===`auto`||r===`inner`){let t=0,n=0,i=0,a=0,o=e.length/3;for(let r=0;r<e.length;r+=3)t+=e[r]/o,n+=e[r+1]/o,i+=e[r+2]/o;for(let r=0;r<e.length;r+=9){let o=[e[r]-t,e[r+1]-n,e[r+2]-i],s=[e[r+3]-t,e[r+4]-n,e[r+5]-i],c=[e[r+6]-t,e[r+7]-n,e[r+8]-i];a+=o[0]*(s[1]*c[2]-s[2]*c[1])+o[1]*(s[2]*c[0]-s[0]*c[2])+o[2]*(s[0]*c[1]-s[1]*c[0])}r=a<0!=(r===`inner`)}let a=new Float32Array(e),s=new Float32Array(e.length);if(r)for(let e=0;e<a.length;e+=9)for(let t=0;t<3;t++){let n=a[e+3+t];a[e+3+t]=a[e+6+t],a[e+6+t]=n}for(let e=0;e<i;e++){let n=vh(t[e]);for(let t=0;t<3;t++)s.set([n.r,n.g,n.b],e*9+t*3)}let c=new o;return c.setAttribute(`position`,new N(a,3)),yh(c,n),c.setAttribute(`color`,new N(s,3)),c}function xh(e,t,{loop:n=!1,ring:r=!1,caps:i=[!1,!1],crease:a=.7,flip:o=`auto`}={}){let s=[],c=[],l=e.length,u=e[0].length,d=typeof t==`function`?t:()=>t,f=(e,t)=>Math.abs(e[0]-t[0])+Math.abs(e[1]-t[1])+Math.abs(e[2]-t[2])<1e-7,p=(e,t,n,r)=>{f(e,t)||f(t,n)||f(e,n)||(s.push(...e,...t,...n),c.push(r))};for(let t=0;t<(r?l:l-1);t++)for(let r=0;r<(n?u:u-1);r++){let n=d(t,r);if(n==null)continue;let i=e[t][r],a=e[(t+1)%l][r],o=e[(t+1)%l][(r+1)%u],s=e[t][(r+1)%u];p(i,a,o,n),p(i,o,s,n)}return[[i[0],e[0],1],[i[1],e[l-1],-1]].forEach(([e,t,n],r)=>{if(!e)return;let i=[0,1,2].map(e=>t.reduce((t,n)=>t+n[e],0)/u),a=e===!0?d(r?l-2:0,0):e;for(let e=0;e<u;e++){let r=t[e],o=t[(e+1)%u];n>0?p(i,r,o,a):p(i,o,r,a)}}),bh(s,c,{crease:a,flip:o})}var Sh=e=>new z(...e);function Ch(e,t,n,{n:r=12,seg:i=8,side:a=[1,0,0],closed:o=!1,line:s=!1,caps:c=[!0,!0],crease:u=.9,pow:d=1}={}){let f=e.map(Sh),p=s?null:new l(f,o,`centripetal`),m=[],h=s?f.length-1:r,g=o?h-1:h,_=Sh(a);for(let e=0;e<=g;e++){let n=e/h,r=s?f[e]:p.getPoint(n),a=s?f[Math.min(e+1,f.length-1)].clone().sub(f[Math.max(e-1,0)]).normalize():p.getTangent(n),o=_.clone().addScaledVector(a,-_.dot(a)).normalize(),c=a.clone().cross(o),l=typeof t==`function`?t(n):t,[u,g]=Array.isArray(l)?l:[l,l];m.push(Array.from({length:i},(e,t)=>{let n=(t+.5)/i*_h,a=Math.cos(n),s=Math.sin(n),l=u*Math.sign(a)*Math.abs(a)**d,f=g*Math.sign(s)*Math.abs(s)**d;return[r.x+o.x*l+c.x*f,r.y+o.y*l+c.y*f,r.z+o.z*l+c.z*f]}))}return xh(m,n,{loop:!0,ring:o,caps:o?[!1,!1]:c,crease:u})}var wh=(e,t,n,r,i=12,a=.6)=>{let o=Sh(e),s=Sh(t).sub(o).normalize(),c=Math.abs(s.x)>.9?new z(0,0,1):new z(1,0,0);c.addScaledVector(s,-c.dot(s)).normalize();let l=s.clone().cross(c);return xh(n.map(([e,t])=>Array.from({length:i},(n,r)=>{let a=r/i*_h,u=t*Math.cos(a),d=t*Math.sin(a);return[o.x+s.x*e+c.x*u+l.x*d,o.y+s.y*e+c.y*u+l.y*d,o.z+s.z*e+c.z*u+l.z*d]})),r,{loop:!0,caps:[!0,!0],crease:a})},Th=(e,t,n,{loop:r=!1,crease:i=.7,flip:a=`auto`}={})=>xh(Array.from({length:n},(t,r)=>{let i=r/n*_h,a=Math.cos(i),o=Math.sin(i);return e.map(([e,t])=>[e,t*a,t*o])}),t,{loop:r,ring:!0,crease:i,flip:a});function Eh(e,t,n,r,{holes:i=[],bevel:a=.003,bevelSeg:o=2,crease:s=.6}={}){let c=new m(e.map(e=>new it(...e)));for(let e of i)c.holes.push(new I(e.map(e=>new it(...e))));let l=new w(c,{depth:Math.max(t-2*a,1e-4),bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelOffset:-a,bevelSegments:o});return l.deleteAttribute(`uv`),(l=l.index?l.toNonIndexed():l).translate(0,0,-t/2+a),l.rotateY(gh/2),l.translate(n,0,0),vt(yh(l,s),r)}function eg(e,t,n,r,i,a=0,o=0,s=0,c=[0,0,0],l=2){let u=[],d=(t,i)=>{let a=[],o=Math.max(r-t,1e-4),s=e/2-t-o,c=n/2-t-o;return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([e,t],n)=>{for(let r=0;r<=l;r++){let u=(n+r/l)*gh/2;a.push([e*s+o*Math.cos(u),i,t*c+o*Math.sin(u)])}}),a};for(let e=0;e<=l;e++){let n=e/l*gh/2;u.push(d(r*.98*(1-Math.sin(n)),-t/2+r*(1-Math.cos(n))))}for(let e=l;e>=0;e--){let n=e/l*gh/2;u.push(d(r*.98*(1-Math.sin(n)),t/2-r*(1-Math.cos(n))))}return an(xh(u,i,{loop:!0,caps:[!0,!0],crease:.8}),a,o,s,c)}function tg(e){let t=e.clone();for(let e of[`position`,`normal`]){let n=t.attributes[e].array;for(let e=0;e<n.length;e+=3)n[e]=-n[e]}for(let e of Object.keys(t.attributes)){let n=t.attributes[e].array;for(let e=0;e<n.length;e+=9)for(let t=0;t<3;t++){let r=n[e+3+t];n[e+3+t]=n[e+6+t],n[e+6+t]=r}}return t}var X={white:`#eef0ee`,grey:`#c3c8ca`,mid:`#8d9498`,dark:`#33373b`,black:`#17181a`,rubber:`#1c1c1e`,lime:`#93d50f`,alu:`#b4babf`,steel:`#9aa1a7`,amber:`#f08a1a`,red:`#c8161a`},ng=.34,rg=20*gh/180,ig=.055,ag=Math.cos(rg),og=Math.sin(rg),sg=(.44+ig*og)/ag,cg=[0,.78,-1.1+sg*og+ig*ag],lg=[0,.285,-.455],ug=.165,dg=.152,fg=[0,.95,-.225],pg=[.272,1.081,-.728],mg=14*gh/180,hg=(e,t=0,n=0)=>[n,cg[1]+e*ag+t*og,cg[2]+e*og-t*ag],gg=e=>(e.translate(-cg[0],-cg[1],-cg[2]),e.rotateX(-rg),e),_g=([e,t,n])=>{let r=t-cg[1],i=n-cg[2];return[e,r*ag+i*og,-r*og+i*ag]};function vg(e){let t=[[.0135,.2905],[.0225,.301],[.0265,.314],[.0235,.328],[.0135,.3375]],n=Th([...t.map(([e,t])=>[-e,t]),[0,ng],...t.slice().reverse()],(e,t)=>t===0||t===9?X.rubber:t===1||t===8?`#8f9496`:t===4||t===5?e%2?`#29292b`:`#141416`:t===3||t===6?e%2?`#141416`:`#29292b`:X.rubber,48);{let e=n.attributes.position.array;for(let t=0;t<e.length;t+=3){let n=Math.abs(e[t]),r=Math.hypot(e[t+1],e[t+2]);if(n<.012||n>.025||r<.32)continue;let i=Math.round((Math.atan2(e[t+2],e[t+1])/_h+1)*48)%2?1-.0022/r:1;e[t+1]*=i,e[t+2]*=i}}let r=Th([[.0135,.2915],[.015,.283],[.011,.2715],[0,.268],[-.011,.2715],[-.015,.283],[-.0135,.2915]],X.grey,48,{flip:`inner`}),i=e?.052:.036,a=e?.03:.032,o=[];for(let t=0;t<32;t++){let n=t/32*_h,r=t%2?1:-1,s=n+((t>>1)%2?1:-1)*(e?.42:.62),c=[r*a,i*Math.cos(s),i*Math.sin(s)],l=[r*.003,.27*Math.cos(n),.27*Math.sin(n)];o.push(Ch([c,l],.0015,`#c9cdd0`,{line:!0,seg:3,caps:[!1,!1],side:[1,0,0]}))}let s=e?wh([-.055,0,0],[1,0,0],[[0,.007],[.008,.009],[.012,.03],[.018,.05],[.024,.056],[.03,.056],[.034,.051],[.076,.051],[.08,.056],[.086,.056],[.092,.05],[.098,.03],[.102,.009],[.11,.007]],e=>e>2&&e<10?X.mid:X.dark,18):wh([-.062,0,0],[1,0,0],[[0,.007],[.008,.009],[.012,.04],[.026,.044],[.028,.04],[.034,.028],[.09,.028],[.096,.038],[.1,.038],[.103,.024],[.124,.007]],e=>e>3&&e<8?X.alu:X.dark,14),c=[.9,.9+gh].map(e=>an(R(.007,.022,.062,`#f0a236`,0,.19),0,0,0,[e,0,0])),l=ln([0,.268,0],[0,.236,0],.003,X.black,5);return Ct(n,r,o,s,c,l)}var yg=e=>e*gh/180,bg=(e,t,n,r=0)=>[r,e[1]+t*Math.sin(yg(n)),e[2]-t*Math.cos(yg(n))];function xg(e,t,n,r,i,a,o){let s=[-1,-.8,-.42,0,.42,.8,1],c=e=>t-.017*Math.abs(e)**3;return xh(Array.from({length:i+1},(t,o)=>{let l=n+(r-n)*o/i,u=a*(o===0||o===i?.72:1);return[...s.map(t=>bg(e,c(t),l,t*u)),...s.slice().reverse().map(t=>bg(e,c(t)-.0035,l,t*(u-.002)))]}),o,{loop:!0,caps:[!0,!0],crease:.75})}function Sg(){let e=[0,ng,0],t=[],n=[hg(0,-.012),[0,.655,-.815],[0,.52,-.725],[0,.405,-.63],[0,.325,-.535],[0,.29,-.445]];t.push(Ch(n,e=>[.03+.012*Math.sin(gh*Math.min(1,e*1.15)),.036+.02*Math.sin(gh*Math.min(1,e*1.1))],(e,t)=>t===15||t===7?e>4&&e<15?X.lime:X.white:t>1&&t<5&&e>9&&e<13?X.dark:X.white,{n:20,seg:16,pow:.8})),t.push(wh(hg(-.088),hg(1),[[0,.029],[.004,.031],[.014,.031],[.016,.028],[.15,.028],[.152,.031],[.162,.031],[.166,.028]],e=>e<3||e>4?X.dark:X.white,18));let r=t.splice(0),i=e=>[0,e,lg[2]+(e-lg[1])*(fg[2]-lg[2])/(fg[1]-lg[1])];t.push(wh(i(.25),i(1),[[0,.022],[.44,.022],[.441,.0195]],X.white,16)),t.push(wh(i(.655),i(1),[[0,.024],[.002,.026],[.026,.026],[.028,.024]],X.dark,14)),t.push(Ch([[.02,i(.667)[1],i(.667)[2]+.012],[.042,.667,i(.667)[2]+.006],[.048,.664,i(.667)[2]-.04]],e=>[.0045,.007-.002*e],X.lime,{n:6,seg:6,side:[1,0,.2]})),t.push(wh(i(.68),i(1),[[0,.0145],[.215,.0145]],X.alu,14)),t.push(Ch([[0,.375,-.592],[0,.42,-.5],[0,.475,i(.475)[2]-.01]],e=>[.012,.014],X.white,{n:8,seg:10}));for(let e of[1,-1])t.push(Ch([[e*.03,.29,-.43],[e*.05,.3,-.33],[e*.062,.33,-.05],[e*.064,ng,.01]],e=>[.009,.013-.004*e],X.white,{n:7,seg:7})),t.push(Ch([[e*.018,.63,i(.63)[2]+.012],[e*.05,.585,-.26],[e*.062,.47,-.12],[e*.064,.345,.004]],e=>.0095-.002*e,X.white,{n:8,seg:7})),t.push(wh([e*.056,ng,0],[e,ng,0],[[0,.02],[.004,.022],[.012,.022],[.014,.012],[.024,.011],[.026,.007]],e=>e>2?X.steel:X.white,10));t.push(wh([-.042,lg[1],lg[2]],[1,lg[1],lg[2]],[[0,.024],[.003,.028],[.081,.028],[.084,.024]],X.white,16)),t.push(xg(e,.366,-8,196,23,.036,(e,t)=>e>20?X.lime:X.white));let a=(e,t,n,r,i)=>[...Array.from({length:i+1},(e,a)=>{let o=yg(n+(r-n)*a/i);return[Math.cos(o)*t,ng+Math.sin(o)*t]}),...Array.from({length:i+1},(t,a)=>{let o=yg(r+(n-r)*a/i);return[Math.cos(o)*e(a/i),ng+Math.sin(o)*e(a/i)]})];for(let n of[1,-1])t.push(Eh(a(e=>.215+.1*Math.abs(e-.5)**1.5*2,.356,32,158,11),.004,n*.0385,X.grey,{bevel:.0012,bevelSeg:1})),t.push(Eh(a(()=>.318,.332,40,150,9),.0016,n*.0412,X.lime,{bevel:0})),t.push(ln([n*.06,ng,.006],bg(e,.352,176,n*.036),.0024,X.steel,5));let o=bg(e,.374,152);t.push(eg(.05,.034,.024,.008,X.dark,o[0],o[1],o[2],[yg(28),0,0]),eg(.04,.024,.012,.005,X.red,o[0],o[1]+.006,o[2]+.011,[yg(28),0,0]));let s=-lg[2],c=lg[1],l=.112,u=.052,d=[],f=Math.atan2(ng-c,-s),p=Math.acos(.060000000000000005/Math.hypot(s,ng-c));for(let e=0;e<=17;e++){let t=f+p+(_h-2*p)*e/17;d.push([s+l*Math.cos(t),c+l*Math.sin(t)])}for(let e=0;e<=7;e++){let t=f-p+2*p*e/7;d.push([u*Math.cos(t),ng+u*Math.sin(t)])}t.push(Eh(d,.024,.066,X.white,{holes:[((e,t)=>Array.from({length:t},(n,r)=>[s+e*Math.cos(-r/t*_h),c+e*Math.sin(-r/t*_h)]))(.066,20)],bevel:.006,bevelSeg:1}));let m=[[s-.1,c+.045],[s-.13,c+.032],[.07,.328],[.07,.35200000000000004]];t.push(Eh(m,.0016,.0786,X.lime,{bevel:0})),t.push(Ch([[-.045,.285,-.4],[-.075,.255,-.36],[-.082,.235,-.12]],.0085,X.dark,{n:8,seg:7})),t.push(eg(.05,.03,.05,.008,X.dark,0,.262,-.398));let h=[],g=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<=14;e++){let t=e/14,n=fg[2]-.15+.275*t,r=Math.sqrt(Math.max(.02,1-Math.max(0,(t-.86)/.14)**2))*Math.sqrt(Math.max(.05,1-Math.max(0,(.1-t)/.1)**2)),i=(.024+.074*g(.28,.85,t))*(.35+.65*r),a=.952+.012*g(.55,1,t)-.008*(1-r)+.004*(1-t),o=.034+.02*g(.3,.8,t);h.push(Array.from({length:16},(e,s)=>{let c=s/16*_h,l=Math.cos(c),u=Math.sin(c),d=.007*Math.exp(-((l/.35)**2))*g(.2,.6,t);return[i*Math.sign(l)*Math.abs(l)**.8,u>=0?a-.018*(1-u**.7)-(u>.5?d:0):a-.018+o*r*u*(1-.35*l*l),n]}))}t.push(xh(h,(e,t)=>t===7||t===0||t===15||t===8?`#3a3d41`:`#232528`,{loop:!0,caps:[!0,!0],crease:1.1}));for(let e of[1,-1])t.push(Ch([[e*.012,.918,fg[2]-.11],[e*.02,.9,fg[2]-.05],[e*.022,.9,fg[2]+.03],[e*.04,.905,fg[2]+.085]],.0035,X.steel,{n:8,seg:5})),t.push(wh([e*.045,.895,fg[2]+.085],[e*.045,2,fg[2]+.085],[[0,.013],[.007,.016],[.012,.013],[.019,.016],[.024,.013],[.031,.016],[.036,.013]],X.dark,9,.4));return t.push(eg(.052,.026,.036,.007,X.dark,0,.899,fg[2]-.004)),[Ct(r),Ct(t)]}var Cg=[[0,1.05,-.822],[.045,1.05,-.822],[.085,1.056,-.819],[.125,1.071,-.803],[.165,1.08,-.776],[.205,1.081,-.746]],wg=(e,t=0,n=0)=>[pg[0]+e*Math.cos(mg)-n*Math.sin(mg),pg[1]+t,pg[2]+e*Math.sin(mg)-n*Math.cos(mg)];function Tg(){let e=wg(.071),t=[...Cg,wg(-.02),e];return Ch([...t.slice(1).reverse().map(([e,t,n])=>[-e,t,n]),...t],e=>Math.abs(e-.5)<.06?.0155:.0122,`#c9cdd0`,{n:26,seg:10,side:[0,1,0]})}var Eg=[[0,1.0935,-.799],yg(33)];function e_(){let e=[],t=[0,ng,-1.1],n=(e,t=0,n=0)=>hg(e,t,n);for(let r of[1,-1]){e.push(Ch([n(-.112,0,r*.046),n(-.2,.001,r*.052),n(-.33,.012,r*.058),n(-sg+.05,.04,r*.061),[r*.061,ng,-1.1]],e=>[.0115-.003*e,.0165-.0065*e],X.white,{n:10,seg:10})),e.push(wh([r*.052,ng,-1.1],[r,ng,-1.1],[[0,.016],[.003,.018],[.016,.018],[.018,.012],[.03,.011],[.032,.006]],e=>e>2?X.steel:X.white,12));for(let[n,i]of[[166,.348],[58,.349]])e.push(ln([r*.07,ng,-1.1],bg(t,i,n,r*.034),.0022,X.steel,5))}e.push(Ch([n(-.125,0,-.05),n(-.106,0,-.03),n(-.1,0,0),n(-.106,0,.03),n(-.125,0,.05)],()=>[.015,.018],X.white,{n:8,seg:10,side:[0,1,0]})),e.push(xg(t,.364,38,196,22,.036,(e,t)=>e>18?X.lime:e===0?X.grey:X.white)),e.push(wh(n(.079),n(1),[[0,.029],[.004,.0305],[.018,.0275],[.022,.022],[.06,.0205],[.19,.0205],[.2,.0225],[.216,.0225],[.222,.019],[.2235,1e-4]],e=>e<3||e>5?X.dark:X.grey,20)),e.push(wh(n(.115),n(1),[[0,.0212],[.001,.0222],[.011,.0222],[.012,.0212]],X.lime,18));let r=Cg[0];e.push(Ch([n(.268),[0,1.044,-.803],[0,r[1]-5e-4,r[2]+.006]],e=>[.021-.002*e,.0185],X.dark,{n:6,seg:14})),e.push(wh([-.027,r[1],r[2]],[1,r[1],r[2]],[[0,.0185],[.002,.0215],[.052,.0215],[.054,.0185]],X.dark,18));for(let t of[-.017,.017])e.push(wh([t,r[1]+.012,r[2]-.014],[t,r[1]+.612,r[2]-.714],[[0,.0045],[.008,.0045],[.0085,.003]],X.steel,7));e.push(eg(.03,.03,.024,.005,X.black,0,1.074,-.806,[yg(30),0,0],1));let i=[0,.752,-1.155];e.push(wh(i,[0,.745,-2],[[0,.012],[.006,.024],[.02,.031],[.04,.034],[.046,.034],[.047,.029]],X.dark,16)),e.push(wh([i[0],i[1]-3e-4,i[2]-.044],[0,.745,-2],[[0,.0305],[.004,.029],[.007,.018],[.008,.001]],`#fff6da`,16)),e.push(eg(.018,.03,.022,.004,X.dark,0,.78,-1.165,[0,0,0],1)),e.push(Tg());for(let t of[-.019,.019])for(let[n,i]of[[.0135,-.0172],[-.0135,-.0172]])e.push(wh([t,r[1]+n,r[2]+i+.004],[t,r[1]+n,r[2]-1],[[0,.0042],[.0072,.0042],[.0078,.003]],X.steel,8));let a=mh().map(e=>an(e.done(),...Eg[0],[Eg[1],0,0],1.16));return gg(Sm([a_(Ct(e.flat(1/0))),fh(wg),a,hh()]))}function t_(){let e=[],t=.09,n=ug;e.push(wh([-.09,0,0],[1,0,0],[[0,.011],[2*t,.011]],X.steel,10));for(let r of[1,-1])e.push(Ch([[r*.086,r*.014,0],[r*t,0,0],[r*.094,-r*n*.5,0],[r*.098,-r*n,0],[r*.098,-r*.17700000000000002,0]],e=>[.0065,e<.02||e>.98?.009:.0165-.005*e],X.alu,{n:7,seg:8,pow:.8})),e.push(wh([r*.086,0,0],[r*9,0,0],[[0,.018],[.012,.018],[.014,.012],[.015,.001]],e=>e?X.dark:X.alu,12)),e.push(ln([r*.094,-r*n,0],[r*.122,-r*n,0],.0065,X.steel,8));let r=Array.from({length:64},(e,t)=>{let n=t/64*_h,r=t%2?.0795:.085;return[r*Math.cos(n),r*Math.sin(n)]}),i=Array.from({length:24},(e,t)=>{let n=-t/24*_h;return[.064*Math.cos(n),.064*Math.sin(n)]});e.push(Eh(r,.004,.064,X.steel,{holes:[i],bevel:0}));for(let t=0;t<5;t++)e.push(an(R(.006,.054,.013,X.alu,.066,.014),0,0,0,[t/5*_h,0,0]));return Ct(e.flat())}function n_(){let e=[wh([-.05,0,0],[1,0,0],[[0,.009],[.002,.012],[.098,.012],[.1,.009]],X.dark,10)];for(let t of[-.036,.036])e.push(eg(.094,.022,.016,.005,X.black,0,0,t),R(.05,.012,.003,X.amber,0,-.006,Math.sign(t)*.0445));for(let t of[-.042,.042])e.push(R(.01,.016,.06,X.black,t,-.008));for(let t of[-.02,.02])e.push(R(.012,.018,.058,`#3b3e41`,t,-.009));return Ct(e)}var r_=()=>({head:[...cg],tilt:rg,axle:_g([0,ng,-1.1]),bb:[...lg],crankLen:ug,rear:[0,ng,0],gripL:_g([-pg[0],pg[1],pg[2]]),gripR:_g(pg),saddle:[...fg],pedalX:dg,gripSweep:mg,lever:[...uh]});function i_(e){let t=new q(1),n=Cm.label,r=[n[0],n[1],148,n[3]];if(!e){for(let e of[1,-1])xm(t,[e*.0416,.615,0],[0,0,-e*.056],[0,.0225,0],r,X.grey);return t}let i=new l([hg(0,-.012),[0,.655,-.815],[0,.52,-.725],[0,.405,-.63],[0,.325,-.535],[0,.29,-.445]].map(Sh),!1,`centripetal`),a=(e,t,n)=>{let r=i.getPoint(e),a=i.getTangent(e),o=[0,-a.z,a.y];return[n*(.03+.012*Math.sin(gh*Math.min(1,e*1.15))+.0012-.004*t*t),r.y+Math.abs(o[1])*t*.017,r.z+(o[1]>0?o[2]:-o[2])*t*.017]};for(let e of[1,-1])for(let n=0;n<6;n++)for(let[i,o]of[[-1,0],[0,1]]){let s=e=>.2+.24*e/6,c=1024,l=(t,n)=>{let i=e>0?1-t/6:t/6;return[U.pic+32,(r[0]+i*r[2])/c,(r[1]+(1-(n+1)/2)*r[3])/c]};t.quad(a(s(n),i,e),a(s(n+1),i,e),a(s(n+1),o,e),a(s(n),o,e),`#ffffff`,[l(n,i),l(n+1,i),l(n+1,o),l(n,o)],[e,0,0])}return t}var a_=e=>vm(e,[[[X.white,X.lime,X.grey,X.mid],U.paint],[[`#c9cdd0`,X.alu],U.metal,.1],[X.steel,U.metal],[[X.rubber,`#29292b`,`#141416`],U.rubber],[`#8f9496`,U.rubber,.5],[X.amber,U.plastic,-.35],[`#f0a236`,U.plastic,-.35],[X.red,U.light,1.1],[`#fff6da`,U.light,1.2],[[`#232528`,`#3a3d41`],U.cloth,1]],[U.plastic,-.05,0]),o_=()=>{let e=Sg(),t=dh(),n=new re(...ph).rotateX(-gh/2).translate(0,.0076,0);return{frame:Sm([a_(e[0]),i_(!0)]),back:Sm([a_(e[1]),i_(!1)]),fork:e_(),frontWheel:Sm([a_(vg(!0))]),rearWheel:Sm([a_(vg(!1))]),crank:Sm([a_(t_())]),pedal:Sm([a_(n_())]),leverR:t,leverL:Sm([tg(t.toNonIndexed())]),screen:gg(an(n,...Eg[0],[Eg[1],0,0],1.16)),basis:r_()}};function s_(e=!0){let t=[],n=[0,ng,-1.1],r=[0,ng,0],i={seg:3,caps:[!1,!1],line:!0};for(let e of[n,r]){let n=[Th([[-.022,.313],[0,.34],[.022,.313],[0,.285]],(e,t)=>t<2?X.rubber:`#6d7274`,16,{loop:!0,crease:1.2})];for(let e=0;e<6;e++){let t=e/6*_h;n.push(Ch([[0,0,0],[0,.29*Math.cos(t),.29*Math.sin(t)]],.0028,X.grey,i))}n.push(wh([-.05,0,0],[1,0,0],[[0,.03],[.1,.03]],X.mid,4)),t.push(n.map(t=>t.translate(...e)))}let a=(e,t,n,r)=>xh(Array.from({length:r+1},(i,a)=>{let o=t+(n-t)*a/r;return[bg(e,.35,o,-.036),bg(e,.367,o,0),bg(e,.35,o,.036)]}),e=>e>=r-1?X.lime:X.white,{loop:!0,crease:1});t.push(a(n,38,190,7),a(r,0,190,7)),t.push(Ch([hg(.01),[0,.6,-.78],[0,.42,-.64],[0,.31,-.51],[0,.29,-.44]],e=>[.036,.05],(e,t)=>(t===0||t===5||t===2||t===3)&&e>0&&e<3&&(t===0||t===2)?X.lime:X.white,{n:4,seg:6})),t.push(wh(hg(-.12),hg(1),[[0,.03],[.2,.029],[.2,.021],[.41,.021]],e=>e<1?X.white:X.grey,5));let o=e=>[0,e,lg[2]+(e-lg[1])*(fg[2]-lg[2])/(fg[1]-lg[1])];t.push(wh(o(.27),o(1),[[0,.022],[.42,.022],[.42,.015],[.67,.015]],e=>e<1?X.white:X.alu,4)),t.push(xh([[.02,-.15],[.03,-.06],[.09,.05],[.07,.12]].map(([e,t])=>[[-e,.93,t],[-e*.6,.955,t],[e*.6,.955,t],[e,.93,t],[0,.9,t]].map(([e,t,n])=>[e,t,fg[2]+n])),`#26282b`,{loop:!0,caps:[!0,!0],crease:.9}));for(let n of[1,-1])t.push(Ch([[n*.03,.29,-.44],[n*.064,ng,0]],.012,X.white,i),Ch([[n*.02,.63,o(.63)[2]],[n*.064,ng,0]],.01,X.white,i)),t.push(Ch([hg(-.11,0,n*.048),[n*.06,ng,-1.1]],.014,X.white,{...i,seg:4,caps:[!0,!1]})),t.push(Ch([[0,1.05,-.822],[n*.1,1.06,-.818],[n*.2,1.081,-.746]],.013,X.grey,{line:!0,seg:3,caps:[!1,!1],side:[0,1,0]})),t.push(Ch([[n*.2,1.081,-.746],[n*.34,1.081,-.711]],.02,X.rubber,{line:!0,seg:4,caps:[!0,!0],side:[0,1,0]})),e&&t.push(c_(n),l_().translate(n*dg,lg[1]-n*ug,lg[2]));t.push(Eh([[.57,.25],[.57,.33],[.5,.39],[.38,.385],[0,.39],[-.045,.34],[0,.29],[.4,.18],[.5,.175]],.022,.066,X.white,{bevel:0})),t.push(((e,t,n,r,i)=>{let a=[[-.18,-1.2],[t,-1.2],[t,-.9299999999999999],[-.18,-.9299999999999999]];return[0,1,2,3].map(t=>{let n=a[t],o=a[(t+1)%4];return Ch([[n[0],e,n[1]],[o[0],e,o[1]]],r,i,{line:!0,seg:3,caps:[!1,!1],side:[0,1,0]})})})(.945,.18,.135,.01,X.grey),R(.29,.012,.21,X.dark,0,.793,-1.065));for(let e of[1,-1])for(let n of[1,-1])t.push(Ch([[e*.14,.8,-1.065+n*.1],[e*.18,.945,-1.065+n*.135]],.005,X.grey,i));return t.push(R(.2,.09,.006,X.white,0,.82,-1.19,[yg(-13),0,0]),R(.05,.03,.02,X.red,0,.5,.335),R(.085,.014,.055,X.dark,0,1.08,-.8,[yg(30),0,0])),Ct(t.flat(1/0))}var c_=e=>R(.012,.18,.026,X.alu,e*.092,lg[1]-(e>0?.175:.005),lg[2]),l_=()=>R(.09,.024,.085,X.black,0,-.012,0),u_=()=>({arms:Ct([c_(1),c_(-1)]).translate(0,-lg[1],-lg[2]),pedal:l_(),bb:lg,r:ug,x:dg}),d_={bike:[0,0,1.42]};function f_(){let e=[R(.36,.02,.62,`#5f666a`,0,0,.02)],t=(e,t,n,r)=>{let i=Math.min(.022,e*.3);return[[e-i,t,n],[e,t,n+i],[e,t,r-i],[e-i,t,r],[-e+i,t,r],[-e,t,r-i],[-e,t,n+i],[-e+i,t,n]]};e.push(xh([t(.09,.02,-.2,-.045),t(.075,.3,-.19,-.055),t(.07,.62,-.18,-.06),t(.075,.78,-.185,-.035),t(.06,.825,-.165,-.05)],(e,t)=>e===3?X.lime:e<1?X.mid:`#dfe2e2`,{loop:!0,caps:[!1,!0],crease:.5}));for(let t of[1,-1])e.push(Eh([[.1,.02],[.1,.5],[.02,.5],[-.1,.36],[-.16,.2],[-.16,.02]],.026,t*.062,`#c9cdce`,{bevel:.004,bevelSeg:1})),e.push(R(.003,.016,.13,X.lime,t*.0765,.06,.03));return e.push(R(.07,.004,.075,`#0e1417`,0,.8265,-.107),R(.02,.002,.02,`#b6f53a`,0,.8305,-.092),R(.03,.002,.012,`#dfe5e5`,0,.8305,-.125),R(.06,.05,.05,X.dark,0,.36,-.045)),Ct(e.flat())}function p_(){let e=[],t=(e,t=.29,n=.085,r=.03)=>{let i=[];return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,o],s)=>{for(let c=0;c<=1;c++){let l=(s+c)*gh/2;i.push([a*(t-r)+r*Math.cos(l),e,o*(n-r)+r*Math.sin(l)])}}),i};e.push(R(.72,.03,.36,`#5f666a`)),e.push(xh([t(.03),t(.2),t(.2,.294,.08900000000000001),t(.235,.294,.08900000000000001),t(.235),t(1.98),t(1.98,.294,.08900000000000001),t(2.1,.286,.081)],e=>e<1?X.dark:e<4||e>4?X.lime:X.white,{loop:!0,caps:[!1,!0],crease:.5}));for(let t of[1,-1])e.push(R(.46,.7,.008,`#0d1316`,0,1.12,t*.08600000000000001),R(.46,.012,.01,X.lime,0,1.06,t*.08600000000000001));return e.push(R(.12,.09,.03,X.dark,0,.86,.095)),Ct(e)}var m_=`#4f688a`,h_=`#405572`,g_=`#c9987a`,__=`#4b4a48`,v_=`#e6e4de`,y_={wrist:[0,.03,.082]};function b_(e,t,n=14,r=0){return xh(e.map(([e,t,i=0],a)=>Array.from({length:n},(o,s)=>{let c=s/n*_h,l=t*(1+r*Math.sin(c*2+a*2.1)*(a%2?1:-.6));return[l*Math.cos(c),-e,l*Math.sin(c)+i]})),t,{loop:!0,caps:[!0,!0],crease:1.3})}function x_(){let e=[],t=[.0315,.0105,-.0105,-.0305],n=[.0092,.0098,.0094,.0082],r=(e,t,n)=>[n,e*Math.cos(yg(t)),-e*Math.sin(yg(t))];return t.forEach((t,i)=>{let a=n[i],o=i===3?.94:1,s=-t*.06;e.push(Ch([[t*.86,.031,.018],r(.0385*o,6,t),r(.037*o,50,t),r(.0365*o,92,t+s*.4),r(.031*o,135,t+s*.7),r(.0275,185,t+s),r(.0265,232,t+s)],e=>{let t=1+.07*Math.exp(-(((e-.44)/.06)**2))+.05*Math.exp(-(((e-.7)/.05)**2)),n=e>.93?.72:1;return[a*t*n,a*t*n*.97]},e=>e===1||e===5?`#b67d5e`:e>9?`#c9957a`:g_,{n:12,seg:8}))}),e.push(xh([[.112,.0225,.0165,.031,0],[.09,.0235,.017,.0305,0],[.074,.028,.0175,.0295,.001],[.055,.036,.0175,.0285,.002],[.036,.0405,.016,.0285,.002],[.018,.0415,.0135,.0295,.001],[.002,.0405,.0105,.031,0],[-.008,.036,.0055,.031,0]].map(([e,t,n,r,i])=>Array.from({length:16},(a,o)=>{let s=o/16*_h,c=Math.cos(s),l=Math.sin(s);return[i+t*Math.sign(c)*Math.abs(c)**.85,r+n*l*(l>0?1-.12*c*c:1)-.002*c,e]})),g_,{loop:!0,caps:[!0,!0],crease:1.3})),e.push(Ch([[.017,.022,.066],[.034,.018,.044],[.0465,.012,.022],[.0515,-.002,-.004],[.047,-.018,-.021],[.0405,-.0255,-.0285]],e=>{let t=e>.95?.7:1,n=.0155-.0055*Math.min(1,e*1.5)+.001*Math.exp(-(((e-.68)/.08)**2));return[n*t,n*t*.95]},e=>e>9?`#c9957a`:g_,{n:12,seg:9,side:[0,1,0]})),Ct(e)}function S_(){let e=b_([[-.056,.012],[-.05,.034],[-.03,.054],[0,.0625],[.03,.0625],[.07,.0585],[.11,.056],[.15,.0525],[.19,.0525],[.22,.049],[.245,.0525],[.265,.0485],[.285,.0515],[.305,.0485],[.325,.04],[.342,.022],[.347,.008]],m_,14,.02),t=b_([[-.046,.008],[-.04,.024],[-.022,.042],[0,.0495],[.02,.0465],[.038,.0505],[.058,.0465],[.085,.048],[.115,.045],[.145,.0445],[.175,.0405],[.2,.041],[.215,.0385],[.222,.0395],[.228,.0355],[.236,.0368],[.244,.0352],[.252,.0368],[.26,.0352],[.268,.0362],[.271,.031],[.262,.027]],e=>e>13?h_:m_,14,.018),n=x_();return{upperL:e,lowerL:t,upperR:tg(e),lowerR:tg(t),handL:n,handR:tg(n)}}var C_={shoulder:[.172,.425,0],neck:[0,.515,-.004],hip:[.088,-.005,0]},w_=e=>Sm([vm(e,[[[m_,h_,__,`#e8e6e0`],U.cloth],[[g_,`#93574a`],U.skin],[[`#eceeec`,X.lime],U.paint],[[`#5c6b63`,`#c9c7c1`],U.cloth,1],[v_,U.rubber,.2],[`#c9ccca`,U.metal,.15],[`#d5dadb`,U.metal,.3],[`#3a2a20`,U.cloth]],[U.plastic,0,0])]);function T_(){let e=s_().attributes.position.array,t=[];for(let n=0;n<e.length;n+=9)if((e[n+2]+e[n+5]+e[n+8])/3>-.72&&(e[n+1]+e[n+4]+e[n+7])/3<.97)for(let r=0;r<9;r++)t.push(e[n+r]);return new o().setAttribute(`position`,new en(t,3))}function E_(){let e=(e,t,n,r=0,i=.86,a=26)=>Array.from({length:a},(o,s)=>{let c=(s+.5)/a*_h,l=Math.cos(c),u=Math.sin(c);return[t*Math.sign(l)*Math.abs(l)**i,e,r+n*Math.sign(u)*Math.abs(u)**i]}),t=Ct(xh([[-.105,.05,.04,.01],[-.095,.105,.08,.01],[-.06,.15,.112,.012],[-.01,.168,.122,.012],[.03,.166,.118,.008],[.034,.176,.128,.006],[.05,.178,.13,.004],[.056,.17,.122,.004],[.11,.162,.118,-.002],[.17,.163,.118,0],[.24,.17,.12,.004],[.31,.18,.122,.006],[.37,.188,.118,.006],[.415,.186,.108,.006],[.45,.168,.094,.006],[.478,.13,.078,.004],[.496,.085,.066,0],[.506,.064,.06,-.002],[.545,.06,.058,-.01],[.548,.052,.05,-.01],[.52,.048,.046,-.008]].map(([t,n,r,i])=>e(t,n,r,i)),(e,t)=>e<4?__:e<7||e>16?h_:t===19&&e<17?`#c9ccca`:m_,{loop:!0,caps:[!0,!0],crease:1.1}),xh([[.33,.021],[.345,.021]].map(([t,n])=>e(t,.186,.1275,.006,.86,26)),(e,t)=>t>1&&t<11?`#d5dadb`:null,{loop:!0,flip:!1,crease:1.1})),n=[xh([[-.03,.05,.052,.004],[.03,.05,.052,.002],[.055,.052,.058,-.008],[.066,.048,.074,-.018],[.08,.059,.087,-.013],[.105,.068,.094,-.008],[.135,.073,.096,-.004],[.165,.076,.098,0],[.2,.077,.098,.002],[.24,.068,.088,.004],[.27,.04,.055,.004],[.28,.01,.014,.004]].map(([t,n,r,i])=>e(t,n,r,i,.95,22)),(e,t)=>e>4&&t<10&&t>0?`#3a2a20`:g_,{loop:!0,caps:[!0,!0],crease:1.3})];n.push(xh([[.158,.004,.004,-.098],[.14,.008,.012,-.1],[.125,.0125,.017,-.098],[.117,.009,.011,-.095]].map(([t,n,r,i])=>e(t,n,r,i,1,8)),g_,{loop:!0,caps:[!0,!0],crease:1.4}));for(let e of[1,-1])n.push(et(.018,g_,e*.077,.148,.008,[.45,1.4,.95],8,6),et(.0075,`#22201f`,e*.029,.158,-.0905,[1.3,.7,.5],8,5)),n.push(Ch([[e*.081,.175,-.03],[e*.076,.12,-.02],[e*.045,.062,-.052],[0,.055,-.066]],e=>[.006,.0018],X.black,{n:7,seg:5,side:[0,0,1]}));n.push(R(.036,.004,.006,`#93574a`,0,.09,-.1));let r=[];for(let e=0;e<=9;e++){let t=e/9*gh/2*.985;r.push(Array.from({length:28},(e,n)=>{let r=n/28*_h,i=Math.cos(r),a=Math.sin(r),o=Math.cos(t),s=.176+(a<0?.012*-a:-.028*a),c=1+.022*Math.cos(i*o*16)*Math.sin(t*1.6);return[.094*i*o*c,s+(.312-s)*Math.sin(t)*c,.004+(a>0?.126:.12)*a*o]}))}n.push(xh([r[0].map(([e,t,n])=>[e*.86,t+.006,n*.86]),...r],(e,t)=>{if(e===0)return X.dark;if(e===1)return X.lime;let n=(t+28-21)%28;return(n%4==1||n%4==2)&&e>2&&e<(n%8<4?8:6)?`#2b2e31`:`#eceeec`},{loop:!0,caps:[!1,!0],crease:.9}));let i=b_([[-.07,.03],[-.055,.062],[-.02,.083],[.03,.087],[.09,.083],[.16,.077],[.23,.07],[.3,.063],[.36,.058],[.4,.06],[.43,.0585],[.46,.052],[.483,.036],[.493,.014]],__,18,.012),a=[b_([[-.05,.014],[-.04,.035],[-.015,.053],[.02,.056],[.06,.056,.004],[.12,.057,.01],[.18,.053,.01],[.25,.046,.006],[.31,.043,.004],[.345,.045,.002],[.362,.047,0],[.366,.036,0],[.4,.034,.002]],e=>e>10?`#e8e6e0`:__,18,.012)],o=[[.078,.018,.415,.02],[.07,.029,.385,.03],[.045,.035,.372,.042],[.01,.036,.37,.05],[-.03,.037,.385,.05],[-.07,.042,.405,.04],[-.115,.046,.418,.034],[-.155,.043,.424,.03],[-.182,.032,.43,.022],[-.196,.014,.438,.012]],s=(e,t,n)=>xh(o.map(e),t,{loop:!0,caps:[!0,!0],crease:1,...n});a.push(s(([e,t,n])=>Array.from({length:14},(r,i)=>{let a=i/14*_h,o=Math.cos(a),s=Math.sin(a);return[t*Math.sign(o)*Math.abs(o)**.7,s>0?-.44+(.44-n)*s**.8:-.44+.004*s,e]}),(e,t)=>t>1&&t<5&&e>2&&e<6?`#c9c7c1`:`#5c6b63`)),a.push(s(([e,t])=>{let n=t+.0035,r=e+(e>0?.003:-.003);return[[n,-.438],[n,-.455],[n*.9,-.46],[-n*.9,-.46],[-n,-.455],[-n,-.438]].map(([e,t])=>[e,t,r])},v_,{crease:.6}));let c=Ct(a);return{torso:t,head:Ct(n),thighL:tg(i),shinL:tg(c),thighR:i,shinR:c}}function e1(e,t,n,r,i){let a=t.clone().sub(e),o=Math.min(a.length(),(n+r)*.999);a.normalize();let s=(n*n-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(0,n*n-s*s)),l=i.clone().addScaledVector(a,-i.dot(a)).normalize();return e.clone().addScaledVector(a,s).addScaledVector(l,c)}var t1=1.5,n1=(e,t,n=0,r=t1)=>[e,[t,n,r]];function r1(e,t,n,r,i,a,o,s=n1(`#2a2c2e`,U.metal,.2)){Y(e,[t,n+.42,r],[i,.045,.21],o),Y(e,[t,n+.72,r+a*.235],[i,.28,.035],o,{pitch:a*.14}),Y(e,[t,n+1.005,r+a*.275],[i*1.02,.016,.022],s,{pitch:a*.14});for(let o of[1,-1])Y(e,[t+o*(i-.03),n+.19,r+a*.05],[.015,.19,.16],s)}var i1=(e,t,n,r,i,a,o=.016)=>J(e,[t,n,i],[0,1,0],[[0,o],[r-n,o]],a,6,[!1,!1]),a1=(e,t,n,r,i,{stand:a=!1,move:o,role:s=``}={})=>(e.seats??=[]).push([t,a?n:n-(o===`tuk`?.52:.48),r+(a||o?0:i*.07),i>0?0:om,o??(a?`idle`:`lap`),s]),o1=(e,t,n=!1)=>(e.userData.seats=(t.seats??[]).map(([e,t,r,i,...a])=>n?[-e,t,-r,i+om,...a]:[e,t,r,i,...a]),e),s1=`#ffffff`,Z={paint:[s1,[U.paint,0,0]],black:[`#111214`,[U.plastic,.05,.1]],gloss:[`#08090a`,[U.paint+0,0,.1]],trim:[`#1a1b1d`,[U.plastic,.12,.1]],deep:[`#050506`,[U.plastic,.3,.8]],liner:[`#070708`,[U.plastic,.45,.92]],under:[`#101113`,[U.plastic,.4,.85]],chrome:[`#c9cdd0`,[U.metal,-.1,0]],alu:[`#9da2a6`,[U.metal,.12,0]],seal:[`#0a0b0c`,[U.rubber,.3,.1]]};Z.gloss=[`#08090a`,[U.plastic,-.38,.1]];var c1=e=>[`#0b1012`,[U.glass,e,0]],l1=(e,t=.62,n=U.plastic,r=.1)=>[e,[n,r,t]];function u1(e){let t=e.L/2,n=e.W/2,r=e.r*1.16,i=-t+e.f.d,a=t-e.b.d,o=(e.zf+e.zr)/2,s=e=>{let t=[],n=[0];for(let r=0;r<=96;r++){let i=r/96*om/2;t.push([e.x*Math.sin(i)**e.a,e.d*(1-Math.cos(i)**e.a)]),r&&n.push(n[r-1]+Math.hypot(t[r][0]-t[r-1][0],t[r][1]-t[r-1][1]))}return e=>{let r=cm(e,0,1)*n[96],i=0,a=96;for(;a-i>1;){let e=i+a>>1;n[e]<=r?i=e:a=e}let o=(r-n[i])/(n[a]-n[i]);return[W(t[i][0],t[a][0],o),W(t[i][1],t[a][1],o)]}},c=s(e.f),l=s(e.b),u=t=>t<o?n-(n-e.f.x)*cm((o-t)/(o-i),0,1)**2.8:n-(n-e.b.x)*cm((t-o)/(a-o),0,1)**2.8,d=e=>{if(e<1){let[n,r]=c(e);return[n,-t+r]}if(e<=2){let t=W(i,a,e-1);return[u(t),t]}let[n,r]=l(3-e);return[n,t-r]},f=e=>{if(e<.004)return[0,-1];if(e>2.996)return[0,1];let t=.012,n=d(Math.max(e-t,0)),r=d(Math.min(e+t,3)),i=Math.hypot(r[0]-n[0],r[1]-n[1]);return[(r[1]-n[1])/i,-(r[0]-n[0])/i]},p=(e,t)=>{let n=0,r=1;for(let i=0;i<18;i++){let i=(n+r)/2;e(i)[1]<t?n=i:r=i}return(n+r)/2},m=e=>e<i?p(c,e+t):e>a?3-p(l,t-e):1+(e-i)/(a-i),h=gm(e.f.prof),g=gm(e.b.prof),_=gm(e.side),v=gm(e.sh),y=gm(e.crease??[[0,0],[.35,0],[.5,.008],[1,.012]]),b=e.r+r+.03,x=(t,n)=>{let[i,a]=d(t),o=f(t),s=Math.max(0,-o[1])**2,c=Math.max(0,o[1])**2,l=o[0]**2,u=v(a),p=W(.045,.06,s+c),m=u-n,x=s*h(n)+c*g(n)+l*(_(n)+y((n-b)/Math.max(u-b,.05)));if(m<p&&(x+=p-Math.sqrt(Math.max(0,p*p-(p-Math.max(m,0))**2))),n>e.r*.6)for(let t of[e.zf,e.zr])x-=l*.013*Math.exp(-(((Math.hypot(a-t,n-e.r)-r)/.05)**2));return[i-o[0]*x,n,a-o[1]*x]};return{H:t,W:n,ra:r,zF:i,zR:a,at:d,nor:f,tz:m,P:x,N:(e,t)=>{let n=.006,r=x(Math.max(e-n,0),t),i=x(Math.min(e+n,3),t),a=x(e,t-n),o=x(e,Math.min(t+n,v(d(e)[1]))),s=f(e),c=mm(fm(G(o,a),G(i,r)));return pm(c,[s[0],.1,s[1]])<0?c.map(e=>-e):c},sh:v,ym:b}}var d1=(e,t,n,r,i=()=>0)=>{let a=e(0),o=e(1),s=t(0),c=t(1);return(l,u)=>{let d=l*l,f=e(l),p=t(l),m=n(u),h=r(u);return[0,1,2].map(e=>(1-u)*f[e]+u*p[e]+(1-d)*(m[e]-(1-u)*a[e]-u*s[e])+d*(h[e]-(1-u)*o[e]-u*c[e])+(e===1?i(l,u):0))}},f1=(e,t)=>(n,r,i=.01)=>{let a=e(Math.max(0,n-i),r),o=e(Math.min(1,n+i),r),s=e(n,Math.max(0,r-i)),c=e(n,Math.min(1,r+i)),l=mm(fm(G(o,a),G(c,s)));return pm(l,t)<0?l.map(e=>-e):l};function p1(e,t=!1){let n=u1(e),{H:r,W:i,ra:a,at:o,nor:s,tz:c,P:l,N:u,sh:d,ym:f}=n,p=[],m=new q(.75),h=new q(.5),g=new q(.5),_=new q(1.1),v=new q(1),y=e.gh,b=(e,t)=>{t(1),t(-1)},x=c(y.zA),S=c(y.zC),C=.62,w=[],T=(e,t)=>w.push({t:e,yb:t}),E=t=>W(W(e.f.low,e.sill,lm(.6,1.1,t)),e.b.low,lm(1.9,2.4,t)),D=(e,t)=>{let n=e.slice();for(let e of t){let r=0;n.forEach((t,i)=>{Math.abs(t-e)<Math.abs(n[r]-e)&&(r=i)}),Math.abs(n[r]-e)<.045&&n[r]>0&&!t.includes(n[r])?n[r]=e:n.push(e)}return[...new Set(n)].sort((e,t)=>e-t)},O=D(t?[0,.7]:[0,.12,.24,.36,.5,.75,.84,.92],[C,...t?[e.lamp[0]]:[e.lamp[0],Math.min(e.lamp[1],.999),e.grille[0],e.intake[0]]].filter(e=>e<1));for(let e of O)T(e);T(1);let k=n=>{let r=t?3:8,i=[[n-a,null],[n-a,e.r]];for(let t=1;t<r;t++){let o=t/r*om;i.push([n-a*Math.cos(o),e.r+a*Math.sin(o)])}return i.push([n+a,e.r],[n+a,null]),i},A=[...k(e.zf),...(t?[]:[.2,.4,.6,.8]).map(t=>[W(e.zf+a,e.zr-a,t),null]),...k(e.zr)];for(let e of[y.zA,y.zC])A.push([e,null]);for(let[e,t]of A)T(c(e),t);for(let n of D(t?[2.4]:[2.08,2.17,2.27,2.5,2.64,2.76,2.88],[2,2.38,3-e.tail[0],...t?[]:[3-e.tail[1]]].filter(e=>e>2.004||e===2)).concat(3))T(n);let ee=t=>{for(let n of[e.zf,e.zr])if(Math.abs(t-n)<a-.004)return e.r+Math.sqrt(a*a-(t-n)**2);return null};{let e=w.map((e,t)=>({...e,i:t,yb:e.yb??ee(o(e.t)[1])})).sort((e,t)=>e.t-t.t||e.i-t.i),t=[];for(let n of e){let e=t[t.length-1],r=n.i<O.length||n.t===3||Math.abs(n.t-x)<1e-9||Math.abs(n.t-S)<1e-9||n.t>2;e&&!r&&!e.edge&&n.t-e.t<.012&&n.t>e.t+1e-6&&Math.abs((n.yb??0)-(e.yb??0))<.05||t.push(n)}w.length=0,w.push(...t)}let[j,te]=e.lampY,[M,ne]=e.tailY,re=c(e.zf-a),ie=c(e.zr+a),ae=(t,n)=>{let r=d(o(t)[1]),i=r-.05,a=i-f,s=1-lm(.42,Math.max(re,1.02),t),c=lm(Math.min(ie,1.98),2.45,t),l=[n,W(n,f,.25),W(n,f,.5),W(n,f,.75),f,f+a*.35,f+a*.7,i],u=[n,e.intake[1],e.intake[2],W(e.intake[2],j,.6),j,(j+te)/2,te,Math.max(i,te+.012)],p=[n,n+.07,n+.15,W(n+.15,M,.6),M,(M+ne)/2,ne,Math.max(i,ne+.01)];return[...l.map((e,t)=>W(W(e,u[t],s),p[t],c)),r-.014,r]},oe=t?[0,1,4,6,9]:[0,1,2,3,4,5,6,7,8,9],N=w.map(({t:e,yb:t})=>{let n=ae(e,t??E(e));return oe.map(t=>l(e,n[t]))}),se=(e,t,n)=>[e,(t-.55)*.15,n-cm(n,-r+.7,r-.7)],ce=(e,t,n)=>{let r=(w[e].t+w[e+1].t)/2;return r>t&&r<n},le=[e.lamp[0],e.lamp[1]],ue=[3-e.tail[1],3-e.tail[0]],de=e=>ce(e,...le),fe=t=>ce(t,-1,e.grille[0]),pe=t=>ce(t,-1,e.intake[0]),me=e=>ce(e,...ue);m.grid(N,(n,r)=>{let i=oe[r];if(i===4||i===5||t&&i===4){if(de(n))return t?[`#8d979d`,[U.light+128,1,0]]:null;if(fe(n)&&e.grille[1])return t?Z.black:null;if(me(n))return[t?`#7d0c0a`:i===5?`#8a0d0a`:n%2?`#4c0605`:`#5e0807`,[U.light+128,.6,0]]}return pe(n)&&i===1&&!t?t?Z.black:null:i===0||e.clad&&i<2&&!t||i===1&&ce(n,2.1,3)&&!t?Z.trim:Z.paint},se),y.zA;let he=e=>{let t=l(c(e),d(e));return[t[0]-y.ledge,t[1]+.004,e]},ge=he(y.zA),_e=he(y.zC),ve=gm(e.hood),ye=ve(y.zc0),be=e=>[ge[0]*e,W(ye-.012,ge[1],e*e),W(y.zc0,y.zA,e**2.4)],xe=e=>[_e[0]*e,W(y.yr0??d(r)+.01,_e[1],e*e),W(y.zr0,y.zC,e**2.6)],Se=n=>{let r=e=>n?e:3-e,i=n?x:3-S,a=e=>{let t=r(e*C);return l(t,d(o(t)[1]))},s=e=>{let t=r(W(C,i,e));return l(t,d(o(t)[1]))},c=s(1),u=n?be:xe,f=e=>{let t=u(e),r=.055*(1-e**4);return e===1?c:[W(t[0],c[0],e**6),W(t[1]+.008,c[1],e**6),W(t[2]+(n?-r:r),c[2],e**6)]},p=a(0),g=f(0),_=n?ve:gm(e.boot),v=d1(a,f,e=>{let t=W(p[2],g[2],e);return[0,_(t)+W(p[1]-_(p[2]),g[1]-_(g[2]),e),t]},s,(t,r)=>(n?e.ridge??.007:.003)*Math.exp(-(((t-.7)/.13)**2))*Math.sin(om*Math.min(1,r*1.02))**.7),y=[...new Set(w.map(e=>r(e.t)).filter(e=>e<=.620001))].map(e=>e/C).sort((e,t)=>e-t),b=[...new Set(w.map(e=>r(e.t)).filter(e=>e>=.619999&&e<=i+1e-6))].map(e=>(e-C)/(i-C)).sort((e,t)=>e-t);if(m.grid(b.map(e=>y.map(t=>v(t,e))),Z.paint,[0,1,0]),m.grid([0,1].map(e=>(t?[0,.6,1]:y).map(t=>e?u(t):f(t))),n?Z.trim:Z.paint,[0,1,0]),!t){let e=f1(v,[0,1,0]),t=(t,n)=>[v(t,n),e(t,n)],r=n?.9:.94,i=n?.045:.03;for(let e of[1,-1]){let n=[],a=[];for(let e=0;e<=9;e++)n.push(t(r,W(i,1,e/9)));for(let e=0;e<=5;e++)a.push(t(r*e/5,i));let o=t=>e>0?t:t.map(([e,t])=>[[-e[0],e[1],e[2]],[-t[0],t[1],t[2]]]);bm(h,o(n)),bm(h,o(a))}}};Se(!0),e.boot?Se(!1):m.grid([0,1].map(e=>w.filter(e=>e.t>=S-1e-6).map(t=>{if(!e)return l(t.t,d(o(t.t)[1]));let n=cm(l(t.t,d(o(t.t)[1]))[0]/l(S,d(y.zC))[0],0,1);return xe(n)})),Z.paint,[0,1,.2]);{let e=w.filter(e=>e.t>=x-1e-6&&e.t<=S+1e-6&&(e.yb==null||!0)),t=new Set,n=e.map(e=>o(e.t)[1]).filter(e=>!t.has(e)&&t.add(e));m.grid([0,1].map(e=>n.map(t=>e?he(t):l(c(t),d(t)))),(e,t)=>Z.paint,[.2,1,0])}let Ce=y.cols,P=Ce.length-1,we=gm(y.edge),Te=gm(y.xt),Ee=e=>{let t=cm((e-1)*P,0,P),n=Math.min(Math.floor(t),P-1);return[W(Ce[n][0],Ce[n+1][0],t-n),W(Ce[n][1],Ce[n+1][1],t-n)]},et=Ce[0][1],tt=Ce[P][1],nt=e=>e<=1?be(e):e>=2?xe(3-e):he(Ee(e)[0]),rt=e=>{if(e<1)return[Te(et)*e,W(y.yh0,we(et),e*e),W(y.zh0,et,e**2.4)];if(e>2){let t=3-e;return[Te(tt)*t,W(y.yt0,we(tt),t*t),W(y.zt0,tt,t**2.4)]}let t=Ee(e)[1];return[Te(t),we(t),t]},it=(e,t)=>hm(nt(e),rt(e),t),at=(e,t)=>{let n=.02,r=G(it(Math.min(e+n,3),t),it(Math.max(e-n,0),t)),i=mm(fm(G(it(e,1),it(e,0)),r));return pm(i,e<1?[e,.4,-1]:e>2?[3-e,.2,1]:[1,.2,0])<0?i.map(e=>-e):i},ot=e=>e<.9?y.bf??.03:e>2.1?y.bb??.02:y.bs??.035,st=(e,t,n=0)=>K(it(e,t),at(e,t),ot(e)*4*t*(1-t)+n),ct=t?[0,.035,.955,1]:[0,.035,.3,.6,.9,.955,1],lt=y.win.map(([e,t,n,r,i])=>({a:e,b:t,v0:n,v1:r,k:i})),ut=e=>1+e/P,F=[...new Set([...t?[0,.93,1]:[0,.2,.4,.6,.8,.93,1],...Ce.map((e,t)=>ut(t)),...t?[2.07,3]:[2.07,2.2,2.4,2.6,2.8,3]])],dt=(e,t)=>lt.find(n=>e>n.a&&e<n.b&&t>n.v0-.001&&t<n.v1+.001),ft=e=>{for(let[t,n]of y.black??[])if(e>ut(t)&&e<ut(n))return Z.gloss;return Z.paint},pt=(e,t,n)=>[e,.3,n-cm(n,y.zc0+1,y.zr0-.8)],mt=new q(.9);m.grid(F.map(e=>ct.map(t=>st(e,t))),(e,n)=>{let r=(F[e]+F[e+1])/2,i=(ct[n]+ct[n+1])/2;return dt(r,i)?t?[`#10181c`,[U.glass,1,0]]:null:ft(r)},pt);let ht=e=>rt(1+e),gt=gm(y.roof),I=d1(e=>rt(e),e=>rt(3-e),e=>{let t=rt(0),n=rt(3),r=W(t[2],n[2],e);return[0,gt(r)+W(t[1]-gt(t[2]),n[1]-gt(n[2]),e),r]},ht),_t=t?[0,.93,1]:[0,.2,.4,.6,.8,.93,1],vt=[...new Set([...Ce.map((e,t)=>t/P),...t?[]:[.12,.3,.55,.85]])].sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>.02);if(m.grid(vt.map(e=>_t.map(t=>I(t,e))),[s1,[U.paint,1,0]],[0,1,0]),t){for(let t of[e.zf,e.zr])for(let n of[1,-1])h.grid([[t-a,.16],[t-a,e.r],[t-a*.7,e.r+a*.71],[t,e.r+a],[t+a*.7,e.r+a*.71],[t+a,e.r],[t+a,.16]].map(([r,a])=>[[n*(i-.12),a<.2?a:e.r+(a-e.r)*1.2,t+(r-t)*1.2],[n*(i-.12),.16,t]]),Z.liner,[n,0,0]);for(let t of[1,-1]){let n=he(y.zA+.1);Y(h,[t*(n[0]+.15),n[1]+.09,y.zA+.1],[.09,.06,.045],e.capBlack?Z.gloss:Z.paint)}for(let[t,n]of[[0,e.plate[0]],[3,e.plate[1]]]){let e=l(t,n)[2]+(t?.012:-.012);h.quad([-.26,n-.055,e],[.26,n-.055,e],[.26,n+.055,e],[-.26,n+.055,e],`#d8d8d2`,[U.plastic,0,0],[0,0,t?1:-1])}h.quad([-i+.12,.2,-r+.2],[i-.12,.2,-r+.2],[i-.12,.2,r-.2],[-i+.12,.2,r-.2],...Z.under,[0,-1,0])}else{let t=new q(.4),m=new q(1.2);for(let e of lt){let n=(e.a+e.b)/2,r=Math.hypot(...G(st(e.b,.5),st(e.a,.5))),i=Math.hypot(...G(st(n,e.v1),st(n,e.v0))),a=e.b<1,o=e.a>2,s=a?[.02,.05,.05]:o?[.025,.03,.03]:[.012,.014,.012],c=s[0]/r*(e.b-e.a),l=s[1]/i*(e.v1-e.v0),u=s[2]/i*(e.v1-e.v0),d=a||o?6:3;e.a===0||e.b;let f=a||o?.003:.009,p=e.a+(e.a===0?0:c),h=e.b-(e.b===3?0:c),g=Array.from({length:d+1},(e,t)=>W(p,h,t/d)),_=[0,1,2,3].map(t=>W(e.v0+l,e.v1-u,t/3)),v=[e.a,...g,e.b],y=[e.v0,..._,e.v1];if(t.grid(v.map(e=>y.map(t=>st(e,t,.0015))),(e,t)=>e===0||e===v.length-2||t===0||t===y.length-2?a||o?Z.gloss:Z.seal:null,pt),m.grid(g.map(e=>_.map(t=>st(e,t,-f))),c1(a?.3:o||e.k===`dark`?.62:.42),pt),f>.005)for(let[e,n,r]of[...g.slice(1).flatMap((e,t)=>[[[g[t],_[0]],[e,_[0]],[0,1,0]],[[g[t],_[3]],[e,_[3]],[0,-1,0]]]),..._.slice(1).flatMap((e,t)=>[[[p,_[t]],[p,e],[0,0,1]],[[h,_[t]],[h,e],[0,0,-1]]])])t.quad(st(...e,.0015),st(...n,.0015),st(...n,-f),st(...e,-f),Z.seal[0],Z.seal[1],r);if(!a&&!o)for(let[n,a,o,s]of[[p,_[0],1,1],[h,_[0],-1,1],[p,_[3],1,-1],[h,_[3],-1,-1]])t.tri(st(n,a,.001),st(n+o*.05/r*(e.b-e.a),a,.001),st(n,a+s*.045/i*(e.v1-e.v0),.001),Z.seal[0],Z.seal[1],[1,.2,0])}let x=(e,t,n)=>pt(e,t,n).map(e=>-e),S=l1(`#8f8d86`,.72,U.cloth,0);mt.grid(F.map(e=>[0,.035,.45,.9,1].map(t=>st(e,t,-.028))),(e,t)=>dt((F[e]+F[e+1])/2,[.01,.2,.7,.95][t])?null:l1(`#2a2b2d`,.7),x),mt.grid(vt.map(e=>[0,.4,.8,1].map(t=>K(I(t,e),[0,-1,0],.03))),S,[0,-1,0]),mt.withMirror(),p.push(t.withMirror(),m.withMirror()),w.map(({t:e,yb:t})=>ae(e,t??E(e)));let C=(e,t,n,r,i,a,o=a)=>{let c=(e,t)=>K(N[e][t],[s(w[e].t)[0],0,s(w[e].t)[1]],-i),l=e=>[s(w[e].t)[0],0,s(w[e].t)[1]];for(let i=e;i<t;i++)for(let e=n;e<r;e++)g.quad(c(i,e),c(i+1,e),c(i+1,e+1),c(i,e+1),a[0],a[1],l(i));for(let i=e;i<t;i++)g.quad(N[i][n],N[i+1][n],c(i+1,n),c(i,n),o[0],o[1],[0,1,0]),g.quad(N[i][r],N[i+1][r],c(i+1,r),c(i,r),o[0],o[1],[0,-1,0]);for(let[i,a]of[[e,1],[t,-1]])if(w[i].t>.01)for(let e=n;e<r;e++)g.quad(N[i][e],N[i][e+1],c(i,e+1),c(i,e),o[0],o[1],[a,0,.3])},T=(e,t)=>{let n=-1,r=-1;for(let i=0;i<w.length-1;i++)ce(i,e,t)&&(n<0&&(n=i),r=i+1);return[n,r]},D=(e,t,n,r,i,a,o=4)=>{let c=Array.from({length:o+1},(a,c)=>{let u=W(e,t,c/o),d=s(u),f=[d[0],0,d[1]],p=K(l(u,n),f,-.004),m=K(l(u,n+r),f,-.004);return[K(p,f,-i),p,m,K(m,f,-i)]});g.grid(c,a,(e,t,i)=>[e*.3,(t-n-r/2)*40,-1])};if(e.grille[1]){let[t,n]=T(-1,e.grille[0]);C(t,n,4,6,.045,Z.deep);let r=e.grille[1];for(let t=0;t<r;t++)D(0,e.grille[0],W(j,te,(t+.5)/r)-.005,.01,.022,e.grille[2]??Z.black)}{let[t,n]=T(-1,e.intake[0]);C(t,n,1,2,.05,Z.deep);for(let t of[.3,.68])D(0,e.intake[0],W(e.intake[1],e.intake[2],t)-.006,.012,.03,Z.black)}{let[t,n]=T(...le);C(t,n,4,6,.05,[`#1b1d1f`,[U.plastic,-.3,.45]],[`#3a3d40`,[U.plastic,-.3,.3]]);let r=new q(1.2);for(let e=t;e<n;e++)for(let t=4;t<6;t++)r.quad(N[e][t],N[e+1][t],N[e+1][t+1],N[e][t+1],`#0a0c0d`,[U.glass,.06,0],[s(w[e].t)[0],0,s(w[e].t)[1]]);p.push(r.withMirror());let i=e=>W(le[0],le[1],e),a=(e,t)=>{let n=ae(e,E(e));return W(n[4],n[6],t)};for(let[t,n]of e.eyes){let e=i(t),r=a(e,.56),o=s(e),c=mm([o[0]*.35,0,-1]),u=K(l(e,r),[o[0],0,o[1]],-.052);J(g,u,c,[[0,n*.5],[.016,n*.94],[.033,n],[.022,n*.72]],[`#d5dade`,[U.metal,-.12,.2]],11,[!1,!1]),J(g,u,c,[[.012,n*.72],[.026,n*.5],[.033,.001]],[`#f3f6fb`,[U.light+128,1,0]],11,[!1,!1])}let o=Array.from({length:7},(e,t)=>{let n=i(W(.06,.95,t/6)),r=s(n),o=[r[0],0,r[1]];return[.07,.2].map(e=>K(l(n,a(n,e)),o,-.012))});g.grid(o,[`#ffffff`,[U.light+128,1.45,0]],(e,t,n)=>[e,0,n]),g.grid(o.map(([e,t])=>[t,K(t,[0,0,1],.035)]),[`#4a4e52`,[U.plastic,-.2,.3]],[0,1,0]);let c=i(.97),u=l(c,a(c,.5)),d=s(c);Y(g,K(u,[d[0],0,d[1]],-.03),[.012,.03,.02],[`#c9720f`,[U.light,0,0]],{yaw:-Math.atan2(d[0],-d[1])})}for(let t of[e.zf,e.zr]){let n=[],r=[[t-a,e.r-.12],[t-a,e.r-.04]];for(let n=0;n<=10;n++){let i=n/10*om;r.push([t-a*Math.cos(i),e.r+a*Math.sin(i)])}r.push([t+a,e.r-.04],[t+a,e.r-.12]);for(let[a,o]of r){let r=mm([0,Math.max(o-e.r,0),a-t]),s=l(c(a),o),u=K(s,r,.022),d=l(c(u[2]),Math.max(u[1],.2))[0];n.push([[d+.0015,u[1],u[2]],[s[0]+.005,o+r[1]*.006,a+r[2]*.006],[s[0]+.001,o,a],[s[0]-.03,o+r[1]*.004,a+r[2]*.004],[i-.27,o+r[1]*.02,a+r[2]*.02]])}v.grid(n,(t,n)=>n>=2?Z.liner:e.clad?Z.trim:Z.paint,(n,r,a)=>n>i-.028?[1,.01,0]:[0,e.r-r-.02,t-a]);let o=n.map(e=>e[4]);v.cap([...o,[i-.27,.15,t+a],[i-.27,.15,t-a]],Z.liner,[1,0,0])}let O=(e,t)=>[l(e,t),u(e,t)],k=e=>e.map(([e,t])=>O(c(e),Math.min(t,d(e)-.004))),A=e=>e.map(([e,t])=>[[-e[0],e[1],e[2]],[-t[0],t[1],t[2]]]),ee=(e,t)=>{bm(h,e,t),bm(h,A(e),t)};for(let t of e.gaps){let e=[];for(let n=0;n<t.length-1;n++){let r=Math.max(1,Math.ceil(Math.hypot(t[n+1][0]-t[n][0],t[n+1][1]-t[n][1])/.16));for(let i=0;i<r;i++)e.push([W(t[n][0],t[n+1][0],i/r),W(t[n][1],t[n+1][1],i/r)])}e.push(t[t.length-1]),ee(k(e))}{let t=c(e.zf-a-.01),n=e=>ae(e,E(e))[4]-.012;ee(Array.from({length:9},(e,r)=>{let i=W(le[0]+.02,t,r/8);return O(i,n(i))}))}{let[e,t]=[ue[0],ue[1]],n=[];for(let r=0;r<=6;r++){let i=W(e,t,r/6),a=ae(i,E(i));n.push([i,a[4]])}for(let r=6;r>=0;r--){let i=W(e,t,r/6),a=ae(i,E(i));n.push([i,a[6]])}n.push(n[0]),ee(n.map(([e,t])=>O(e,t)))}{let t=c(e.zr+a+.012),n=e=>ae(e,E(e))[4]-.018;ee(Array.from({length:12},(e,r)=>{let i=W(t,3,r/11);return O(i,n(i))}));let r=3-e.tail[0]+.012;ee(Array.from({length:7},(e,t)=>{let i=W(n(r),d(o(r)[1])-.004,t/6);return O(r,i)}))}{let t=Math.min(e.zr+.18,n.zR-.14),r=W(f,d(t),.55),i=.055;bm(h,k(Array.from({length:9},(e,n)=>{let a=n/8*sm+.39,o=Math.cos(a),s=Math.sin(a);return[t+i*Math.sign(o)*Math.abs(o)**.6,r+i*Math.sign(s)*Math.abs(s)**.6]})),{w:.004})}for(let[t,n]of e.doors)b(0,e=>{let n=W(f,d(t),.62),[r,i]=O(c(t),n),a=[e,1,1],o=e=>e.map((e,t)=>e*a[t]);K(r,i,.019);let s=Array.from({length:10},(e,r)=>{let a=r/10*sm;return o(K(O(c(t+Math.cos(a)*.05),n+Math.sin(a)*.021)[0],i,.0012))});h.cap(s,[`#0c0d0e`,[U.plastic+32,.2,.6]],o(i));let l=Array.from({length:6},(e,r)=>{let i=r/5,a=t+W(-.075,.095,i),[s,l]=O(c(a),n),u=.013*(i<.01||i>.99?.7:1),d=.019*Math.sin(om*cm(+i,.04,.96))**.35;return[[u,0],[u*.8,1],[-u*.8,1],[-u,0]].map(([e,t])=>o(K([s[0],n+e,s[2]],l,.002+t*d)))});_.grid(l,Z.paint,o([1,0,0]))});b(0,t=>{let n=W(Ce[0][0],Ce[1][0],.7)+.02,r=he(n),i=r[1]+.055,a=r[0]+.02;Y(h,[t*(a+.035),i-.012,n],[.05,.014,.022],Z.black);let o=[a+.155,i+.045,n-.005],s=e.mirror??[.1,.066],c=[[-.075,.45],[-.06,.72],[-.02,.95],[.03,1]].map(([e,n])=>Array.from({length:12},(r,i)=>{let a=i/12*sm,c=Math.cos(a),l=Math.sin(a);return[t*(o[0]+s[0]*n*Math.sign(c)*Math.abs(c)**.6),o[1]+s[1]*n*Math.sign(l)*Math.abs(l)**.6,o[2]+e]}));_.grid(c,e.capBlack?Z.gloss:Z.paint,(e,n,r)=>[e-t*o[0],n-o[1],r<o[2]-.055?-.3:0],{loop:!0}),_.cap(c[0],e.capBlack?Z.gloss:Z.paint,[0,0,-1]);let l=c[3],u=l.map(e=>[t*o[0]+(e[0]-t*o[0])*.9,o[1]+(e[1]-o[1])*.88,o[2]+.024]);_.grid([l,u],Z.black,[0,0,1],{loop:!0}),_.cap(u,[`#cfd8dc`,[U.metal,-.2,0]],[0,0,1]),Y(h,[t*(o[0]+s[0]*.55),o[1]-.002,o[2]-.062],[.03,.006,.004],[`#d8871a`,[U.light,0,0]])});let M=(e,t,n,r,i=st,a=.012)=>{let o=i(e,t,a),s=i(n,r,a),c=hm(o,s,.5),l=i((e+n)/2,(t+r)/2,a);for(let t=0;t<4;t++){let r=e=>K(hm(o,s,e),G(l,c),4*e*(1-e)),i=r(t/4),a=r((t+1)/4),u=mm(G(a,i)),d=at(cm(W(e,n,t/4),0,3),.3),f=mm(fm(u,d));for(let[e,t,n]of[[.006,0,Z.black],[.004,.009,Z.black]])h.quad(K(K(i,f,e),d,t),K(K(a,f,e),d,t),K(K(a,f,-e),d,t),K(K(i,f,-e),d,t),...n,d);h.quad(K(i,f,.005),K(a,f,.005),K(K(a,f,.004),d,.009),K(K(i,f,.004),d,.009),...Z.black,f)}},ne=(e,t,n)=>{let r=st(Math.abs(e),t,n);return[Math.sign(e||1)*r[0],r[1],r[2]]};M(.82,.055,.12,.09,ne),M(-.02,.05,-.72,.085,ne);for(let e of[.62,-.12]){let t=ne(e,.02,0),n=ne(e-.32,.07,.02);h.quad(K(t,[0,0,1],.008),K(n,[0,0,1],.005),K(n,[0,0,-1],.005),K(t,[0,0,-1],.008),...Z.black,[0,1,-.6])}if(!e.boot&&!e.van){let e=st(3,.06,.012);Y(h,K(e,[.02,0,.01]),[.035,.022,.015],Z.black),Y(h,[.17,e[1]+.05,+e[2]],[.17,.007,.007],Z.black,{roll:.24})}let re=(e,t,n,r)=>{let i=l(e,t)[2],a=e<1?-1:1;-r*.055,Y(h,[0,t,i+a*.004],[.268,.063,.007],Z.black),xm(h,[0,t,i+a*.013],[a*.26,0,0],[0,.055,0],Cm.plate,`#ffffff`,256)};re(0,e.plate[0],0,0),re(3,e.plate[1],0,0),b(0,t=>Y(h,[t*.09,e.plate[1]+.085,l(3,e.plate[1]+.085)[2]+.004],[.03,.008,.01],[`#e9e6da`,[U.light+128,.4,0]]));{let t=l(3,e.b.low+.03);J(h,[.45,e.b.low+0,t[2]-.12],[0,-.03,1],[[0,.028],[.1,.03],[.105,.026],[.05,.024]],Z.chrome,10,[!1,!1]),b(0,t=>{let n=l(2.45,e.b.low+.11);Y(h,[t*n[0],n[1],n[2]+.002],[.06,.014,.008],[`#8a0d0a`,[U.light+128,.35,0]],{yaw:t*.35})})}if(e.crossbar&&D(0,e.grille[0],te-.012,.014,.02,Z.chrome),e.belt)for(let e of[1,-1]){let t=Array.from({length:9},(e,t)=>W(Ce[1][0]-.02,Ce[P][0]-.1,t/8));h.grid(t.map(t=>{let n=he(t);return[[.006,.001],[.013,.012],[.001,.016]].map(([r,i])=>[e*(n[0]+r),n[1]+i,t])}),Z.chrome,[e,.5,0])}e.moulding&&b(0,t=>{let n=[];for(let r=0;r<=8;r++){let i=W(e.zf+a+.05,e.zr-a-.05,r/8),o=e.moulding,s=r%8?1:.3;n.push([[-.03,0],[-.022,.014*s],[.022,.014*s],[.03,0]].map(([e,n])=>{let r=K(l(c(i),o+e),u(c(i),o+e),n);return[t*r[0],r[1],r[2]]}))}h.grid(n,Z.trim,[t,0,0])});{let t=y.zt0-.2,n=gt(t)+0;e.van||_.grid([[-.07,.03,.002],[-.02,.02,.03],[.035,.008,.055],[.05,.006,0]].map(([e,r,i])=>[[-r,0],[-r*.5,i],[r*.5,i],[r,0]].map(([r,i])=>[r,n+i-.004,t+e])),Z.gloss,(e,n,r)=>[e,.02,(r-t)*.3])}e.rails&&b(0,e=>{for(let t=0;t<6;t++){let n=t=>{let n=I(.9,W(.1,.92,t)),r=.035*Math.sin(om*cm(t,0,1))**.25;return[e*n[0],n[1]+r,n[2]]},r=n(t/6),i=n((t+1)/6);Y(h,hm(r,i,.5),[.012,.009,Math.hypot(...G(i,r))/2+.004],Z.alu,{pitch:Math.atan2(i[1]-r[1],-(i[2]-r[2]))+om})}}),h.grid([-r+.12,e.zf-a,e.zf+a,e.zr-a,e.zr+a,r-.12].map((t,n)=>{let r=n===0||n===5?i-.22:i-.27;return[-r,0,r].map(n=>[n,e.sill+.02,t])}),Z.under,[0,-1,0]);for(let t of[[e.zf+a,e.zr-a]])b(0,n=>h.quad([n*(i-.05),e.sill,t[0]],[n*(i-.05),e.sill,t[1]],[n*(i-.28),e.sill+.02,t[1]],[n*(i-.28),e.sill+.02,t[0]],...Z.under,[0,-1,0]));b(0,t=>{for(let[n,r,i]of[[0,c(e.zf-a),.16],[3,c(e.zr+a),-.16]])h.grid(Array.from({length:6},(a,o)=>{let s=W(n,r,o/5),c=l(s,E(s));return[[t*c[0],c[1],c[2]],[t*c[0]*.78,e.sill+.03,c[2]+i]]}),Z.under,[0,-1,0])}),h1(e,n,{base:he,scr:be,Gh:st,Kz:Ce,bA:ge,bC:_e,yc:ye},mt,h),p.push(mt)}for(let n of[e.zf,e.zr])for(let r of[1,-1])m1(e,r,n,i,t,p);if(e.taxi){let e=gt(-.02+y.zh0+.42),n=y.zh0+.42;U.light;let r=new q(.7);if(Y(r,[0,e+.075,n],[.2,.06,.055],[`#efeadb`,[U.light+64+128,.5,0]],{taper:.86}),Y(r,[0,e+.01,n],[.22,.014,.075],[`#121315`,[U.plastic+64,0,0]]),!t)for(let t of[1,-1])xm(r,[0,e+.075,n+t*.0565],[t*.15,0,0],[0,.048,0],Cm.taxi,`#ffffff`,64);p.push(r)}return o1(Sm([m.withMirror(),g.withMirror(),v.withMirror(),_,h,p]),mt)}function m1(e,t,n,r,i,a){let o=new q(.55),s=e.r,c=.098,l=r-.012-c,u=i?9:16,d=s*(e.rim??.68),f=e=>[e+16,n,s],p=(e,r,i=u)=>{for(let a=0;a<e.length-1;a++){let[c,u]=e[a],[d,f]=e[a+1],p=(e,r)=>Array.from({length:i},(a,o)=>{let c=o/i*sm;return[t*(l+e),s+r*Math.cos(c),n+r*Math.sin(c)]});o.grid([p(c,u),p(d,f)],(e,t)=>r(a,t),(e,r,i)=>{let a=mm([0,r-s,i-n]),o=d-c;return K([t*-(f-u),0,0],a,o)},{loop:!0})}},m=[`#17181a`,f(U.rubber)],h=[`#101112`,f(U.rubber)],g=[e.steel?`#8e9499`:`#a9aeb2`,f(U.metal)],_=[`#141517`,f(U.plastic)];if(i){p([[-.098,s*.97],[c*.85,s],[c,d]],()=>m),p([[c,d],[c*.6,.001]],(e,t)=>t%2?_:g),a.push(o);return}p([[-.098,s*.9],[-.08036,s*.995],[c*.78,s],[c*.98,s*.945],[c*1.03,s*.83],[c*.9,d*1.02]],(e,t)=>e===1?h:m),p([[c*.9,d*1.03],[c*.97,d],[c*.93,d*.94],[-.0294,d*.88]],e=>e<2?g:[`#3c4043`,f(U.metal)]),p([[-.098*.05,d*.86],[-.098*.05,.001]],()=>[`#0c0d0e`,f(U.plastic)],10),p([[c*.12,d*.66],[c*.12,d*.25]],()=>[`#74787b`,f(U.metal)],12);let v=e.spokes??5,y=e.twin??0,b=(e,r,i,a)=>{let u=(i,a,o,c)=>{let u=W(e,r,(i-.16*d)/(.8*d)),f=Math.cos(u),p=Math.sin(u);return[t*(l+c),s+i*f-o*a*p,n+i*p+o*a*f]},p=[.16,.5,.96].map(e=>e*d),m=[c*.62,c*.72,c*.86],h=[i,(i+a)/2,a];for(let n=0;n<2;n++){let r=(e,t,n)=>u(p[n],h[n]*(t?1:.78),e,m[n]-t);o.quad(r(-1,0,n),r(1,0,n),r(1,0,n+1),r(-1,0,n+1),...g,[t,0,0]);for(let i of[-1,1])o.quad(r(i,0,n),r(i,0,n+1),r(i,.035,n+1),r(i,.035,n),n?`#7b8084`:`#5d6165`,f(U.metal),(n,r,a)=>{let o=e,s=Math.cos(o),c=Math.sin(o);return[t*.25,-i*c,i*s]})}};for(let t=0;t<v;t++){let n=(t+.5)/v*sm;y?(b(n-.05,n-y,.012,.014),b(n+.05,n+y,.012,.014)):b(n,n+(e.twist??0),.03,.038)}p([[c*.55,d*.3],[c*.7,d*.24]],()=>g,10),p([[c*.7,d*.24],[c*.76,d*.16],[c*.77,.001]],()=>[`#33373a`,f(U.plastic)],10);for(let e=0;e<5;e++){let r=e/5*sm,i=d*.2;o.quad([t*(l+c*.71),s+i*Math.cos(r)-.008,n+i*Math.sin(r)-.008],[t*(l+c*.71),s+i*Math.cos(r)+.008,n+i*Math.sin(r)-.008],[t*(l+c*.71),s+i*Math.cos(r)+.008,n+i*Math.sin(r)+.008],[t*(l+c*.71),s+i*Math.cos(r)-.008,n+i*Math.sin(r)+.008],`#2a2c2e`,f(U.metal),[t,0,0])}a.push(o)}function h1(e,t,n,r,i){let{W:a,sh:o}=t,{Kz:s,scr:c,yc:l}=n,u=e.gh,d=u.zA+.12,f=u.zr0-.1,p=a-.13,m=.3,h=l1(e.trimC??`#232527`,.66),g=l1(e.doorC??`#2d2f31`,.62),_=e=>o(e)-.012,v=r,y=e=>{e(1),e(-1)};if(y(e=>{let t=[d,W(d,f,.33),W(d,f,.66),f];v.grid(t.map(t=>[[e*p,m,t],[e*(p-.02),.62,t],[e*(p-.05),.66,t],[e*(n.base(cm(t,u.zA,u.zC))[0]-.03),_(t),t]]),g,[-e,.05,0])}),v.quad([-p,m,d],[p,m,d],[p,m,f],[-p,m,f],...l1(`#141415`,.8,U.cloth,0),[0,1,0]),v.quad([-p,m,f],[p,m,f],[p,_(f),f],[-p,_(f),f],...h,[0,0,-1]),!e.van&&e.shelf!==!1){let e=Math.min(u.zC,f)-.12;v.quad([-p+.03,_(e)-.03,e-.25],[p-.03,_(e)-.03,e-.25],[p-.05,_(f)-.02,f],[-p+.05,_(f)-.02,f],...l1(`#1c1d1e`,.55,U.cloth,0),[0,1,0])}let b=u.zA+.16,x=[-1,-.45,0,.45,1].map(e=>[[e*p,l-.03,W(u.zc0,u.zA,Math.abs(e)**2.4)+.05],[e*p,l+0+(e<-.2&&e>-.7?.03:0),b-.05],[e*p,l-.03,b+.06],[e*p,l-.17,b+.1],[e*p,.5,b+0]]);v.grid(x,(e,t)=>t<2?l1(`#17181a`,.45,U.plastic,.2):h,(e,t,n)=>[0,1,t<l-.02?1.5:.1]),xm(i,[-.36,l-.045,b+.082],[.12,0,0],[0,.045,-.01],Cm.dials),Y(i,[0,l-.03,b+.06],[.11,.062,.012],l1(`#07090b`,.4,U.plastic,-.4)),Y(i,[0,.5,b+.42],[.09,.12,.38],l1(`#1b1c1e`,.7)),Y(i,[0,.67,b+.32],[.013,.06,.013],l1(`#0d0e0f`,.5));let S=[-.36,l-.06,b+.25],C=mm([0,.42,1]),w=[1,0,0],T=fm(C,w),E=.18,D=new q(1.4),O=Array.from({length:16},(e,t)=>{let n=t/16*sm,r=K(w.map(e=>e*Math.cos(n)),T,Math.sin(n));return Array.from({length:5},(e,t)=>{let n=t/5*sm;return K(K(S,r,E+.014*Math.cos(n)),C,.014*Math.sin(n))})});O.push(O[0]),D.grid(O,l1(`#0e0f10`,.4,U.cloth,1),(e,t,n)=>{let r=G([e,t,n],S),i=pm(r,C),a=mm(K(r,C,-i)),o=K(S,a,E);return G([e,t,n],o)},{loop:!0}),J(D,K(S,C,-.03),C,[[0,.03],[.02,.062],[.036,.055],[.042,.02]],l1(`#121314`,.45),10);for(let e of[.15,om-.15,-om/2]){let t=K(w.map(t=>t*Math.cos(e)),T,-Math.sin(e)),n=fm(C,t),r=K(S,t,.05),i=K(S,t,.175);D.quad(K(r,n,.018),K(i,n,.013),K(i,n,-.013),K(r,n,-.018),...l1(`#1a1b1d`,.45),C)}for(let e of[`p`,`c`,`m`])for(let t of D[e])r[e].push(t);let k=(t=.5)=>l1(e.seat??`#34373b`,t,U.cloth,0),A=l1(e.seat2??`#26282b`,.5,U.cloth,1),ee=(e,t,n,a,o,s=!0)=>{let c=[[-1,-.05],[-.92,.02],[-.6,.035],[-.55,.012],[.55,.012],[.6,.035],[.92,.02],[1,-.05]];r.grid([[-.27,.02],[-.25,.07],[0,.055],[.2,.035]].map(([r,i])=>c.map(([o,s])=>[e+o*a,n+i+s*(r<-.26?.3:1),t+r])),(e,t)=>t>1&&t<5?k():A,[0,1,-.2]);let l=[[.03,.2],[.2,.24],[.42,.3],[o-.03,.36],[o,.4]].map(([r,i],o)=>c.map(([s,c])=>[e+s*a*(o>2?.86:1),n+r,t+i-.05-c*(o>3?.3:1.1)]));r.grid(l,(e,t)=>t>1&&t<5?k():A,[0,.15,-1]);let u=l.map(e=>[e[0],e[7]].map(e=>[e[0],e[1],e[2]+.075]));if(r.grid(u,A,[0,.1,1]),r.grid([l.map(e=>e[0]),u.map(e=>e[0])],A,[-1,0,0]),r.grid([l.map(e=>e[7]),u.map(e=>e[1])],A,[1,0,0]),r.quad(l[4][0],l[4][7],u[4][1],u[4][0],...A,[0,1,0]),s){let a=n+o+.13,s=t+.42,c=[[-.095,.7],[-.075,1],[.05,1],[.08,.75]].map(([t,n])=>Array.from({length:8},(r,i)=>{let o=(i+.5)/8*sm,c=Math.cos(o),l=Math.sin(o);return[e+.125*n*Math.sign(c)*Math.abs(c)**.7,a+t,s+.045*n*Math.sign(l)*Math.abs(l)**.8]}));r.grid(c,A,(t,n,r)=>[t-e,0,(r-s)*3],{loop:!0}),r.cap(c[3],A,[0,1,0]);for(let t of[-.05,.05])Y(i,[e+t,n+o+.02,s],[.006,.05,.006],l1(`#a9adb0`,.4,U.metal,0))}},j=u.zA+(e.seatZ??.98),te=e.seatH??.56;if(y(e=>ee(e*.36,j,.5,.25,te)),a1(r,-.36,.515,j+.06,1,{move:`drive`,role:`driver`}),e.rearSeat&&y(t=>ee(t*.34,e.rearSeat,.52,.31,te-.04)),e.van){let t=j+.55;v.quad([-p,m,t],[p,m,t],[p*.92,e.gh.yh0-.09,t],[-p*.92,e.gh.yh0-.09,t],...l1(`#3a3c3e`,.6),[0,0,-1])}{let e=n.Gh(0,.86,-.07);Y(i,e,[.11,.03,.012],l1(`#0e0f10`,.4)),xm(i,K(e,[0,0,.014]),[.1,0,0],[0,.024,0],[40,4,4,4],`#5d6a72`)}}var g1=[[.17,.05],[.24,.028],[.34,.014],[.5,.004],[.62,0],[.8,.002],[1.05,.012]],_1=(e,t,n,r)=>{let i=W(e.sill,e.r*2.16+.03,e.clad?.5:.25)+.022,a=e.r*1.16+.045,o=[[t,2],[t,.55],[t+.03,i+.03],[t+.06,i]];if(r==null)return[[...o,[n-.05,i],[n-.015,i+.03],[n,.6],[n,2]]];let s=[];for(let t=0;t<=5;t++){let n=W(0,1.15,t/5);s.push([e.zr-a*Math.cos(n),e.r+a*Math.sin(n)])}return[[...o,[n,i],[e.zr-a-.03,i],[e.zr-a,i+.03],...s,[r,2]],[[n,2],[n,i]]]},v1=()=>{let e={L:3.62,W:1.66,r:.295,zf:-1.14,zr:1.16,sill:.19,seat:`#3d3a36`,spokes:8,rim:.66,f:{d:.62,x:.79,a:.74,low:.2,prof:[[.2,.07],[.3,.022],[.44,0],[.55,.008],[.7,.05],[.85,.12]]},b:{d:.5,x:.79,a:.66,low:.26,prof:[[.26,.05],[.4,0],[.5,.004],[.56,.05],[.8,.065],[1,.1]]},side:g1,sh:[[-1.81,.72],[-1.3,.83],[-.7,.915],[.6,.94],[1.81,.95]],hood:[[-1.81,.72],[-1.55,.84],[-1.2,.93],[-.86,.985]],ridge:.012,grille:[.3,2,Z.chrome],intake:[.46,.27,.36],lamp:[.5,.93],lampY:[.565,.7],eyes:[[.5,.058]],tail:[.62,.95],tailY:[.62,.8],plate:[.45,.68],doors:[[.36]],mirror:[.09,.062],gh:{zc0:-.93,zA:-.72,zh0:-.2,yh0:1.425,zt0:1.3,yt0:1.42,zr0:1.7,zC:1.46,ledge:.02,edge:[[-.2,1.36],[.4,1.395],[1.3,1.35]],xt:[[-.2,.55],[.5,.575],[1.3,.54]],roof:[[-.2,1.425],[.4,1.478],[1.3,1.42]],cols:[[-.72,-.1],[-.58,-.02],[.5,.5],[.6,.6],[1.12,.98],[1.46,1.22]],win:[[0,.93,.035,.955],[1.2,1.4,.035,.9],[1.6,1.8,.035,.9],[2.07,3,.035,.9]],black:[[2,3]]},rearSeat:.72,seatZ:.9,belt:!0};e.gaps=_1(e,-.62,.55);let t={L:4,W:1.74,r:.315,zf:-1.27,zr:1.26,sill:.19,spokes:5,twin:.16,clad:!1,f:{d:.66,x:.82,a:.66,low:.19,prof:[[.19,.07],[.28,.02],[.42,0],[.56,.012],[.72,.055],[.85,.12]]},b:{d:.5,x:.81,a:.62,low:.27,prof:[[.27,.05],[.42,0],[.52,.004],[.58,.05],[.85,.07],[1.05,.12]]},side:g1,crease:[[0,0],[.3,0],[.42,.011],[1,.012]],sh:[[-2,.74],[-1.5,.84],[-.8,.925],[.7,.96],[2,.985]],hood:[[-2,.74],[-1.75,.85],[-1.35,.94],[-.98,1]],grille:[.4,3],intake:[.55,.26,.38],lamp:[.44,1.02],lampY:[.61,.715],eyes:[[.3,.042],[.62,.036]],tail:[.6,1.02],tailY:[.68,.84],plate:[.46,.7],doors:[[.16],[1.02]],capBlack:!0,gh:{zc0:-1.05,zA:-.8,zh0:-.18,yh0:1.4,zt0:1.52,yt0:1.405,zr0:1.9,zC:1.68,ledge:.02,edge:[[-.2,1.335],[.5,1.375],[1.5,1.335]],xt:[[-.2,.57],[.5,.595],[1.5,.55]],roof:[[-.2,1.4],[.5,1.462],[1.5,1.405]],cols:[[-.8,-.08],[-.64,0],[.3,.3],[.4,.4],[1.12,1.06],[1.3,1.16],[1.68,1.42]],win:[[0,.93,.035,.955],[1+1/6,1+2/6,.035,.9],[1.5,1+4/6,.035,.9],[2.07,3,.035,.9]],black:[[2,3],[4,5]]},rearSeat:.86,seatZ:1,crossbar:!0};t.gaps=_1(t,-.68,.35,1.16);let n={L:4.56,W:1.79,r:.325,zf:-1.45,zr:1.27,sill:.19,spokes:7,rim:.7,rails:!0,belt:!0,f:{d:.72,x:.84,a:.68,low:.19,prof:[[.19,.08],[.28,.02],[.42,0],[.56,.01],[.72,.05],[.85,.12]]},b:{d:.55,x:.82,a:.62,low:.27,prof:[[.27,.05],[.42,0],[.54,.004],[.6,.045],[.85,.055],[1.05,.09]]},side:g1,sh:[[-2.28,.74],[-1.7,.85],[-.9,.925],[.7,.955],[2.28,.97]],hood:[[-2.28,.74],[-2,.85],[-1.6,.935],[-1.1,.995]],grille:[.42,5],intake:[.52,.26,.37],lamp:[.46,.99],lampY:[.6,.715],eyes:[[.3,.044],[.66,.04]],tail:[.62,1],tailY:[.66,.86],plate:[.47,.75],doors:[[.1],[.98]],gh:{zc0:-1.16,zA:-.9,zh0:-.27,yh0:1.395,zt0:1.94,yt0:1.4,zr0:2.17,zC:1.96,ledge:.02,edge:[[-.2,1.33],[.6,1.375],[1.9,1.34]],xt:[[-.2,.58],[.6,.605],[1.9,.57]],roof:[[-.2,1.395],[.6,1.455],[1.9,1.405]],cols:[[-.9,-.17],[-.74,-.09],[.24,.24],[.33,.33],[1.06,1],[1.15,1.09],[1.72,1.6],[1.96,1.82]],win:[[0,.93,.035,.955],[1+1/7,1+2/7,.035,.9],[1+3/7,1+4/7,.035,.9],[1+5/7,1+6/7,.035,.9,`dark`],[2.07,3,.035,.9]],black:[[2,3],[4,5]]},rearSeat:.86,seatZ:1.05,crossbar:!0};n.gaps=_1(n,-.78,.285,1.08);let r={L:4.6,W:1.79,r:.325,zf:-1.42,zr:1.34,sill:.19,spokes:10,rim:.68,taxi:!0,belt:!0,f:{d:.72,x:.84,a:.7,low:.19,prof:[[.19,.08],[.28,.02],[.42,0],[.56,.01],[.72,.05],[.85,.12]]},b:{d:.62,x:.83,a:.66,low:.27,prof:[[.27,.05],[.42,0],[.54,.004],[.6,.03],[.85,.045],[1,.07]]},side:g1,sh:[[-2.3,.74],[-1.7,.85],[-.9,.925],[.7,.955],[2.3,.945]],hood:[[-2.3,.74],[-2,.85],[-1.6,.935],[-1.1,.995]],boot:[[1.5,1.03],[1.9,1.02],[2.2,.99],[2.3,.95]],grille:[.36,4,Z.chrome],intake:[.5,.26,.36],lamp:[.44,.99],lampY:[.595,.71],eyes:[[.3,.046],[.66,.042]],tail:[.52,1],tailY:[.7,.84],plate:[.46,.74],doors:[[.08],[.96]],gh:{zc0:-1.14,zA:-.88,zh0:-.24,yh0:1.385,zt0:1.05,yt0:1.39,zr0:1.68,zC:1.4,yr0:1.03,ledge:.02,edge:[[-.2,1.32],[.4,1.365],[1,1.33]],xt:[[-.2,.575],[.4,.6],[1,.565]],roof:[[-.2,1.385],[.4,1.445],[1,1.395]],cols:[[-.88,-.14],[-.72,-.06],[.22,.22],[.31,.31],[1.05,.82],[1.4,.96]],win:[[0,.93,.035,.955],[1.2,1.4,.035,.9],[1.6,1.8,.035,.9],[2.07,3,.035,.955]],black:[[2,3]]},rearSeat:.8,seatZ:1.03};r.gaps=_1(r,-.76,.265,1.05);let i={L:4.28,W:1.8,r:.32,zf:-1.38,zr:1.3,sill:.2,spokes:10,rim:.62,steel:!0,van:!0,capBlack:!0,moulding:.52,seatH:.6,f:{d:.62,x:.85,a:.66,low:.2,prof:[[.2,.06],[.3,.015],[.46,0],[.6,.012],[.8,.05],[.95,.12]]},b:{d:.3,x:.85,a:.5,low:.3,prof:[[.3,.02],[.42,0],[.5,.004],[.55,.05],[1.15,.055]]},side:g1,sh:[[-2.14,.8],[-1.6,.93],[-1,1.01],[0,1.04],[2.14,1.06]],hood:[[-2.14,.8],[-1.9,.93],[-1.55,1.03],[-1.22,1.09]],grille:[.4,3],intake:[.55,.28,.4],lamp:[.48,.96],lampY:[.63,.76],eyes:[[.4,.052],[.75,.034]],tail:[.8,1],tailY:[.72,1],plate:[.48,.66],doors:[[-.02]],mirror:[.095,.1],gh:{zc0:-1.27,zA:-1.02,zh0:-.62,yh0:1.76,zt0:2,yt0:1.77,zr0:2.07,zC:1.94,ledge:.012,bs:.02,bb:.01,edge:[[-.5,1.7],[.5,1.735],[2,1.71]],xt:[[-.5,.69],[.5,.73],[2,.71]],roof:[[-.5,1.76],[.5,1.82],[2,1.775]],cols:[[-1.02,-.54],[-.82,-.44],[.12,.12],[.22,.22],[1.2,1.18],[1.94,1.9]],win:[[0,.93,.035,.955],[1.2,1.4,.035,.9],[2.12,2.92,.3,.9]]}};i.gaps=[..._1(i,-.86,.17),[[1.02,2],[1.02,.5],[.99,.375],[.94,.352],[.17,.352]]];let a={L:2.72,W:1.6,r:.285,zf:-.9,zr:.92,sill:.2,spokes:3,twin:.3,clad:!0,capBlack:!0,seat:`#7a3b2c`,shelf:!1,f:{d:.36,x:.775,a:.52,low:.21,prof:[[.21,.06],[.3,.015],[.45,0],[.6,.02],[.8,.08],[.95,.14]]},b:{d:.34,x:.775,a:.52,low:.28,prof:[[.28,.04],[.42,0],[.54,.004],[.6,.04],[.85,.05],[1.05,.09]]},side:g1,sh:[[-1.36,.78],[-1,.89],[-.5,.95],[.5,.965],[1.36,.985]],hood:[[-1.36,.78],[-1.15,.9],[-.9,.985],[-.72,1.02]],grille:[.34,2],intake:[.5,.27,.38],lamp:[.5,.94],lampY:[.6,.76],eyes:[[.45,.06]],tail:[.66,.96],tailY:[.66,.86],plate:[.46,.72],doors:[[.4]],gh:{zc0:-.78,zA:-.6,zh0:-.12,yh0:1.49,zt0:.93,yt0:1.49,zr0:1.26,zC:1.06,ledge:.02,edge:[[-.1,1.42],[.3,1.455],[.9,1.42]],xt:[[-.1,.545],[.3,.565],[.9,.54]],roof:[[-.1,1.49],[.3,1.545],[.9,1.495]],cols:[[-.6,-.04],[-.46,.04],[.56,.5],[.68,.62],[1.06,.86]],win:[[0,.93,.035,.955],[1.25,1.5,.035,.9],[2.07,3,.035,.9]]},seatZ:.86};return a.gaps=_1(a,-.5,.6),[e,t,n,r,i,a]},y1=e=>v1().filter((t,n)=>e==null||n===e).map(e=>p1(e)),b1=e=>v1().filter((t,n)=>e==null||n===e).map(e=>p1(e,!0)),x1=new n(-1,0,0),S1=()=>b1().map(e=>{let t=e.clone(),n=t.attributes.position;for(let e=0;e<n.count;e++)n.setXYZ(e,n.getX(e)*.97,.5+(n.getY(e)-.5)*.975,n.getZ(e)*.985);for(let e of[`normal`,`color`,`aMat`])t.deleteAttribute(e);return t}),C1=Math.PI,w1=C1*2,T1=(e,t,n)=>e+(t-e)*n,E1=`#f6bb02`,e0=`#f2ede0`,t0=`#6a4325`,n0=`#1b2429`,r0=`#c3c7c5`,i0=`#1e2022`,a0=`#8b9094`,o0=`#b58a3c`,s0=`#a5120f`,c0=`#fff4d8`,l0=(e,t,n,r,i=3)=>{let a=Math.abs(t[0]-e[0])>Math.abs(t[1]-e[1])+Math.abs(t[2]-e[2]);return Ch([e,t],n,r,{line:!0,seg:i,caps:[!1,!1],side:a?[0,1,0]:[1,0,0]})},u0=class{pos=[];cols=[];I=null;tri(e,t,n,r,i){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]];Math.hypot(...s)<1e-9||(s[0]*i[0]+s[1]*i[1]+s[2]*i[2]<0&&([t,n]=[n,t]),this.pos.push(...e,...t,...n),this.cols.push(r))}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}done(e=.5){return bh(this.pos,this.cols,{flip:!1,crease:e})}},d0=(e,t,n,r,i,a)=>{let o=new u0;return o.quad(e,t,n,r,i,a),o.done()};function f0(e,t,n,r,i,a,o=[],s=r){let c=n[0]-t[0],l=n[1]-t[1],u=Math.hypot(c,l),d=[c/u,l/u],f=[d[1],0,-d[0]],p=(e,n,r=0)=>[t[0]+d[0]*e-f[0]*r,n,t[1]+d[1]*e-f[2]*r],m=e=>[...new Set(e.map(e=>+e.toFixed(5)))].sort((e,t)=>e-t),h=m([0,u,...o.flatMap(e=>[e.t0,e.t1])]),g=m([r,s,i,...o.flatMap(e=>[e.y0,e.y1])]);for(let t=0;t<h.length-1;t++)for(let n=0;n<g.length-1;n++){let r=(h[t]+h[t+1])/2,i=(g[n]+g[n+1])/2;o.some(e=>r>e.t0&&r<e.t1&&i>e.y0&&i<e.y1)||e.quad(p(h[t],g[n]),p(h[t+1],g[n]),p(h[t+1],g[n+1]),p(h[t],g[n+1]),typeof a==`function`?a(i):a,f)}if(e.I&&i>.7){let t=.62,n=.075,a=o.map(e=>{let n=(e.frame??.04)*.8;return{t0:e.t0+n,t1:e.t1-n,y0:Math.max(e.y0+(e.glass===null?0:n),t),y1:e.y1-n}}),s=m([0,u,...a.flatMap(e=>[e.t0,e.t1])]),c=m([Math.max(r,t),i,...r<1.38&&i>1.38?[1.38]:[],...a.flatMap(e=>[e.y0,e.y1])]);for(let t=0;t<s.length-1;t++)for(let r=0;r<c.length-1;r++){let i=(s[t]+s[t+1])/2,o=(c[r]+c[r+1])/2;a.some(e=>i>e.t0&&i<e.t1&&o>e.y0&&o<e.y1)||e.I.quad(p(s[t],c[r],n),p(s[t+1],c[r],n),p(s[t+1],c[r+1],n),p(s[t],c[r+1],n),o<1.38?`#7d5130`:`#8f6540`,[U.wood,0,t1],[-f[0],0,-f[2]])}}for(let t of o){let n=t.depth??.055,r=t.frame??.04,i=t.frameColor??t0,a=r?.014:0,o=[0,1,0],s=[d[0],0,d[1]],c=e=>e.map(e=>-e),l=.012,u=t.t0,m=t.t1,h=t.y0,g=t.y1,_=u+r,v=m-r,y=h+r,b=g-r;r&&(e.quad(p(u-l,h-l,a),p(m+l,h-l,a),p(v,y,a),p(_,y,a),i,f),e.quad(p(u-l,g+l,a),p(m+l,g+l,a),p(v,b,a),p(_,b,a),i,f),e.quad(p(u-l,h-l,a),p(u-l,g+l,a),p(_,b,a),p(_,y,a),i,f),e.quad(p(m+l,h-l,a),p(m+l,g+l,a),p(v,b,a),p(v,y,a),i,f));let x=t.reveal??i;e.quad(p(_,y,a),p(v,y,a),p(v,y,n),p(_,y,n),x,o),e.quad(p(_,b,a),p(v,b,a),p(v,b,n),p(_,b,n),x,c(o)),e.quad(p(_,y,a),p(_,b,a),p(_,b,n),p(_,y,n),x,s),e.quad(p(v,y,a),p(v,b,a),p(v,b,n),p(v,y,n),x,c(s)),t.glass!==null&&e.quad(p(_,y,n),p(v,y,n),p(v,b,n),p(_,b,n),t.glass??n0,f);for(let r of t.bar??[])e.quad(p(_,r-.016,n-.02),p(v,r-.016,n-.02),p(v,r+.016,n-.02),p(_,r+.016,n-.02),i,f)}return p}var p0=(e,t,n,r)=>{let i=Th([[-t/2,e*.7],[-t/2,e*1.06],[-t*.2,e*1.06],[-t*.2,e],[t/2,e],[t/2,e*.8],[t*.2,e*.74],[t*.3,e*.25],[t/2,e*.2],[t/2,0]],(e,t)=>t<6?`#6d7174`:`#2b2d2f`,n,{crease:.5});return r>0?i.translate(r,0,0):tg(i).translate(r,0,0)},m0=[.42,4.05],h0=[.9,3.7],g0=[.985,3.48],_0=[1.2,2.36],v0=(e=0,t=6)=>{let n=new l([[0,4.115],[.2,4.108],[.4,4.08],[.6,4.005],[.78,3.88],[.91,3.71],[.985,3.48]].map(([e,t])=>new z(e,0,t))).getPoints(t).map(e=>[e.x,-e.z]),r=[...n.slice(1).reverse().map(([e,t])=>[-e,t]),...n];return r.map(([t,n],i)=>{let a=r[Math.max(i-1,0)],o=r[Math.min(i+1,r.length-1)],s=Math.hypot(o[0]-a[0],o[1]-a[1]);return[t+(o[1]-a[1])/s*e,n-(o[0]-a[0])/s*e]})},y0=(e=0,t=6)=>{let n=v0(e,t),r=[[_0[0]+e,-_0[1]],[_0[0]+e,0],[_0[0]+e,_0[1]]];return[...n,...r,...n.map(([e,t])=>[-e,-t]),...r.map(([e,t])=>[-e,-t])]},b0=[0,5.5,4.55],x0=[[[E1,e0],U.paint],[[t0,`#4a3020`,`#6d5236`,`#6e5a41`,`#7b6a50`,`#3a2c20`],U.wood],[n0,U.glass,.26],[[a0,`#6d7174`,`#c9ccca`],U.metal],[o0,U.metal,-.02],[`#a9bcc6`,U.metal,-.2],[c0,U.light,1],[s0,U.light,.9],[`#f29a1f`,U.light,.35],[[r0,`#a8aca9`],U.plastic,.22],[`#26343a`,U.plastic,-.4],[`#3b3429`,U.cloth]],S0=[U.plastic,.12,0],C0=new n(1.5,1.5,1.5),w0=new n(2,2,2);function T0(){let e=new q(.5),t=[],n=new u0;n.I=e;let r=.48,i=1.33,a=1.4,o=2.34,s=2.66,c=([e,t],n)=>[e,t*n],l=([e,t])=>[-e,t];for(let e of[1,-1]){let n=[[r,i0,0],[.57,i0,0],[.57,E1,0],[1.2,E1,0],[1.2,e0,.006],[1.225,e0,.006],[1.225,E1,0],[i,E1,0]],a=[0,.006].reduce((e,t)=>(e[t]=v0(t,8),e),{}),o=n.map(([t,,n])=>a[n].map(([n,r])=>[n*e,t,r*e]));t.push(xh(o,e=>e===3||e===5?null:e===4?e0:e<1?i0:E1,{crease:.8,flip:!1}));let s=v0(.02,8),c=(e>0?[[-_0[0]-.02,-_0[1]],...s]:[...s,[_0[0]+.02,-_0[1]]]).map(([t,n])=>[t*e,1.365,n*e]);t.push(Ch(c,()=>[.038,.05],e0,{line:!0,seg:4,side:[0,1,0],pow:.55,crease:.6}))}let u=(e,t,r)=>f0(n,e,t,i,s,e0,r),d=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]),f=(e,t,n=.05,r={})=>({t0:n,t1:d(e,t)-n,y0:a,y1:o,...r});for(let e of[-1,1]){let t=t=>e<0?[t[0],-t[1]]:[-t[0],t[1]],n=t=>e<0?[-t[0],-t[1]]:[t[0],t[1]];u(n(m0),t(m0),[f(m0,l(m0),.045,{bar:[2.08]})]),u(t(m0),t(h0),[f(m0,h0,.045,{bar:[2.08]})]),u(n(h0),n(m0),[f(m0,h0,.045,{bar:[2.08]})]),u(t(h0),t(g0),[]),u(n(g0),n(h0),[])}let p=Array.from({length:5},(e,t)=>({t0:.09+t*.922,t1:.09+t*.922+.832,y0:a,y1:o,bar:[2.03]}));u([_0[0],-_0[1]],[_0[0],_0[1]],p),u([-_0[0],_0[1]],[-_0[0],-_0[1]],p);let m=(e,t)=>{f0(n,e,t,r,.57,i0),f0(n,e,t,.57,i,E1)};m([_0[0],-_0[1]],[_0[0],_0[1]]),m([-_0[0],_0[1]],[-_0[0],-_0[1]]);let h=d(g0,_0),g={t0:.16,t1:h-.13};for(let e of[-1,1]){let u=c(g0,e),d=c(_0,e),[f,p]=e<0?[u,d]:[d,u],m=e>0,_=m?h-g.t1:g.t0,v=m?h-g.t0:g.t1,y=f0(n,f,p,r,s,e=>e>i?e0:E1,[{t0:_,t1:v,y0:.5,y1:2.36,depth:.1,frame:.045,reveal:`#4a3020`,glass:null}],i),b=y((_+v)/2,0,.12),x=Math.atan2(p[0]-f[0],p[1]-f[1]);t.push(R(.3,.16,v-_-.1,`#3a2c20`,b[0]-.12,.5,b[2],[0,x,0]),R(.22,.035,v-_-.04,i0,b[0]+.14,.33,b[2],[0,x,0]));for(let[e,n]of[[_+.075,1],[v-.075,-1]])for(let r of[0,1]){let i=y(e+n*r*.05,0,.13),a=[0,x+n*(r?.16:-.12),0];t.push(R(.27,1.62,.028,t0,i[0],.68,i[2],a),R(.17,.95,.034,n0,i[0],1.22,i[2],a))}for(let e of[_-.02,v+.02]){let n=y(e,0,-.035);t.push(ln([n[0],.75,n[2]],[n[0],1.75,n[2]],.014,o0,6))}let S=l(u),C=l(d),[w,T]=e<0?[C,S]:[S,C];f0(n,w,T,r,.57,i0),f0(n,w,T,.57,i,E1),f0(n,w,T,i,s,e0,[{t0:.12,t1:h-.12,y0:a,y1:o,bar:[2.03]}])}t.push(n.done());for(let e of[1,-1])t.push(R(.05,.075,2*_0[1],e0,e*(_0[0]+.004),1.327,0),R(.012,.025,2*_0[1],e0,e*(_0[0]+.002),1.2,0));let _=y0(.075,6);_.length;let v=[];v.push(y0(0,6).map(([e,t])=>[e,2.64,t]),_.map(([e,t])=>[e,2.6550000000000002,t]),_.map(([e,t])=>[e,2.7,t]));for(let e of[.035,.1,.2,.33,.48,.64])v.push(_.map(([t,n])=>[T1(t,0,e),2.7+.235*Math.sqrt(1-(1-e)**2),T1(n,Math.max(-2.15,Math.min(2.15,n)),e)]));t.push(xh(v,e=>e<2?`#a8aca9`:r0,{loop:!0,crease:.9}));let y=(e,t,n=5)=>{let r=[];for(let i of[-1,1])for(let a=0;a<=n;a++){let o=-C1/2+C1*a/n;r.push([-i*e*Math.sin(o),i*(t-e*.8)+i*e*.8*Math.cos(o)])}return r},b=[[2.86,.52,2.95],[3.115,.52,2.95],[3.115,.575,3.03],[3.145,.575,3.03],[3.2,.5,2.95],[3.255,.36,2.8],[3.29,.18,2.6]].map(([e,t,n])=>y(t,n).map(([t,n])=>[t,e,n]));t.push(xh(b,e=>e<1?e0:e<3?`#a8aca9`:r0,{loop:!0,caps:[!1,!0],crease:.8}));for(let e of[1,-1])for(let n=0;n<8;n++)t.push(R(.012,.105,.5,`#26343a`,e*.522,2.978,-2.03+n*.58));for(let e of[-2.1,2.2])t.push(eg(.26,.09,.36,.03,`#a8aca9`,0,3.32,e,[0,0,0],1));let x=b0;t.push(R(.5,.05,1.1,`#6e5a41`,0,3.285,.3),tn(.09,.14,.13,i0,0,3.335,.35,10),Ch([[0,3.44,-.12],[0,3.46,.35],x],e=>.03-.016*e,i0,{line:!0,seg:7}));for(let e of[-.07,.07])t.push(ln([e,3.4,-.12],[e,3.47,.75],.022,a0,6));t.push(R(.045,.09,.14,o0,0,x[1]-.05,x[2]),ln([0,x[1]-.12,x[2]-.1],[.25,1.5,4.17],.006,`#3b3429`,4));for(let n of[-1,1]){let r=[],i=e=>-e;r.push(eg(.8,.26,.1,.025,e0,0,2.5,i(4.06),[0,0,0],1),R(.7,.18,.012,`#141719`,0,2.41,i(4.115)));for(let[t,r,i,a,o,s]of[[2.5,.0625,.32,Cm.dest,C0,4.126],[.7,.05,.118,Cm.fleet,E1,4.122]])xm(e,[0,t,n*s],[n*i,0,0],[0,r,0],a,o);if(n<0){r.push(wh([0,.93,i(4.08)],[0,.93,i(9)],[[0,.17],[.03,.172],[.05,.135],[.13,.14],[.145,.152],[.17,.152],[.176,.128]],e=>e<2?E1:e<3?i0:`#c9ccca`,22)),r.push(wh([0,.93,i(4.24)],[0,.93,i(9)],[[0,.13],[.02,.118],[.036,.07],[.042,.002]],c0,20)),r.push(Ch([[.05,1.42,i(4.075)],[.16,1.72,i(4.08)],[.2,1.98,i(4.07)]],.008,i0,{n:3,seg:4}));for(let e of[1,-1])r.push(Ch([[e*.93,2.3,i(3.72)],[e*1.13,2.28,i(3.86)],[e*1.16,2.16,i(3.87)]],.011,i0,{n:5,seg:5}),eg(.15,.24,.035,.015,i0,e*1.17,2.02,i(3.87),[0,e*-.25,0],1),R(.12,.2,.004,`#a9bcc6`,e*1.165,1.92,i(3.85),[0,e*-.25,0]))}else r.push(eg(.46,.2,.03,.012,i0,0,.93,i(4.12),[0,0,0],1));for(let e of[1,-1]){let t=[e*.66,.8,i(3.97)],a=[e*.45,0,i(1)];r.push(wh(t,[t[0]+a[0],t[1],t[2]+a[2]],[[0,.06],[.04,.06],[.055,.045],[.06,.002]],e=>e<1?i0:n<0?`#f29a1f`:s0,12)),n>0&&r.push(wh([t[0],1,t[2]],[t[0]+a[0],1,t[2]+a[2]],[[0,.045],[.04,.045],[.05,.002]],`#f29a1f`,10))}let a=v0(.045,7).filter(([e])=>Math.abs(e)<.95).map(([e,t])=>[e,.525,t]);r.push(Ch(a,()=>[.06,.04],`#4a4e50`,{line:!0,seg:4,side:[0,1,0],pow:.5,crease:.5}),R(.16,.12,.2,i0,0,.36,i(4.08)));for(let e=0;e<8;e++){let t=-.7+e*.2;r.push(R(.09,.022,.5,`#6d5236`,t,.17,i(3.72),[.35,0,0]))}for(let[e,t]of[[.1,3.94],[.245,3.52]])r.push(R(1.62,.035,.035,i0,0,e,i(t)));for(let e of[-.74,.74])r.push(ln([e,.13,i(3.9)],[e,.5,i(3.8)],.018,i0,5),ln([e,.26,i(3.5)],[e,.5,i(3.5)],.018,i0,5));t.push(r.map(e=>n<0?e:e.rotateY(C1)))}let S=y0(0,5),C=new u0;for(let t=0;t<S.length;t++){let n=S[t],i=S[(t+1)%S.length];C.tri([0,r,0],[n[0],r,n[1]],[i[0],r,i[1]],i0,[0,-1,0]),e.tri([0,.62,0],[n[0],.62,n[1]],[i[0],.62,i[1]],`#6b4a30`,[U.wood,0,t1],[0,1,0]),e.tri([0,2.62,0],[n[0],2.6,n[1]],[i[0],2.6,i[1]],`#d9ceb4`,[U.plastic,0,t1],[0,-1,0])}E0(e);for(let t of[1,-1]){for(let n of[-1.18,0,1.18])bm(e,[.6,.8,1,1.18].map(e=>[[t*(_0[0]-5e-4),e,n],[t,0,0]]),{w:.005,b:.003,edge:[E1,[U.paint+32,0,0]]});xm(e,[t*(_0[0]+.004),1.02,t*-.6],[0,0,t*-.115],[0,.049,0],Cm.fleet,E1);for(let n of[-1.95,1.95])for(let r=0;r<5;r++)Y(e,[t*(_0[0]+.004),.72+r*.045,n],[.006,.008,.2],[E1,[U.paint,0,.25]],{roll:t*.5})}t.push(C.done()),t.push(R(1.9,.1,6.6,`#17181a`,0,.44,0),R(.75,.24,1.3,`#17181a`,0,.2,0));for(let e of[1,-1]){for(let n of[-.98,.98]){t.push(p0(.36,.13,20,e*.5).translate(0,.36,n),eg(.14,.2,.22,.03,`#33373a`,e*.72,.36,n,[0,0,0],1));for(let r=0;r<4;r++)t.push(R(.07,.02,.72-r*.15,`#3b3f42`,e*.74,.44+r*.022-.02,n));t.push(R(.09,.26,.06,`#2a2c2e`,e*.5,.2,n*1.44))}t.push(R(.06,.1,3.3,`#2a2c2e`,e*.72,.24,0),R(.06,.06,1,`#7b6a50`,e*.52,.045,0),ln([e*.72,.42,-1.6],[e*.72,.26,-1.05],.02,`#2a2c2e`,5),ln([e*.72,.42,1.6],[e*.72,.26,1.05],.02,`#2a2c2e`,5))}return o1(Sm([vm(Ct(t.flat(1/0)),x0,S0),e]),e)}function E0(e){let t=[`#80522f`,[U.wood,0,t1]],n=[`#6b2f22`,[U.cloth,1,t1]],r=[`#c29a4c`,[U.metal,0,t1]],i=[`#1d1f21`,[U.plastic,0,t1]];for(let n of[1,-1]){let r=v0(-.07,5).map(([e,t])=>[e*n,t*n]);e.grid([r.map(([e,t])=>[e,.62,t]),r.map(([e,t])=>[e,1.42,t])],t,[0,0,n])}for(let t=0;t<5;t++){let i=-1.8+t*.87;r1(e,-.7,.62,i,.4,1,n,r),r1(e,.9,.62,i,.21,1,n,r)}[[-.88,0],[-.5,1],[.9,1],[-.86,3],[.9,4],[-.52,4]].forEach(([t,n])=>a1(e,t,1.085,-1.83+n*.87,1)),a1(e,-.12,.62,-3.12,1,{stand:!0,role:`driver`}),a1(e,.32,.62,2.75,-1,{stand:!0});for(let n of[-2.36,2.36])for(let r of[1,-1]){Y(e,[r*.79,1,n],[.36,.38,.025],t);for(let i of[.45,1.12])Y(e,[r*i,1.98,n],[.035,.62,.025],t);Y(e,[r*.79,2.46,n],[.36,.14,.025],t)}for(let t of[1,-1]){for(let n of[-1.4,.35,2.1])i1(e,t*.34,.62,2.6,n,r);J(e,[t*.36,2.44,-2.3],[0,0,1],[[0,.014],[4.6,.014]],r,5,[!1,!1]);for(let r=0;r<9;r++)Y(e,[t*.36,2.33,-2+r*.5],[.006,.11,.018],n)}for(let t=0;t<6;t++)J(e,[0,2.615,-3.1+t*1.24],[0,-1,0],[[0,.05],[.02,.085],[.06,.08],[.085,.045],[.09,.001]],e=>e<1?r:[`#ffe9c0`,[U.light,1.15,0]],9,[!1,!1]);Y(e,[-.42,1.04,-3.6],[.15,.42,.14],i),J(e,[-.42,1.46,-3.6],[0,1,0],[[0,.15],[.02,.15],[.03,.05],[.07,.03]],r,12),Y(e,[-.33,1.535,-3.56],[.12,.014,.018],r,{yaw:.5}),i1(e,.36,.62,1.5,-3.62,r,.02),J(e,[.36,1.5,-3.62],[0,1,0],[[0,.15],[.012,.165],[.024,.15],[.012,.13]],r,12,[!1,!1]),Y(e,[.05,1.5,-3.86],[.09,.06,.03],i)}function ev(){let e=[[.42,-4.1],[.92,-3.72],[1,-3.42],[1.2,-2.36],[1.2,2.36],[1,3.42],[.92,3.72],[.42,4.1]],t=[...e,...e.map(([e,t])=>[-e,-t])],n=[xh([[.44,1],[.56,1],[1.36,1],[2.66,1],[2.66,1.05],[2.84,.84],[2.96,.42]].map(([e,n])=>t.map(([t,r])=>[t*n,e,n>=1?r+Math.sign(r)*(n-1)*1.4:r-Math.sign(r)*(1-n)*1.6])),e=>e>3?r0:e===0?i0:e===1?E1:e0,{loop:!0,caps:[i0,!1],crease:.6})],r=new u0,i=(e,t,n,i,a,o,s=.012)=>{let c=Math.hypot(t[0]-e[0],t[1]-e[1]),l=[(t[1]-e[1])/c,0,-(t[0]-e[0])/c],u=(n,r)=>[T1(e[0],t[0],n/c)+l[0]*s,r,T1(e[1],t[1],n/c)+l[2]*s];r.quad(u(n,i),u(c-n,i),u(c-n,a),u(n,a),o,l)};for(let e=0;e<16;e++){let n=t[e],r=t[(e+1)%16],a=e%8;if(a!==1&&a!==5){if(a===3)for(let e=0;e<5;e++){let t=e=>[n[0],T1(n[1],r[1],e/5)];i(t(e),t(e+1),.06,1.42,2.34,n0)}else a===2&&e<8||e===4?i(n,r,.15,.56,2.36,`#17120f`):i(n,r,.06,1.42,2.34,n0)}}n.push(r.done());let a=(e,t,n)=>[[-t,-n*.88],[-t*.5,-n],[t*.5,-n],[t,-n*.88],[t,n*.88],[t*.5,n],[-t*.5,n],[-t,n*.88]].map(([t,n])=>[t,e,n]);n.push(xh([a(2.84,.53,3),a(3.13,.53,3),a(3.29,.3,2.8)],(e,t)=>e?r0:t===3||t===7?`#4b565a`:e0,{loop:!0,caps:[!1,!0],crease:.5}));for(let e of[1,-1])for(let t of[-.98,.98])n.push(an(tn(.36,.36,.12,i0,0,-.06,0,8),e*.56,.36,t,[0,0,C1/2]));return n.push(an(tn(.13,.15,.14,c0,0,0,0,8),0,.93,-4.09,[-C1/2,0,0]),R(.68,.16,.06,`#f4f1e4`,0,2.42,-4.12),Ch([[0,3.28,.3],b0],.022,i0,{line:!0,seg:3,caps:[!1,!1]}),R(1.2,.13,.1,`#3a3d3f`,0,.46,-4.13),R(1.2,.13,.1,`#3a3d3f`,0,.46,4.13)),Sm([vm(Ct(n),[...x0.filter(([e])=>e!==n0),[n0,U.glass,1],[`#17120f`,U.plastic]],S0)])}var tv={lengths:[8.7,5.4,8.7],gap:.6},nv=`#eff0ec`,rv=`#151b1f`,iv=`#2a2e31`,av=[[.98,.17],[1.16,.24],[1.2,.5],[1.2,.98],[1.195,1.05],[1.15,2.34],[1.12,2.5],[1.06,2.66],[.9,2.8],[.6,2.85],[0,2.87]],ov=(e,t=1)=>[...av.map(([n,r])=>[n*t,r,typeof e==`function`?e(r):e]),...av.slice(0,-1).reverse().map(([n,r])=>[-n*t,r,typeof e==`function`?e(r):e])],sv=av.length,cv=e=>e<sv-1?e:2*sv-3-e,lv=e=>t=>{let n=cv(t);return t===2*sv-2?iv:e===`door`?n===0?iv:n<5?rv:n<6||n<8?nv:`#b9bdbc`:e===`post`?n===0?iv:n<3?E1:nv:n===0?iv:n<3?E1:n===3?nv:n===4?e===`win`?rv:nv:n<8?nv:`#b9bdbc`};function uv(e,t=[iv,iv]){return xh(e.map(([e,,t])=>ov(e,t??1)),(t,n)=>lv(e[t][1])(n),{loop:!0,crease:.55,caps:t})}function dv(e,t,n){for(let r of[1,-1]){for(let i of[t,(t+n)/2,n])e.push(Ch([[r*1.205,.3,i],[r*1.207,1,i],[r*1.155,2.34,i]],()=>[.022,.006],i===t||i===n?nv:`#59636a`,{line:!0,seg:4,side:[0,0,1],pow:.5,caps:[!1,!1],crease:.5}));e.push(R(.03,.03,n-t,`#d9c24a`,r*1.195,.26,(t+n)/2))}}var fv=(e,t)=>{for(let n of[1,-1])for(let r of[-.85,.85])t.push(an(tn(.31,.31,.12,`#3a3d40`,0,-.06,0,12),n*.9,.31,e+r,[0,0,C1/2]));t.push(R(1.5,.22,2.5,`#1b1d1f`,0,.12,e))},pv=[[1,.3],[1.08,.55],[1.06,2.35],[.92,2.66],[.7,2.72],[-.7,2.72],[-.92,2.66],[-1.06,2.35],[-1.08,.55],[-1,.3]],mv=[[[E1,nv,`#c9cccb`,`#d9c24a`],U.paint],[`#b9bdbc`,U.plastic,.1],[rv,U.glass,.42],[[`#59636a`,`#39444a`,`#34393c`,`#26292c`],U.rubber],[`#f7f9fb`,U.light,1.15],[s0,U.light,.9],[`#f29a1f`,U.light,.3],[`#6d7376`,U.metal],[i0,U.metal,.3]],hv=(e,t,n)=>Sm([vm(Ct(e),n?mv.map(e=>e[0]===rv?[rv,U.glass,1]:e):mv,[U.plastic,0,0]),t]);function gv(e,t,n,r,i,a){let o=[`#c4c8c8`,[U.plastic,0,t1]],s=[`#28405f`,[U.cloth,0,t1]],c=[`#e8ab0c`,[U.metal,.25,t1]],l=[`#4c5257`,[U.rubber,.2,t1]],u=e=>ov(e,.955).map(([e,t,n])=>[e,Math.min(t,2.66),n]);e.grid(t.map(([e])=>u(e)),(e,n)=>{let r=cv(n);return n===2*sv-2||r>8||r===4&&t[e][1]===`win`||r<5&&t[e][1]===`door`?null:o},(e,t)=>[-e,1.4-t,0]),e.quad([-1.14,.36,n],[1.14,.36,n],[1.14,.36,r],[-1.14,.36,r],l[0],l[1],[0,1,0]),e.quad([-1.05,2.6,n],[1.05,2.6,n],[1.05,2.6,r],[-1.05,2.6,r],`#dfe2e0`,[U.plastic,0,t1],[0,-1,0]);for(let t of[1,-1])Y(e,[t*.5,2.585,(n+r)/2],[.07,.014,(r-n)/2-.1],[`#f4f6f2`,[U.light,1.25,0]],{skip:`y`});let d=a,f=e=>!i.some(([t,n])=>e>t-.42&&e<n+.42);for(let t=n+.5;t<r-.45;t+=.84)if(f(t))for(let n of[1,-1])d++,r1(e,n*.7,.36,t,.38,d%5==0?-1:1,s),d*7%5<2&&a1(e,n*(d%2?.86:.55),.825,t,d%5==0?-1:1);for(let[t,n]of i){for(let r of[t-.05,n+.05])for(let t of[1,-1])i1(e,t*.62,.36,2.6,r,c,.018);a1(e,a%2?.4:-.45,.36,(t+n)/2,a%2?1:-1,{stand:!0})}for(let t of[1,-1])J(e,[t*.36,2.2,n+.2],[0,0,1],[[0,.016],[r-n-.4,.016]],c,5,[!1,!1])}function _v(e,t=!1){let n=tv.lengths[0]/2,r=[],i=e=>e<.4?.1*(.4-e)/.23:e<1?0:(e-1)*.44+Math.max(0,e-2.45)**2*2.4,a=[[0,.7],[.035,.8],[.12,.895],[.3,.955],[.62,.99]],o=1.5,s=a.map(([e,t])=>ov(t=>-n+i(t)+(o-i(t))*e/o,t));s.push(ov(-n+o)),r.push(xh(s,(e,t)=>{let n=cv(t);return t===2*sv-2||n===0?iv:n<3?E1:n===3?e<4?rv:nv:n<5||n<7&&e<2?rv:n<8?nv:`#b9bdbc`},{loop:!0,crease:.75}));let c=[-1,-.6,-.2,.2,.6,1],l=av.map(([e,t])=>c.map(r=>[r*(e<.5?0:e)*.7,t,-n+i(t)-.05*(1-r*r)]));r.push(xh(l.slice(0,-1),e=>e===0?iv:e<3?E1:e<7?rv:nv,{crease:.6,flip:!1}));let u=[[-n+o,`post`],[-n+1.55,`door`],[-n+2.55,`post`],[-n+2.65,`win`],[-n+5.55,`post`],[-n+5.65,`door`],[-n+6.95,`post`],[-n+7.05,`win`],[n-.28,`post`],[n-.06,`post`],[n,`post`,.95]];r.push(uv(u,[!1,iv]));let d=new q(.5);if(!t){gv(d,u,-n+o,n-.05,[[-n+1.55,-n+2.55],[-n+5.65,-n+6.95]],e?3:8);let t=[`#23272a`,[U.plastic,0,t1]];Y(d,[0,.86,-n+.62],[.84,.2,.22],t,{pitch:.12}),Y(d,[0,1.09,-n+.68],[.3,.06,.05],t,{pitch:.5});for(let e of[1,-1])Y(d,[e*.76,1.5,-n+o],[.38,1.12,.02],[`#8b9092`,[U.plastic,0,t1]]);Y(d,[0,2.42,-n+o],[.4,.2,.02],[`#8b9092`,[U.plastic,0,t1]]),d.quad([-1,.36,-n+.3],[1,.36,-n+.3],[1,.36,-n+o],[-1,.36,-n+o],`#33383b`,[U.rubber,0,t1],[0,1,0]),d.quad([-1,2.6,-n+.8],[1,2.6,-n+.8],[1,2.6,-n+o],[-1,2.6,-n+o],`#8b9092`,[U.plastic,0,t1],[0,-1,0]),r1(d,0,.42,-n+1.12,.24,1,t),e&&a1(d,0,.885,-n+1.12,1,{role:`driver`})}dv(r,-n+1.55,-n+2.55),dv(r,-n+5.65,-n+6.95);for(let e of[1,-1])for(let t of[4.1])r.push(Ch([[e*1.2,1.06,-n+t],[e*1.154,2.33,-n+t]],()=>[.018,.005],`#39444a`,{line:!0,seg:4,side:[0,0,1],pow:.5,caps:[!1,!1],crease:.5}));for(let t of[1,-1])r.push(eg(.3,.11,.05,.02,iv,t*.62,.8,-n-.008,[0,t*-.1,0],1),R(.12,.07,.02,e?`#f7f9fb`:s0,t*.68,.765,-n-.035,[0,t*-.1,0]),R(.09,.07,.02,e?`#f7f9fb`:`#f29a1f`,t*.55,.765,-n-.038,[0,t*-.1,0])),e&&r.push(eg(.1,.34,.12,.03,iv,t*1.29,1.95,-n+.62,[0,0,0],1),ln([t*1.08,2.18,-n+.7],[t*1.29,2.1,-n+.63],.018,iv,5));r.push(R(1.16,.19,.02,`#0b0d0e`,0,2.365,-n+i(2.45)-.05,[-.42,0,0])),xm(d,[0,2.46,-n+i(2.45)-.066],[-.54,0,0],[0,.075,.0335],Cm.dest2,w0),r.push(eg(1.5,.14,.12,.04,iv,0,.42,-n-.02,[0,0,0],1),Ch([[.05,1.08,-n-.03],[.3,1.6,-n+.2]],.01,i0,{line:!0,seg:4})),fv(-n+4.05,r),r.push(eg(1.7,.34,2.6,.08,`#c9cccb`,0,3,.2,[0,0,0],1),eg(1.5,.28,1.5,.08,`#b9bdbc`,0,2.98,2.75,[0,0,0],1));let f=hv(r,d,t);return o1(e?f:f.rotateY(C1),d,!e)}function vv(e=!1){let t=tv.lengths[1]/2,n=tv.gap,r=[],i=[[-t,`post`,.95],[-t+.06,`post`],[-t+.28,`win`],[-.75,`post`],[-.65,`door`],[.65,`post`],[.75,`win`],[t-.28,`post`],[t-.06,`post`],[t,`post`,.95]],a=new q(.5);r.push(uv(i)),e||gv(a,i,-t+.05,t-.05,[[-.65,.65]],6),dv(r,-.65,.65);for(let e of[1,-1]){let i=Array.from({length:8},(r,i)=>pv.map(([r,a])=>[r*(i%2?1.04:.95),a,e*(t-.03+(n+.06)*i/7)]));r.push(xh(i,e=>e%2?`#34393c`:`#26292c`,{loop:!0,caps:[!0,!0],crease:.3}))}fv(-1.75,r),fv(1.75,r),r.push(eg(1.6,.3,1.5,.08,`#c9cccb`,0,2.98,1.7,[0,0,0],1),R(1.2,.06,1.3,`#5b6063`,0,2.92,-1.2));for(let e of[1,-1])r.push(ln([e*.45,3,-.75],[e*.3,4.2,-1.95],.025,`#6d7376`,5),ln([e*.3,4.2,-1.95],[e*.12,5.4,-.95],.018,`#6d7376`,5),R(.07,.12,.07,`#7b3a2a`,e*.45,2.94,-1.7));for(let e of[-.12,.12])r.push(Ch([[-.85,5.33,-.95+e],[-.6,5.45,-.95+e],[.6,5.45,-.95+e],[.85,5.33,-.95+e]],.018,i0,{line:!0,seg:4}));return o1(hv(r,a,e),a)}var yv=()=>[_v(!0),vv(),_v(!1)],bv=()=>[_v(!0,!0),vv(!0),_v(!1,!0)];function xv(){let e=[],t=new q(.6),n=new q(.75),r=`#0e7f86`,i=`#f0e8d4`,a=`#1b1d1f`,o=[`#c5c9cb`,[U.metal,-.06,0]],s=[a,[U.plastic,0,0]],c=[`#141516`,[U.rubber,0,0]];for(let[e,t,r]of[[.53,.86,[1]],[-.53,.86,[-1]],[0,-1.12,[1,-1]]]){let i=.24,a=e=>[e+16,t,i];J(n,[e-.055,i,t],[1,0,0],[[0,i*.66],[-.004,i*.8],[.008,i*.95],[.024,i],[.086,i],[.102,i*.95],[.114,i*.8],[.11,i*.66]],[`#17181a`,a(U.rubber)],20,[!1,!1]);for(let o of r){let r=(r,a,s)=>n.grid([r,a].map(([n,r])=>Array.from({length:20},(a,s)=>{let c=s/20*w1;return[e+o*n,i+r*i*Math.cos(c),t+r*i*Math.sin(c)]})),s,[o,0,0],{loop:!0}),s=[`#d8dbd9`,a(U.metal)],c=[`#08090a`,a(U.plastic)];r([.054,.67],[.057,.6],s),r([.057,.6],[.036,.55],s),r([.036,.55],[.034,.36],(e,t)=>t%4<2?c:s),r([.034,.36],[.05,.3],s),r([.05,.3],[.062,.2],s),r([.062,.2],[.066,.001],s)}}for(let e of[1,-1])J(t,[e*.085,.24,-1.12],[0,1,.12],[[0,.016],[.36,.016]],o,8),J(t,[e*.085,.36,-1.105],[0,1,.12],Array.from({length:9},(e,t)=>[t*.018,t%2?.032:.02]),s,8,[!1,!1]);let l=(e,t,n,r,i=.1)=>[[t,n],[t,r-i],[t*.8,r-i*.25],[0,r],[-t*.8,r-i*.25],[-t,r-i],[-t,n]].map(([t,n])=>[t,n,e]);e.push(xh([l(-1.42,.1,.5,.74),l(-1.36,.2,.44,.86),l(-1.12,.3,.44,1),l(-.9,.46,.3,1.06),l(-.74,.58,.26,1.07),l(-.68,.58,.26,1.06)],(e,t)=>e>1&&e<4&&(t===0||t===5)?i:r,{caps:[r,`#2b2f31`],crease:.6,flip:!0})),e.push(xh([-1.38,-1.24,-1.08,-.94].map((e,t)=>[[.13,.36+(t===1||t===2?.16:.02)],[.12,.52],[-.12,.52],[-.13,.36+(t===1||t===2?.16:.02)]].map(([t,n])=>[t,n,e])),r,{crease:.5})),e.push(wh([0,.79,-1.36],[0,.79,-3],[[0,.085],[.09,.1],[.1,.085],[.115,.002]],e=>e<1?i:c0,16)),J(t,[0,.79,-1.449],[0,0,-1],[[0,.1],[.006,.107],[.018,.104],[.02,.088]],o,16,[!1,!1]),e.push(d0([-.58,.26,-.7],[.58,.26,-.7],[.58,.6,-.7],[-.58,.6,-.7],a,[0,0,-1])),e.push(R(1.12,.08,1.5,a,0,.27,-.05));let u=(e,t,n,r)=>[[t,n],[t,r-.05],[t-.05,r],[-t+.05,r],[-t,r-.05],[-t,n]].map(([t,n])=>[t,n,e]);e.push(xh([u(.28,.6,.27,.66),u(.58,.62,.27,.7),u(.66,.62,.5,.72),u(1.06,.62,.5,.78),u(1.14,.62,.3,.8),u(1.36,.58,.32,.8),u(1.42,.52,.4,.76)],(e,t)=>t===0||t===4?i:r,{caps:[r,r],crease:.6,flip:!0}),R(.98,.34,.9,`#0b0c0d`,0,.3,.86));for(let[t,n,r]of[[-.28,.5,.5],[.62,1.06,.74]])e.push(eg(n,.12,.42,.045,`#7a2f22`,0,r+.02,t,[0,0,0],1),R(n,.42,.09,`#7a2f22`,0,r+.09,t+.24,[.12,0,0]));e.push(R(.46,.22,.36,a,0,.35,-.28));let d=[-.92,-.84,-.3,.4,1.1,1.4,1.46],f=[.5,.6,.64,.66,.66,.63,.55],p=[1.74,1.82,1.87,1.89,1.88,1.84,1.76],m=e=>d.map((t,n)=>[[-1,-.13],[-.9,-.035],[-.5,0],[.5,0],[.9,-.035],[1,-.13]].map(([r,i])=>[r*f[n],p[n]+i*(n===0||n===6?.35:1)-e,t]));e.push(xh(m(0),(e,t)=>t===0||t===4||e===0||e===5?r:i,{crease:.6,flip:!1}),xh(m(.015),`#cfc6b0`,{crease:.6,flip:!0}));for(let t of[1,-1]){for(let[n,r]of[[[.55,1.03,-.72],[.56,1.75,-.84]],[[.58,.68,.32],[.62,1.78,.32]],[[.56,.78,1.36],[.59,1.74,1.4]]])e.push(l0([n[0]*t,n[1],n[2]],[r[0]*t,r[1],r[2]],.018,a));e.push(l0([t*.58,.95,.32],[t*.57,.95,1.36],.016,`#c5c9cb`),l0([0,1.04,-.78],[t*.3,1.13,-.62],.016,a),R(.03,.12,.09,`#c5c9cb`,t*.66,1.18,-.78),R(.09,.08,.03,s0,t*.44,.6,1.42),d0([t*.36,.86,-1.03],[t*.42,.86,-.96],[t*.42,.92,-.96],[t*.36,.92,-1.03],`#f29a1f`,[t*.5,0,-1]))}e.push(l0([-.55,1.42,-.785],[.55,1.42,-.785],.012,a),d0([-.18,.46,1.43],[.18,.46,1.43],[.18,.56,1.43],[-.18,.56,1.43],`#e9e9e4`,[0,0,1]));let h=[n0,[U.glass,.12,0]];t.quad([-.55,1.08,-.728],[.55,1.08,-.728],[.555,1.74,-.838],[-.555,1.74,-.838],h[0],h[1],[0,.1,-1]),Y(t,[.18,1.24,-.765],[.006,.2,.006],s,{roll:.5,pitch:-.16}),Y(t,[0,1.075,-.722],[.57,.014,.012],o),Y(t,[0,1.752,-.838],[.57,.014,.012],s),J(t,[0,.7,-.86],[0,1,.3],[[0,.03],[.36,.03]],s,8);for(let e of[1,-1])J(t,[e*.18,1.075,-.69],[e,.05,.35],[[0,.018],[.13,.018],[.135,.012]],c,8),Y(t,[e*.66,1.18,-.762],[.042,.055,.003],[`#a9bcc6`,[U.metal,-.2,0]]);Y(t,[0,1.09,-.76],[.14,.05,.05],s,{pitch:.6}),xm(t,[0,1.125,-.722],[.12,0,0],[0,.045,-.03],Cm.dials),a1(t,0,.6,-.27,1,{move:`tuk`,role:`driver`}),a1(t,-.24,.82,.62,1),a1(t,.26,.82,.6,1);for(let e of[1,-1]){J(t,[e*.615,1.715,.38],[0,0,1],[[0,.03],[.005,.038],[.93,.038],[.935,.03]],[`#cfc3a4`,[U.cloth,0,0]],8,[!0,!0]);for(let n of[.55,.85,1.15])Y(t,[e*.615,1.715,n],[.041,.041,.012],[`#5a3a22`,[U.cloth,1,0]]);for(let n=0;n<26;n++){let a=t=>{let r=-.8+(n+t)/26*2.16,i=.6+.06*lm(-.9,.3,r)-.03*lm(1,1.45,r),a=1.69+.065*lm(-.92,.2,r)-.03*lm(1,1.45,r);return[e*(i+.004),a,r]},o=a(0),s=a(1),c=[.18,.5,.82].map((e,t)=>{let n=a(e);return n[1]-=t===1?.075:.06,n}),l=[n%2?r:i,[U.cloth,0,0]];for(let n of[1,-1])t.tri(o,c[0],c[1],l[0],l[1],[e*n,0,0]),t.tri(o,c[1],s,l[0],l[1],[e*n,0,0]),t.tri(s,c[1],c[2],l[0],l[1],[e*n,0,0])}J(t,[e*.63,.2,-.55],[0,0,1],[[0,.02],[1,.02]],o,8,[!0,!0]),Y(t,[e*.44,.7,1.425],[.045,.03,.012],[`#f29a1f`,[U.light,.3,0]]),Y(t,[e*.56,.98,.32],[.006,.3,.006],o),J(t,[e*.3,.33,1.46],[0,1,0],[[0,.018],[.14,.018]],o,8)}J(t,[-.52,.4,1.47],[1,0,0],[[0,.02],[.004,.026],[1.036,.026],[1.04,.02]],o,10,[!0,!0]),J(t,[-.24,.42,-1.5],[1,0,0],[[0,.016],[.004,.02],[.476,.02],[.48,.016]],o,8,[!0,!0]);for(let e of[1,-1])J(t,[e*.1,.5,-1.38],[0,-.6,-1],[[0,.012],[.14,.012]],o,6);xm(t,[0,.56,1.438],[.2,0,0],[0,.043,0],[Cm.plate[0]+512,Cm.plate[1]+324,Cm.plate[2],Cm.plate[3]]);for(let e of[1,-1])bm(t,[.32,.42,.52,.6].map(t=>[[e*.6205,t,.62],[e,0,0]]),{w:.005,b:.003,edge:[i,[U.paint+32,0,0]]});return o1(Sm([vm(Ct(e),[[[r,i],U.paint],[`#7a2f22`,U.cloth,1],[`#cfc6b0`,U.cloth],[`#c5c9cb`,U.metal,-.05],[c0,U.light,1],[s0,U.light,.9],[`#f29a1f`,U.light,.3]],[U.plastic,0,0]),t,n]),t)}function Sv(e,t,n){return xh(e.map(([e,n,r,i])=>{let a=[[n,i],[T1(r,n,.72),i*.62],[T1(r,n,.35),i*.28],[r,0],[r*.6,t]];return[...a,...a.slice().reverse().map(([e,t])=>[-e,t])].map(([t,n])=>[t,n,e])}),n,{caps:[!0,!0],crease:.6,flip:!1})}var Cv=(e,t=0,n=0,r)=>xh(e.map(([e,r,,i])=>[[Math.max(0,r-n),i+t,e],[-Math.max(0,r-n),i+t,e]]),r,{flip:!0,crease:.6});function wv(){let e=`#e2621b`,t=`#f1f1ec`,n=`#1c2a33`,r=[],i=[-24,-23.2,-21.5,-19,-15.5,-11,0,11,16,20,22.8,24],a=[.5,1.7,2.9,3.9,4.55,4.85,4.9,4.85,4.7,4.3,3.6,3],o=[.05,.55,1.5,2.6,3.7,4.4,4.6,4.5,4.2,3.6,2.8,2.2],s=[3.1,2.95,2.75,2.55,2.4,2.3,2.25,2.3,2.35,2.45,2.55,2.6],c=i.map((e,t)=>[e,a[t],o[t],s[t]]);r.push(Sv(c,-.9,(t,n)=>{let r=n<5?n:8-n;return r===0||r===1||r===2?e:`#3a1f1a`}),Cv(c,-.05,.02,`#7d8a86`));for(let e of[1,-1])r.push(Ch(c.map(([t,n,r,i])=>[e*(T1(r,n,.86)+.1),i*.8,t]),()=>[.16,.13],`#17191a`,{line:!0,seg:4,side:[0,1,0],pow:.6,crease:.6})),r.push(xh(c.slice(0,5).map(([t,n,,r],i)=>[[e*n,r,t],[e*(n+.06),r+[.95,.95,.9,.8,.1][i],t],[e*(n-.06),r+[.95,.95,.9,.8,.1][i],t+.05],[e*(n-.08),r-.1,t+.05]]),t,{crease:.5,flip:e>0}));let l=(e,t,n,r,i,a=.6)=>[[e*.42,t],[e*.78,t+r*.3],[e,t+r],[e,n-a],[e-a,n],[-e+a,n],[-e,n-a],[-e,t+r],[-e*.78,t+r*.3],[-e*.42,t]].map(([e,t])=>[e,i,t]),u=(e,i,a,o,s,c,u,d,f=t)=>{r.push(xh([l(e,i,a,o,s),l(e,i,a,o,c)],f,{loop:!0,crease:.5}),xh([l(e+.25,i-.35,a+.25,o,c),l(e+.25,i-.35,a+.25,o,c+.16)],t,{loop:!0,caps:[!0,`#c9cfcc`],crease:.5}));let p=Math.max(2,Math.round((a-1-(i+o+.4))/1.55)),m=(a-1-(i+o+.4))/p,h=l(e,i,a,o,0),g=new u0;for(let t of[1,-1])for(let r=0;r<p;r++){let a=i+o+.4+r*m+.14,s=a+m-.28,c=t*(e+.012);g.quad([c,u,a],[c,u,s],[c,d,s],[c,d,a],n,[t,0,0])}for(let[e,t,r]of[[9,0,.04],[0,1,.06],[1,2,.1],[8,9,.06],[7,8,.1]]){let i=h[e],a=h[t],o=(e,t)=>[T1(i[0],a[0],e)*1.003,t,T1(i[2],a[2],e)-.015];g.quad(o(r,u),o(1-r,u),o(1-r,d),o(r,d),n,[i[0]+a[0],0,-8])}for(let t=-2;t<=2;t++){let r=t*e*.32,i=t?0:s+.12;g.quad([r-e*.11,i||u,a+.012],[r+e*.11,i||u,a+.012],[r+e*.11,d,a+.012],[r-e*.11,d,a+.012],t?n:`#8f9a9a`,[0,0,1])}r.push(g.done(.3))};u(4.35,-16.2,17.2,3.4,2.2,4.75,3.25,4.25),u(3.95,-13.2,12.2,2.8,4.85,7.2,5.75,6.75),u(2.5,-11.3,-6.6,1.5,7.3,9.6,8.25,9.25),r.push(xh([l(4.37,-16.22,17.22,3.4,2.35),l(4.37,-16.22,17.22,3.4,2.75)],e,{loop:!0,crease:.5}),xh([l(3.97,-13.22,12.22,2.8,5.02),l(3.97,-13.22,12.22,2.8,5.34)],e,{loop:!0,crease:.5}));let d=(e,t,n,r)=>Array.from({length:12},(i,a)=>{let o=a/12*w1;return[t*Math.cos(o),e,r+n*Math.sin(o)]});r.push(xh([d(7.2,1.15,1.75,3.2),d(9.6,1,1.5,3.5),d(9.6,1.02,1.52,3.5),d(10.3,.98,1.42,3.6)],t=>t?`#1b1d1f`:e,{loop:!0,caps:[!1,`#0c0d0e`],crease:.6})),r.push(ln([0,9.7,-8],[0,14,-7.6],.09,t,6,.05),R(1.9,.12,.18,t,0,11.4,-7.9),R(1.5,.12,.2,`#d9dcda`,0,12.4,-8.05),ln([-1,11.45,-7.9],[1,11.45,-7.9],.04,t,5),ln([0,9.7,-6.8],[0,12.4,-7.7],.05,t,5));for(let n of[1,-1]){for(let e of[-4,-2.2,8.2,10])r.push(an(tn(.36,.36,1.3,`#e8e9e5`,0,-.65,0,8),n*3.35,7.75,e,[C1/2,0,0]),R(.5,.1,.9,`#8b9094`,n*3.35,7.34,e));for(let t of[-9,0,9])r.push(wh([n*4.37,3,t],[n*9,3,t],[[0,.34],[.09,.34],[.1,.18],[.02,.17]],e,10));let i=(e,n,i)=>{for(let i of[.5,1])r.push(Ch(e.map(([e,t,r])=>[e,t+n*i,r]),.03,t,{line:!0,seg:3,side:[0,1,.2],caps:[!1,!1]}));for(let a=0;a<e.length-1;a++)for(let o=0;o<=i;o++){let s=o/i,c=e[a],l=e[a+1],u=T1(c[0],l[0],s),d=T1(c[1],l[1],s),f=T1(c[2],l[2],s);r.push(Ch([[u,d,f],[u,d+n,f]],.03,t,{line:!0,seg:3,caps:[!1,!1],side:[1,0,0]}))}};i([[n*4.6,2.35,17.5],[n*4.2,2.42,20],[n*3.5,2.5,22.8],[n*2.9,2.55,23.9],[0,2.55,23.95]],1.05,2),i([[n*4.45,4.9,12.6],[n*4.45,4.9,16.9],[n*3.9,4.9,17.3],[0,4.9,17.3]],1.05,3),i([[n*4.05,7.35,-5.5],[n*4.05,7.35,11.9],[0,7.35,12.3]],1,6)}return Ct(r)}function Tv(){let e=`#f2f2ee`,t=`#1f3b5c`,n=[],r=[[-3.6,.03,.01,.98],[-2.75,.55,.26,.9],[-1.1,1.09,.8,.8],[1,1.2,.95,.76],[2.5,1.02,.72,.78],[3.4,.84,.5,.82]];n.push(Sv(r,-.35,(n,r)=>{let i=r<5?r:8-r;return i===0||i===1?e:i===2?t:`#7a2320`}),Cv(r,0,0,`#d8d3c4`));let i=(e,t,n,r)=>[[-.36*t,n],[.36*t,n],[.72*t,n+1.1],[.72*t,r],[-.72*t,r],[-.72*t,n+1.1]].map(([t,n])=>[t,e,n]);n.push(xh([i(.74,1,-2,1),i(1.14,.9,-1.7,.96)],(t,n)=>e,{loop:!0,caps:[!1,!0],crease:.5}));let a=new u0;for(let e of[1,-1])a.quad([e*.708,.89,-.65],[e*.708,.89,.75],[e*.682,1.02,.75],[e*.682,1.02,-.5],`#17212a`,[e,.2,0]),n.push(l0([e*1.1,.8,-.3],[0,7.2,-.62],.008,`#9ba1a5`),l0([e*.8,.82,3.2],[e*.8,1.35,3.25],.016,`#c5c9cb`));return n.push(a.done()),n.push(R(1.1,.02,1.7,`#8a6a44`,0,.795,2.1),R(.09,.16,1.7,e,.62,.78,2.1),R(.09,.16,1.7,e,-.62,.78,2.1)),n.push(l0([0,.95,-.6],[0,9.2,-.6],.055,`#c9cdd0`,4),l0([0,1.95,-.6],[0,1.88,2.5],.05,`#c9cdd0`)),n.push(Ch([[0,2.08,-.5],[0,2.1,.4],[0,2.02,1.5],[0,1.95,2.45]],e=>[.13-.07*e,.15-.08*e],t,{n:3,seg:4})),n.push(Ch([[0,1,-3.52],[0,5,-2.1],[0,8.8,-.7]],e=>.055-.035*e,e,{line:!0,seg:3,caps:[!1,!1]}),l0([-.7,6,-.6],[.7,6,-.6],.018,`#c9cdd0`)),n.push(l0([-.8,1.35,3.25],[.8,1.35,3.25],.016,`#c5c9cb`),R(.2,.75,.2,`#26292c`,.4,.3,3.55),R(.05,.9,.32,e,-.1,-.2,3.52)),Ct(n)}var Ev=`attribute vec3 aMat; attribute float aSpin; varying vec3 vMt; varying vec3 vOp; varying float vTaxi;
float flag_(inout float f, float b) { float y = step(b - .25, f); f -= b * y; return y; }`,ey=`
float f_ = aMat.x; vMt = aMat; float plate_ = flag_(f_, 256.), drive_ = flag_(f_, 128.), taxi_ = flag_(f_, 64.), bias_ = flag_(f_, 32.), spin_ = flag_(f_, 16.); vMt.x = f_; vTaxi = 0.;
float roll_ = mod(aSpin, 100.), seed_ = floor(aSpin / 100.);
#ifdef USE_INSTANCING
  if (aSpin == 0.) seed_ = floor(fract(sin(dot(instanceMatrix[3].xz, vec2(12.99, 78.23))) * 437.5) * 16.);
#endif
#ifdef USE_INSTANCING_COLOR
  vTaxi = step(instanceColor.r, -.5);
#endif
if (spin_ > .5) { vMt.yz = vec2(0., .35); float c_ = cos(roll_), s_ = sin(roll_); objectNormal.yz = vec2(c_ * objectNormal.y + s_ * objectNormal.z, c_ * objectNormal.z - s_ * objectNormal.y); }
if (drive_ > .5 && aSpin == 0.) vMt.y = 0.;
if (plate_ > .5) vMt.yz += vec2(mod(seed_, 2.) * .5, floor(mod(seed_, 16.) * .5) * ${(108/1024).toFixed(6)});`,ty=`
if (spin_ > .5) { float c_ = cos(roll_), s_ = sin(roll_); vec2 q_ = transformed.yz - aMat.zy; transformed.yz = aMat.zy + vec2(c_ * q_.x + s_ * q_.y, c_ * q_.y - s_ * q_.x); }
if (taxi_ > .5 && vTaxi < .5) transformed = vec3(0., .3, 0.); vOp = position;`,ny=`vColor = vec4(color, 1.);
#ifdef USE_INSTANCING_COLOR
  if (vMt.x < .5) vColor.rgb *= vTaxi > .5 ? (aMat.y > .5 ? vec3(.045, .30, .24) : vec3(.010, .011, .012)) : max(instanceColor.rgb, 0.);
#endif`,ry=`varying vec3 vMt; varying vec3 vOp; uniform sampler2D tAtlas;
float h31_(vec3 p) { p = fract(p * .1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float n3_(vec3 p) { vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec2 o = vec2(0., 1.);
  return mix(mix(mix(h31_(i), h31_(i + o.yxx), f.x), mix(h31_(i + o.xyx), h31_(i + o.yyx), f.x), f.y), mix(mix(h31_(i + o.xxy), h31_(i + o.yxy), f.x), mix(h31_(i + o.xyy), h31_(i + 1.), f.x), f.y), f.z); }
vec3 bump_(vec3 p, vec3 n, float h) { vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float d = dot(sx, r1); return normalize(abs(d) * n - sign(d) * (dFdx(h) * r1 + dFdy(h) * r2)); }
// what shiny things see at eye level is not open sky but the fronts across the street
vec3 street_(vec3 L, vec3 r, vec3 p, float rough) { float a = atan(r.z, r.x) * 3.2 + dot(p.xz, vec2(.021, .017)), b = floor(a), e = .34 + .22 * h31_(vec3(b, 3., 7.)), s = .02 + rough * .5, k = smoothstep(e - s, e + s, r.y);
  vec2 w = vec2(fract(a * 2.5), fract(r.y * 4.4 / e)); float win = smoothstep(.28, .33, w.x) * (1. - smoothstep(.67, .72, w.x)) * smoothstep(.2, .25, w.y) * (1. - smoothstep(.73, .78, w.y)) * (1. - smoothstep(.05, .5, rough)) * step(0., r.y);
  vec3 wall = L * mix(vec3(.50, .44, .36), vec3(.42, .35, .25), h31_(vec3(b, 9., 1.))) * (1. - .34 * win); vec3 gr = L * mix(.75, .4, (1. - smoothstep(-.7, 0., r.y))); float hz = .05 + rough * .3; return mix(mix(gr, wall, smoothstep(-hz, hz, r.y)), L, k * step(0., r.y)); }`,iy=`
int kind_ = int(vMt.x + .5); float pa_ = vMt.y, sky_ = kind_ == 9 ? 1. : vMt.z > 1. ? .5 : 1. - vMt.z, lit_ = kind_ == 9 ? 0. : max(vMt.z - 1., 0.), cc_ = 0., ccr_ = .06, h_ = 0., F0_ = .04, alpha_ = 1., fz_ = 0.;
float px_ = max(length(dFdx(vOp)), length(dFdy(vOp))), big_ = n3_(vOp * 5.3 + 11.);
if (kind_ == 0) { roughnessFactor = .46; metalnessFactor = .12; cc_ = 1.; ccr_ = .035 + .05 * big_; }
else if (kind_ == 1) { roughnessFactor = .03; metalnessFactor = 0.; F0_ = .075; alpha_ = pa_; }
else if (kind_ == 2) { roughnessFactor = .2 + pa_ + .1 * big_; metalnessFactor = .95; }
else if (kind_ == 3) { roughnessFactor = .86 - pa_ * .5; metalnessFactor = 0.; float k = (1. - smoothstep(.0004, .0016, px_)); if (k > .01) h_ = n3_(vOp * 900.) * .00012 * k; }
else if (kind_ == 4) { roughnessFactor = .5 + pa_; metalnessFactor = 0.; float k = (1. - smoothstep(.0004, .0014, px_)); if (k > .01) h_ = n3_(vOp * 1100.) * .00004 * k; }
else if (kind_ == 5) { roughnessFactor = .22; metalnessFactor = 0.; cc_ = 1.; totalEmissiveRadiance += vColor.rgb * (pa_ * uNight * 5. + max(pa_ - 1., 0.) * 1.6); }
else if (kind_ == 6) { roughnessFactor = pa_ > .5 && pa_ < 1.5 ? .62 : .94; metalnessFactor = 0.; fz_ = .5; float k = pa_ < .5 ? (1. - smoothstep(.00025, .00075, px_)) : (1. - smoothstep(.0003, .0014, px_));
  diffuseColor.rgb *= .8 + .4 * n3_(vOp * vec3(60., 45., 60.));
  if (k > .01) { if (pa_ < .5) { vec3 q = vOp * 2900.; float w = sin(q.x + q.z) * sin(q.y - q.z * .6 + q.x * .4); h_ = w * .00008 * k; diffuseColor.rgb *= 1. + .16 * w * k; }
    else if (pa_ < 1.5) { float g = n3_(vOp * 620.) + .5 * n3_(vOp * 1500.); h_ = g * .00022 * k; diffuseColor.rgb *= .82 + .24 * g; }
    else { vec2 q = vOp.xz * 330.; q.x += .5 * floor(mod(q.y, 2.)); q = fract(q) - .5; float o = (1. - smoothstep(.22, .34, length(q))); h_ = -o * .0006 * k; diffuseColor.rgb *= 1. - .62 * o * k; } } }
else if (kind_ == 7) { roughnessFactor = .5 + .12 * big_; metalnessFactor = 0.; F0_ = .032; float k = (1. - smoothstep(.0003, .0012, px_)), g = n3_(vOp * vec3(700., 420., 520.)), b = n3_(vOp * 85.); h_ = (g * .00009 + b * .00012) * k; diffuseColor.rgb *= vec3(1.03, .97, .94) * (.86 + .2 * b + .08 * g); }
else if (kind_ == 8) { float a = n3_(vec3(vOp.x * 95., vOp.y * 7., vOp.z * 95.)), b = n3_(vec3(vOp.x * 21., vOp.y * 2.4, vOp.z * 21.)), s = .55 * a + .45 * b; diffuseColor.rgb *= mix(vec3(.62, .56, .5), vec3(1.25, 1.2, 1.1), s); roughnessFactor = .55; metalnessFactor = 0.; cc_ = .35; ccr_ = .25; h_ = a * .0002 * (1. - smoothstep(.001, .004, px_)); }
else { float g = max(vColor.r - 1., 0.); vec3 t = texture2D(tAtlas, vMt.yz).rgb; diffuseColor.rgb = min(diffuseColor.rgb, vec3(1.)) * t; if (g > 0.) totalEmissiveRadiance += t * (g > .7 ? 1.1 : uNight * 1.3); roughnessFactor = .5; metalnessFactor = 0.; cc_ = .2; ccr_ = .25; }
#ifdef DIRT
{ float g = n3_(vOp * vec3(9., 14., 9.)) * .6 + n3_(vOp * vec3(38., 22., 38.)) * .4, lo = (1. - smoothstep(.12, .95, vOp.y)), d = clamp(lo * lo * .75 + g * .5 - .35, 0., .7) * (kind_ == 1 ? .25 : kind_ == 6 || kind_ == 5 ? .3 : 1.) + (kind_ == 1 ? .03 * g : .015);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.17, .145, .115), d * .62); roughnessFactor = mix(roughnessFactor, .92, d * .8); metalnessFactor *= 1. - d; cc_ *= 1. - .85 * d; ccr_ += .25 * d; if (kind_ == 1) alpha_ = min(1., alpha_ + d * .5); }
#endif`,ay=`
material.clearcoat = cc_; material.clearcoatF0 = vec3(.055); material.clearcoatRoughness = min(max(ccr_, .045) + geometryRoughness, 1.); material.specularColor = vec3(F0_); material.specularColorBlended = mix(vec3(F0_), diffuseColor.rgb, metalnessFactor); material.specularF90 = kind_ == 6 ? .4 : 1.;`,oy=`
{ vec3 wn = inverseTransformDirection(normal, viewMatrix), wv = inverseTransformDirection(geometryViewDir, viewMatrix), wc = inverseTransformDirection(clearcoatNormal, viewMatrix), R_ = reflect(-wv, wn), Rc_ = reflect(-wv, wc); float o_, k_ = 0.;
#ifdef STREET
  k_ = stNear(vWp); if (k_ > 0.) { vec3 a_ = stMirror(vWp, normalize(mix(R_, wn, pow(material.roughness, 4.))), stLod(material.roughness)), b_ = cc_ > .01 ? stMirror(vWp, Rc_, stLod(material.clearcoatRoughness)) : vec3(0.); if (k_ < 1.) { a_ = mix(street_(radiance, R_, vWp, material.roughness), a_, k_); b_ = mix(street_(clearcoatRadiance, Rc_, vWp, material.clearcoatRoughness), b_, k_); } radiance = a_ * sky_; clearcoatRadiance = b_ * sky_; }
#endif
  if (k_ <= 0.) { radiance = street_(radiance, R_, vWp, material.roughness) * sky_; if (cc_ > .01) clearcoatRadiance = street_(clearcoatRadiance, Rc_, vWp, material.clearcoatRoughness) * sky_; }
  irradiance = shadeLight(irradiance, wn, vWp, o_) * sky_;
#ifndef STREET
  irradiance *= mix(vec3(.62, .56, .5), vec3(1.), smoothstep(-.6, .7, wn.y));
#endif
  float rim_ = pow(1. - max(dot(normal, geometryViewDir), 0.), 3.);
  if (kind_ == 7) irradiance *= vec3(1.09, 1.0, .96); if (fz_ > 0.) irradiance *= 1. + rim_ * fz_ * 1.4; }`,sy=`
outgoingLight += diffuseColor.rgb * vec3(1., .78, .5) * lit_ * uNight * 1.7;
if (kind_ == 1) { float k = max(dot(normal, geometryViewDir), 0.), F = F0_ + (1. - F0_) * pow(1. - k, 5.); outgoingLight = totalDiffuse * alpha_ + totalSpecular; diffuseColor.a = clamp(alpha_ + (1. - alpha_) * F, 0., 1.); } else diffuseColor.a = 1.;
#include <opaque_fragment>`,cy=new Map,ly=null;function uy({dirt:e=!0}={}){let t=e?`d`:`c`;if(cy.has(t))return cy.get(t);ly??=wm();let n=new c({vertexColors:!0,roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.05});return n.transparent=!0,n.depthWrite=!0,n.blending=5,n.blendSrc=201,n.blendDst=205,n.blendSrcAlpha=201,n.blendDstAlpha=201,n.defines.OWN_SHADE=``,e&&(n.defines.DIRT=``),fl(n,e=>{e.uniforms.tAtlas={value:ly},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Ev).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>`+ey).replace(`#include <begin_vertex>`,`#include <begin_vertex>`+ty).replace(`#include <color_vertex>`,``).replace(`#include <project_vertex>`,`#include <project_vertex>
`+ny+`
if (bias_ > .5) { vec4 q_ = projectionMatrix * vec4(mvPosition.xyz * .998, 1.); gl_Position.z = q_.z / q_.w * gl_Position.w; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+ry).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>`+iy).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (h_ != 0.) normal = bump_(-vViewPosition, normal, h_);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>`+ay).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>`+oy).replace(`#include <opaque_fragment>`,sy)},`vehicle`+t),cy.set(t,n),n}var dy=null,fy=()=>dy??=new Ee({colorWrite:!1,depthWrite:!1});`${5.7.toFixed(2)}`;var py=e=>{let t=new n(e);return[t.r,t.g,t.b]};py(`#3a322c`),py(`#c9c4ba`);var my=[[15,10],[43,24]],hy=[8,28],gy=130,_y=4,vy=420,yy=76,by={phone:1,cap:4,sunhat:8,glasses:16,backpack:32,tote:64,shopping:128,helmet:256,indoors:1024,lit:2048,sill:4096},xy=by.cap|by.sunhat|by.helmet,Sy=by.backpack|by.tote|by.shopping,Cy=`
#ifdef FAR
uniform highp sampler2D uCorners; vec4 aP, aN, aJ, aW; vec2 fuv_;
#else
attribute vec4 aP, aN, aJ, aW;
#endif
attribute vec4 aA, aB, aC, aD; uniform highp sampler2D uBones; uniform vec4 uGain, uYm, uHatC; uniform vec3 uHatR, uPalm, uRatio; varying vec4 vCloth, vPart; varying vec3 vSkin;
void bone_(int r, int b, vec3 p, vec3 n, float w, inout vec3 P, inout vec3 N) { ivec2 c = ivec2((r / ROWS) * BONES * 2 + b * 2, r % ROWS); vec4 q = texelFetch(uBones, c, 0); vec3 t = texelFetch(uBones, c + ivec2(1, 0), 0).xyz; P += w * (p + 2. * cross(q.xyz, cross(q.xyz, p) + q.w * p) + t); N += w * (n + 2. * cross(q.xyz, cross(q.xyz, n) + q.w * n)); }
void pose_(float r, vec3 p, vec3 n, vec3 hang, out vec3 P, out vec3 N) { P = vec3(0.); N = vec3(0.); int k = int(r + .5); if (hang.y < 0.) { bone_(k, HAND, p, n, 1., P, N); P += hang; N = n; return; } for (int i = 0; i < 4; i++) { if (aW[i] < .004) break; bone_(k, int(aJ[i] + .5), p, n, aW[i], P, N); } }
vec3 un_(float f) { vec3 c = floor(mod(abs(f) / vec3(65536., 256., 1.), 256.)) / 255.; return c * c; }
void body_(out vec3 P, out vec3 N) {
  vec4 Ym = uYm, hC = uHatC; vec3 hR = uHatR, palm = uPalm, ratio = uRatio;
  #ifdef FAR
  { int k = int(aB.w + .5) * 4, i = int(position.x + .5); aP = texelFetch(uCorners, ivec2(i, k), 0); aN = texelFetch(uCorners, ivec2(i, k + 1), 0); vec4 q = texelFetch(uCorners, ivec2(i, k + 2), 0); fuv_ = q.xy; aJ = vec4(mod(q.z, 32.), floor(q.z / 32.), 0., 0.); aW = vec4(q.w, 1. - q.w, 0., 0.);
    Ym = texelFetch(uCorners, ivec2(0, k + 3), 0); hC = texelFetch(uCorners, ivec2(1, k + 3), 0); hR = texelFetch(uCorners, ivec2(2, k + 3), 0).xyz; palm = texelFetch(uCorners, ivec2(3, k + 3), 0).xyz; ratio = texelFetch(uCorners, ivec2(4, k + 3), 0).xyz; }
  float raw = aP.w;
  #else
  float raw = floor(aP.w * 32767. + .5);
  #endif
  vec3 p = aP.xyz * 2., n = aN.xyz, P2, N2, hang = vec3(0.); float z = floor(raw / 64.), belly = (raw - z * 64.) / 63.; int flags = int(aB.y + .5), zi = int(z + .5); vPart = vec4(z, aN.w, 1., .2); vCloth = vec4(0.); vSkin = un_(aD.y) * 2. * (zi == 0 ? vec3(1.) : ratio);
  if (zi > 4) { int bit = 1 << (zi == 6 ? 0 : zi - 5); if ((flags & bit) == 0) { P = vec3(0., -9., 0.); N = vec3(0., 1., 0.); return; }
    #ifdef FAR
    vec2 g = fuv_;
    #else
    vec2 g = uv;
    #endif
    vCloth = vec4(mix(un_(zi == 7 || zi == 8 || zi == 13 ? aD.z : zi == 12 ? aD.w : aC.w) * g.x, vec3(.14 * g.x), g.y), 1.); if (zi == 12) { hang = p - palm; hang.y = min(hang.y, -1e-5); p = palm; } }
  else { float c = zi == 0 || zi == 4 ? aD.x : zi == 1 ? aC.x : zi == 2 ? aC.y : aC.z; vCloth = vec4(un_(c), c > .5 ? 1. : 0.); vPart.zw = zi == 0 || zi == 4 ? vec2(uGain.x, Ym.x) : zi == 1 ? vec2(uGain.y, Ym.y) : zi == 2 ? vec2(uGain.z, Ym.z) : vec2(uGain.w, Ym.w);
    if ((flags & ${xy}) != 0 && (zi == 0 || zi == 4)) { vec3 q = p - hC.xyz; float h = q.y + .161 * q.z; if (h > -.003) { float l = length(vec3(q.x, h, q.z) / hR); if (l > .965) p = hC.xyz + q * .965 / l; } } // hair stays under the hat
    if (belly > .01) { vec2 d = p.xz - vec2(0., hC.w); p.xz += d / max(length(d), .01) * belly * aB.z; } }
  if ((flags & 1024) != 0) vPart.y *= .3; if ((flags & 2048) != 0) vCloth.w += 2.;
  pose_(aA.x, p, n, hang, P, N);
  #ifndef COARSE
  pose_(aA.y, p, n, hang, P2, N2); P = mix(P, P2, aA.z); N = mix(N, N2, aA.z); if (aA.w > .001) { pose_(aB.x, p, n, hang, P2, N2); P = mix(P, P2, aA.w); N = mix(N, N2, aA.w); }
  #endif
  if ((flags & 4096) != 0 && P.y < .98) { P.y = .98; N = vec3(0., 1., 0.); } // leaning on a window sill: nothing below it
}`,wy=`
  int z_ = int(vPart.x + .5); float m_ = 0., s_ = 0., lit_ = step(1.5, vCloth.w), own_ = vCloth.w - 2. * lit_; diffuseColor.a = 1.;
  if (z_ < 5) { vec2 gx_ = dFdx(vMapUv), gy_ = dFdy(vMapUv);
    #ifdef PAIR
    vec4 tx_ = z_ == 0 || z_ == 4 ? textureGrad(uFaceMap, vMapUv, gx_, gy_) : textureGrad(map, vMapUv, gx_, gy_);
    #else
    vec4 tx_ = texture2D(map, vMapUv);
    #endif
    if (z_ == 4) { vec2 g_ = (abs(gx_) + abs(gy_)) * 1024.; diffuseColor.a = tx_.a * (1. + .3 * max(0., log2(max(g_.x, g_.y)))); m_ = 1.; } else { m_ = (1. - smoothstep(.15, .42, tx_.a)); s_ = smoothstep(.62, .88, tx_.a); }`;function Ty(e,t,n){let r=e===`far`,i=`#define BONES ${t.bones}
#define ROWS ${t.rows}
#define HAND ${t.hand}
${r?`#define FAR
#define COARSE
`:``}`,a=(e,t)=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`${i}#include <common>
${Cy}`).replace(`#include <uv_vertex>`,r?``:`#include <uv_vertex>`).replace(`#include <begin_vertex>`,``).replace(t,`vec3 transformed, objectNormal; body_(transformed, objectNormal);${r?` vMapUv = fuv_;`:``}`)},o=fl(new hn({map:n.map_.value,roughness:.85,metalness:0,side:2,alphaTest:.45,alphaToCoverage:!r,...r?{}:{blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201}}),e=>{a(e,`#include <beginnormal_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`${n.uFaceMap?`#define PAIR
uniform sampler2D uFaceMap;
`:``}#include <common>
varying vec4 vCloth, vPart; varying vec3 vSkin;`).replace(`#include <map_fragment>`,`${wy}
    vec3 c_ = tx_.rgb ${r?``:`/ mix(1., vPart.z, m_)`}; float y_ = max(dot(c_, vec3(.2126, .7152, .0722)), 0.); c_ = mix(c_, vCloth.rgb * pow(min(y_ / vPart.w, 5.), .82), m_ * own_) * mix(vec3(1.), vSkin, s_); diffuseColor.rgb = c_ * mix(${r?`.75`:`.45`}, 1., vPart.y); }
  else diffuseColor.rgb = z_ == 6 ? vec3(.02, .025, .03) : vCloth.rgb;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = z_ > 4 ? (z_ == 9 ? .1 : z_ < 7 || z_ == 13 ? .3 : .82) : z_ == 4 ? .6 : z_ == 3 ? .6 : z_ == 0 ? mix(.56, .7, m_) : mix(.62, .92, m_);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
if (z_ == 4) normal = normalize(vNormal); { vec3 e_ = normalize(vViewPosition); normal = normalize(normal + e_ * max(0., .12 - dot(normal, e_))); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .78, .5) * lit_ * uNight * 1.1; if (z_ == 6) totalEmissiveRadiance += vec3(.35, .42, .5) * (.25 + uNight);`)},`crowd_`+e+(n.uFaceMap?`2`:``));if(!r)return{m:o};let s=new vn({map:n.map_.value,side:2,alphaTest:.45});return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
//here`),a(e,`//here`),e.vertexShader=e.vertexShader.replace(`#define COARSE
`,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vCloth, vPart;`).replace(`#include <map_fragment>`,`${wy} }`)},s.customProgramCacheKey=()=>`crowdShade`,{m:o,d:s}}var Ey=e=>{let t=new n(e);return[t.r,t.g,t.b]},e2=(e,t=1)=>1+e.reduce((e,n)=>e*256+Math.min(255,Math.max(0,Math.round(Math.sqrt(n/t)*255))),0)|0,t2=e=>e.split(` `).map(e=>Ey(`#`+e)),n2=e=>e[0]*.2126+e[1]*.7152+e[2]*.0722,r2={f:t2(`e4e0d6 cfc6b4 24272c 2b3548 63303a 75836f a3b2c0 bd9d94 85888c ab8450 56667a 4c5846 8f5644 d5d8da 3b3f46 6f8ca3`),m:t2(`e2dfd8 24272c 2a3446 57616e 84888c 48533f 6a7c91 7f684f 58302f aeb4b8 39475b c0b6a3 33363b 8d9aa6`)},i2=t2(`2a374d 394b66 566880 22252b 1c1d20 857861 a1957c 56554f 3d433b 6d7078 2f3f58`),a2=t2(`1b1a1a 382a21 583d2a cfccc5 827e78 2a2f38 e3e1dc 1f1f21`),o2=t2(`130f0d 1f1611 2c1f17 3f2d1f 563f2a 75593a 9a7d53 54301f`),s2=t2(`77746f 98958f b6b3ad 5f5c58`),c2={cap:t2(`1f2329 2b3548 d8d4ca 5a2d2d 4b5644 7d7f82 8a7a62`),sunhat:t2(`c9b083 d9c8a4 bfa77c e6dfcf 3a3a3d`),helmet:t2(`dcdcd8 24272b 3c4a5c 8c2f2b 6f7b74`)},l2=t2(`22252a 2f3b4c 5a4632 7a5a3a 4a5546 8a8d90 6b2f30 a68d67 b7b0a2`),u2=t2(`c9b48f e6e4de b99b6c 6f8f8a c7ccd0`),d2=new z,f2=new x,p2=new x,m2=new z,h2=new pn,g2=new z(0,1,0),_2=0,v2=async()=>{performance.now()-_2<5||(await new Promise(e=>setTimeout(e)),_2=performance.now())},y2=new Set([`walk`,`idle`,`look`,`talk`,`phone`]),b2=class{constructor(e,{quality:t=1,base:n=`people/`,all:r=t>.6}={}){this.scene=e,this.q=t,this.base=n,this.all=r,this.ready=!1,this.people=[],this.kept=new Map,this.list=[],this.tables=[],this.looks=new Map,this.cast=new Map,this.warm=0,this.open=0,this.tick=0}load(){return this.loading??=this.fetch().catch(e=>(console.warn(`people:`,e.message),this))}async get(e){let t=await fetch(this.base+e);if(!t.ok)throw Error(`${t.status} ${e}`);return t}async fetch(){let t=performance.now(),n=this.log=[],r=e=>n.push(e+` `+Math.round(performance.now()-t)),[i,a]=await Promise.all([this.get(`people.bin`).then(async e=>ld(new Uint8Array(await e.arrayBuffer()))),this.get(`far.webp`).then(async e=>createImageBitmap(await e.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}))]),o=this.bones=i.bones,s=Object.values(i.skels).reduce((e,t)=>e+t.frames,0),c=Math.ceil(s/_y),l=o*2*_y,u=new Uint16Array(l*c*4),d=xn.toHalfFloat,f=0;this.skels=i.skels;for(let[e,t]of Object.entries(i.skels)){await v2();let n=i.buf[e+`_a`],r=t.frames;t.row=f;let a=0;for(let e=0;e<o;e++)for(let t=0;t<7;t++){let i=0;for(let s=0;s<r;s++){i+=n[a++];let r=f+s,p=Math.floor(r/c)*o*2+e*2;u[(r%c*l+p)*4+t]=d(i/8192)}}f+=r}let p=new ae(u,l,c,me,e);p.needsUpdate=!0,this.uBones={value:p},this.defs={bones:o,rows:c,hand:i.hand};let m=this.NK=i.total+i.pairs.length,h=this.F=1536;this.corners=new Float32Array(h*m*4*4),this.uCorners={value:new ae(this.corners,h,m*4,me,S)};let g=this.texture(a);this.used=0;let _=Ty(`far`,this.defs,{uBones:this.uBones,uCorners:this.uCorners,map_:{value:g},uGain:{value:new St(1,1,1,1)}});this.farPool=this.pool({position:new N(Float32Array.from({length:h*3},(e,t)=>t%3?0:t/3),3),normal:new N(new Float32Array(h*3),3)},Math.ceil(vy*Math.min(1,.3+this.q*.7)),_.m),this.view=new pn,this.lens=[9,9],this.look_=(e,t,n)=>{if(!n.isPerspectiveCamera||e.getRenderTarget()?.isWebGLCubeRenderTarget)return;this.view.copy(n.matrixWorldInverse);let r=n.projectionMatrix.elements;this.lens=[1/r[0],1/r[5]]},this.farPool.o.onBeforeRender=this.look_,this.shade=this.pool({position:this.farPool.o.geometry.attributes.position,normal:this.farPool.o.geometry.attributes.normal},yy,_.m);{let e=this.shade.o;e.customDepthMaterial=_.d,e.castShadow=!0,e.receiveShadow=!1,e.onBeforeRender=()=>{e.count=0},e.onBeforeShadow=()=>{e.count=this.shade.n}}let v=new re(1,1).rotateX(-Math.PI/2),y=new ne({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,vertexShader:`varying vec2 q; void main() { q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 q; void main() { float d = length(q); gl_FragColor = vec4(0., 0., 0., .62 * pow(max(1. - d, 0.), 1.4)); }`});if(this.soft=new rn(v,y,60),this.soft.frustumCulled=!1,this.soft.matrixAutoUpdate=!1,this.soft.count=0,this.soft.renderOrder=1,this.scene.add(this.soft),this.base_=[],this.pairs=i.pairs,await this.admit(i),this.ready=!0,r(`ready`),await this.dress(i.people),r(`12 near`),this.all){let e=await ld(new Uint8Array(await(await this.get(`people2.bin`)).arrayBuffer()));await this.admit(e),await this.dress(e.people)}return this.complete=!0,r(`all`),this}texture(e){let t=new a(e);return t.colorSpace=gt,t.flipY=!1,t.anisotropy=4,t.generateMipmaps=!0,t.minFilter=Et,t.needsUpdate=!0,t}async admit(e){let t=[];for(let n of e.people)this.base_[n.k]=n,n.buf=e.buf,t.push({...n,head:n.k,body:n.k,ratio:[1,1,1]});for(let e of this.pairs){let[n,r,i]=e,a=this.base_[n],o=this.base_[r];!e.used&&a&&o&&(e.used=!0,t.push({...o,name:a.name+` + `+o.name,head:n,body:r,ratio:i,pair:!0,eye:a.eye,hat:a.hat,ownHat:a.ownHat,covered:a.covered,own:a.own,face:a.face,gain:[a.gain[0],...o.gain.slice(1)],Y:[a.Y[0],...o.Y.slice(1)],rgb:[a.rgb[0],...o.rgb.slice(1)],rare:Math.min(a.rare,o.rare)}))}for(let e of t){await v2();let t=e.id=this.used++;e.moves=this.skels[e.sk].moves,e.row=this.skels[e.sk].row,this.corner(t,e),e.pools=null,e.dark=e.face?n2(e.face):.3,e.grey=!e.covered&&(()=>{let t=e.rgb[0],n=n2(t);return n>.1&&Math.max(...t)-Math.min(...t)<n*.75})(),this.people[t]=e}this.uCorners.value.needsUpdate=!0}corner(e,t){let n=this.F,r=this.corners,i=0,a=(t,i,a,o,s,c)=>{let l=((e*4+t)*n+i)*4;r[l]=a,r[l+1]=o,r[l+2]=s,r[l+3]=c};for(let[e,r]of[[t.body,`b`],[t.head,`h`]]){let t=this.base_[e].buf,o=`${e}_2${r}`,s=t[o+`i`];if(!s)continue;let c=t[o+`p`],l=t[o+`n`],u=t[o+`t`],d=t[o+`j`],f=t[o+`w`],p=e&7,m=e>>3;for(let e of s){if(i>=n)return;let t=c[e*4+3]>=320,r=u[e*2]/65535,o=u[e*2+1]/65535,s=f[e*4]+f[e*4+1]||1;a(0,i,c[e*4]/32767,c[e*4+1]/32767,c[e*4+2]/32767,c[e*4+3]),a(1,i,l[e*4]/127,l[e*4+1]/127,l[e*4+2]/127,l[e*4+3]/127),a(2,i,t?r:(p+.01+r*.98)/8,t?o:(m+.01+o*.98)/4,d[e*4]+32*d[e*4+1],f[e*4]/s),i++}}a(3,0,...t.Y);let o=t.hat??{c:[0,9,0],r:[1,1,1]};a(3,1,...o.c,t.axis),a(3,2,...o.r,0),a(3,3,...t.palm??[0,0,0],0),a(3,4,...t.ratio,0)}async dress(e){let t=this.q<.75?{resizeWidth:512,resizeHeight:512,resizeQuality:`high`}:{},n=e.map(e=>e.k);this.maps??=[];let r=async()=>{for(;n.length;){let e=n.shift(),r=await createImageBitmap(await(await this.get(`p${e}.webp`)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`,...t});await v2(),this.maps[e]=this.texture(r);for(let e of this.people)!e.pools&&this.maps[e.head]&&this.maps[e.body]&&this.near(e)}};await Promise.all([r(),r(),r(),r()])}near(e){let t=e.hat??{c:[0,9,0],r:[1,1,1]},n={uBones:this.uBones,map_:{value:this.maps[e.body]},uGain:{value:new St(...e.gain)},uYm:{value:new St(...e.Y)},uHatC:{value:new St(...t.c,e.axis)},uHatR:{value:new z(...t.r)},uPalm:{value:new z(...e.palm??[0,0,0])},uRatio:{value:new z(...e.ratio)},...e.pair?{uFaceMap:{value:this.maps[e.head]}}:{}},{m:r}=Ty(`near`,this.defs,n),i=t=>{let n=[[e.body,`b`],[e.head,`h`]].map(([e,n])=>[this.base_[e].buf,`${e}_${t}${n}`]).filter(([e,t])=>e[t+`i`]),r=n.reduce((e,[t,n])=>e+t[n+`p`].length/4,0),i=(e,t,i)=>{let a=new t(r*i),o=0;for(let[t,r]of n)a.set(t[r+e],o),o+=t[r+e].length;return a},a=[],o=0;for(let[e,t]of n){for(let n of e[t+`i`])a.push(n+o);o+=e[t+`p`].length/4}let s=(e,t,n)=>new N(e,t,n),c=s(i(`p`,Int16Array,4),4,!0),l=s(i(`n`,Int8Array,4),4,!0);return{position:c,aP:c,normal:l,aN:l,uv:s(i(`t`,Uint16Array,2),2,!0),aJ:s(i(`j`,Uint8Array,4),4,!1),aW:s(i(`w`,Uint8Array,4),4,!0),index:s(new Uint16Array(a),1,!1)}};e.pools=my.map(([,e],t)=>this.pool(i(t),Math.max(4,Math.ceil(e*Math.min(1,this.q))),r)),e.open=this.open=Math.max(this.open+1,this.warm+2)}pool(e,t,n){let r=new o,i=()=>new cn(new Float32Array(t*4),4),a=[i(),i(),i(),i()];for(let[t,n]of Object.entries(e))t===`index`?r.setIndex(n):r.setAttribute(t,n);[`aA`,`aB`,`aC`,`aD`].forEach((e,t)=>r.setAttribute(e,a[t]));let s=new rn(r,n,t);return s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.count=0,s.visible=!1,this.scene.add(s),{o:s,a,n:0,cap:t}}meshes(){return this.ready?[this.farPool.o,this.shade.o,this.soft,...this.people.flatMap(e=>e.pools?.map(e=>e.o)??[])]:[]}look(e,t){let n=t*64+e,r=this.looks.get(n);if(r)return r;this.looks.size>4e3&&this.looks.clear();let i=this.people[e],a=dt(t*7+e*131+5|0),o=i.female?`f`:`m`,s=e=>e[a()*e.length|0],c=e=>{let t=.86+a()*.28;return e.map(e=>Math.min(1,e*t))},l=i.pair?.12:.34,u=a()<l?0:c(s(r2[o])),d=u&&n2(u)<.03,f=a()<l+.08?0:c(s(i2));f&&d&&n2(f)<.02&&a()<.7&&(f=c(i2[a()*3|0])),i.suit&&a()<.8&&(f=u=c(t2(`1d2026 2a3040 34363b 4b4d52 8d8069`)[a()*5|0]));let p=a()<.4?0:s(a2),m=i.dark<.1?2:i.dark<.24?4:o2.length,h=i.covered||i.own||a()<.25?0:i.grey?s(s2):o2[a()*m|0],g=.9+a()*.17,_=a()*.05,v=0,y=[.1,.1,.1],b=a();i.child||(i.bag?v|=by[i.bag]:i.covered||(b<.15?v|=by.backpack:b<(i.female?.36:.2)&&(v|=by.tote)),a()<.1&&(v|=by.shopping)),!i.ownHat&&i.hat&&((b=a())<(i.female?.05:.12)||i.child&&b<.3?(v|=by.cap,y=s(c2.cap)):b<(i.female?.18:.16)&&(v|=by.sunhat,y=s(c2.sunhat))),!i.child&&i.name!==`Female_Adult_10`&&a()<.2&&(v|=by.glasses);let x=i.child?0:Math.max(-.006,a()**1.6*.034-.006),S=i.child?1:.955+a()*.085+x*.8;return this.looks.set(n,r={scale:.955+a()*.085,wide:S,fat:x,gear:v,helmet:e2(s(c2.helmet)),top:u?e2(u):0,low:f?e2(f):0,shoe:p?e2(p):0,hair:h?e2(h):0,skin:e2([g,g*(1-_),g*(1-_*1.8)],2),bag:e2(s(l2)),hat:e2(y),sack:e2(s(u2))}),r}person(e,t,n,r={}){let i=this.cast.get(e);if(i)return i.x=t,i.z=n,i.t=this.tick,i;if(this.cast.size>700)for(let[e,t]of this.cast)this.tick-t.t>900&&this.cast.delete(e);let a=this.dice??=dt(4711);return i={x:t,z:n,t:this.tick,want:r,seed:a()*1e6|0},i.who=this.pick(i),i.look=this.look(i.who,i.seed),i.full=this.people.length,this.cast.set(e,i),i}free(e){this.cast.delete(e)}twin(e,t=1e9){let n=t,r=this.people[e.who].head;for(let t of this.cast.values())t!==e&&this.tick-t.t<200&&this.people[t.who].head===r&&(n=Math.min(n,Math.hypot(t.x-e.x,t.z-e.z)));return n}seen(e,t,n){let r=d2.set(e,t+1,n).applyMatrix4(this.view),i=-r.z;return i>-2&&Math.abs(r.x)<i*this.lens[0]*1.15+1.5&&Math.abs(r.y)<i*this.lens[1]*1.15+2}pick(e){let{want:t,x:n,z:r}=e,i=this.people.length,a=new Float32Array(64).fill(99),o=new Float32Array(64).fill(99),s=this.dice;for(let t of this.cast.values())if(t!==e&&this.tick-t.t<200){let e=this.people[t.who],i=Math.hypot(t.x-n,t.z-r);i<a[e.head]&&(a[e.head]=i),i<o[e.body]&&(o[e.body]=i)}let c=0,l=-1e9;for(let e=0;e<i;e++){let n=this.people[e];if(n.child!==!!t.child||t.sex&&t.sex===`f`!==n.female||(t.bike?!n.bike:n.only===`bike`)||t.plain&&(n.covered||n.rare<1)||n.rare<1&&s()>n.rare)continue;let r=(t.name===n.name?9:0)+Math.min(a[n.head],60)/60*3+Math.min(o[n.body],40)/40*1.3+s()*.5+(t.bike&&n.only===`bike`?-.45:0);r>l&&(l=r,c=e)}return c}stride(e,t=1){let n=this.people[e].moves.walk;return n.speed*n.dur*t}table(e,t,n=2.1){return this.tables.some(r=>Math.hypot(r[0]-e,r[1]-t)<n)}begin(){this.list.length=0}add(e,t,n,r,i={}){this.ready&&this.list.push([e,t,n,r,i])}seat(e,t,n,r,i,a){if(!this.ready)return;let o=a.scale??1,s=a.mat??=new pn;s.multiplyMatrices(e,h2.compose(d2.set(t,n,r),f2.setFromAxisAngle(g2,-i),m2.set(o,o,o)));let c=s.elements;this.list.push([c[12],c[13],c[14],i,a])}keep(e,t){this.kept.set(e,t)}end(){if(!this.ready)return;this.warm++,this.tick++;for(let e of this.people)if(e.pools)for(let t of e.pools)t.n=0;this.farPool.n=this.shade.n=0;let e=ol.uEye.value,t=this.near_??=[],n=Math.min(1,.6+this.q*.4);t.length=0,this.dark=ol.uNight.value>.45;let r=n=>{let r=Math.hypot(n[0]-e.x,n[1]+1-e.y,n[2]-e.z);if(r<(n[4].mat&&!n[4].inside?185:gy)){let e=n[4];if(e.key!==void 0){let t=this.person(e.key,n[0],n[2],e.want);e.who=t.who,e.seed=t.seed,e.look=t.look}t.push([r,n])}};this.list.forEach(r);for(let e of this.kept.values())e.forEach(r);t.sort((e,t)=>e[0]-t[0]);let i=0;for(let[e,[n,r,a,o,s]]of t){if(e>34||i>=60)break;if(s.mat||s.inside)continue;let t=this.ground,c=s.move===`sit`||s.move===`sit2`,l=c?.3:0,u=n+Math.sin(o)*l,d=a-Math.cos(o)*l,f=t?(t(u+.3,d)-t(u-.3,d))/.6:0,p=t?(t(u,d+.3)-t(u,d-.3))/.6:0;f2.setFromUnitVectors(g2,d2.set(-f,1,-p).normalize()).multiply(p2.setFromAxisAngle(g2,-o)),h2.compose(d2.set(u,r+.012,d),f2,m2.set(c?.9:.78,1,c?1.1:.66)).toArray(this.soft.instanceMatrix.array,i++*16)}this.soft.count=i,this.soft.visible=i>0,this.soft.instanceMatrix.needsUpdate=!0;for(let[e,r]of t){let t=r[4].mat?hy:[my[0][0],my[1][0]];this.draw(r,e<t[0]*n?0:e<t[1]*n?1:2,e<46&&!r[4].inside)}let a=e=>{if(e.o.count=e.n,e.o.visible=e.n>0||e===this.farPool,e.n)for(let[t,n]of[[e.o.instanceMatrix,16],...e.a.map(e=>[e,4])])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*n),t.needsUpdate=!0};for(let e of this.people)e.pools&&e.pools.forEach(a);a(this.farPool),a(this.shade)}row(e,t,n,r){let i=e.moves[t]??e.moves.idle,a=n+(t===`walk`?r/(i.speed*i.dur):r/i.dur)*ol.uTime.value,o=(a-Math.floor(a))*i.n,s=Math.floor(o)%i.n;return[e.row+i.at+s,e.row+i.at+(s+1)%i.n,o-Math.floor(o)]}draw([e,t,n,r,i],a,o){let s=i.seed??0,c=i.who??this.who(s),l=this.people[c];if(!l)return;let u=this.farPool;if(l.pools&&this.warm>=l.open)for(;a<2;){if(l.pools[a].n<l.pools[a].cap){u=l.pools[a];break}a++}let d=i.look??this.look(c,s),f=i.scale??d.scale,p=i.wide??d.wide,m=f*p,h=i.move??`walk`,[g,_,v]=this.row(l,h,i.phase??0,i.speed??(h===`walk`||h.startsWith(`bike`)?0:1)),y=i.from?i.mix??0:0,b=y?this.row(l,i.from,i.fromPhase??0,i.from===`walk`||i.from.startsWith(`bike`)?0:1)[0]:0,x=d.gear;i.bare&&(x&=~Sy),i.gear!==void 0&&(x=i.gear),this.dark&&(x&=~(by.glasses|by.sunhat)),h===`phone`&&(x|=by.phone),i.inside&&(x=x&~by.sunhat|i.inside);let S=x&by.helmet?d.helmet:d.hat;i.mat?h2.copy(i.mat).scale(m2.set(p,1,p)):h2.compose(d2.set(e,t+(y2.has(h)?l.lift*f:0),n),f2.setFromAxisAngle(g2,-r),m2.set(m,f,m));let C=e=>{if(e.n>=e.cap)return;let t=e.n++,n=t*4;h2.toArray(e.o.instanceMatrix.array,t*16);let[r,i,a,o]=e.a.map(e=>e.array);r[n]=g,r[n+1]=_,r[n+2]=v,r[n+3]=y,i[n]=b,i[n+1]=x,i[n+2]=d.fat,i[n+3]=c,a[n]=d.top,a[n+1]=d.low,a[n+2]=d.shoe,a[n+3]=d.bag,o[n]=d.hair,o[n+1]=d.skin,o[n+2]=S,o[n+3]=d.sack};C(u),o&&C(this.shade)}who(e){return Math.abs(Math.imul(e|0,0x9e3779b1)>>>8)%this.people.length}},x2,S2=(e,t)=>x2??=new b2(e,t),C2={near:[24,31],mid:[78,94]},w2=1e7;async function T2(e,{srgb:t=!1,crop:n,repeat:r=!1,aniso:i=8}={},o){let s=await fetch(e);if(!s.ok||!/image/.test(s.headers.get(`content-type`)??``))throw Error(`missing `+e);let c={premultiplyAlpha:`none`,colorSpaceConversion:`none`},l=await s.blob(),u=n?await createImageBitmap(l,...n,c):await createImageBitmap(l,c),d=new a(u);return d.flipY=!1,d.premultiplyAlpha=!1,d.colorSpace=t?gt:``,d.generateMipmaps=!0,d.minFilter=Et,d.magFilter=ct,d.anisotropy=Math.min(i,o?.capabilities.getMaxAnisotropy()??1),r&&(d.wrapS=d.wrapT=ue),d.onUpdate=()=>{d.image.close?.(),d.onUpdate=null},d.needsUpdate=!0,o?.initTexture(d),d}function E2(e,t){let n=new o,r=e.buf,i=t.v0,a=t.nv,s=new Float32Array(a*3),c=t.s/32767;for(let e=0;e<a;e++)for(let n=0;n<3;n++)s[e*3+n]=r.p[(i+e)*4+n]*c+t.o[n];n.setAttribute(`position`,new N(s,3));let l=(e,t,r)=>n.setAttribute(e,new N(t.slice(i*r,(i+a)*r),r,!0));return l(`normal`,r.n,4),l(`uv`,r.u,2),l(`aV`,r.x,4),l(`aT`,r.t,4),n.setIndex(new N(a<65536?Uint16Array.from(r.i.subarray(t.i0,t.i0+t.ni)):r.i.slice(t.i0,t.i0+t.ni),1)),n.computeBoundingSphere(),n.computeBoundingBox(),n}var e4=`uniform vec4 uFade, uCrown; uniform float uTall;
#ifndef LAMPS_IN
uniform float uTime; uniform vec3 uSun, uEye;
#endif
vec3 org() { return (modelMatrix * instanceMatrix[3]).xyz; } float sizeOf() { return length(instanceMatrix[1].xyz); }
vec3 sway(vec3 p, vec3 o) { float k = smoothstep(.12, 1., p.y / uTall), g = .65 + .45 * sin(uTime * .37 + o.x * .045 + o.z * .03); vec2 d = vec2(sin(uTime * 1.15 + o.x) + .5 * sin(uTime * 2.6 + p.z * .7 + o.z), .8 * cos(uTime * .95 + o.z) + .5 * sin(uTime * 2.2 + p.x * .8)); return vec3(d.x, 0., d.y).xyz * k * g * uTall * .0042; }`,t4=`vec3 L_ = uSun.y > -.03 ? uSun : vec3(-.4518, .6225, .6426); vec3 o_ = org(); mat3 im_ = mat3(instanceMatrix); float s_ = sizeOf(); vec3 Lo_ = normalize(transpose(im_) * L_);`,n4=`varying vec2 vF; float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`,r4=`if (vF.x < .999 || vF.y > .001) { float n_ = ign(gl_FragCoord.xy); if (n_ >= vF.x || n_ < vF.y) discard; }`,i4=`vec3 vary(vec3 o) { vec2 q = fract(o.xz * vec2(.7123, .3719)); q = fract(q + dot(q, q.yx + 19.19)); return (.9 + .2 * q.x) * mix(vec3(1.07, 1., .86), vec3(.94, 1., 1.07), q.y); }`,a4=(e,t)=>{for(let[n,r]of Object.entries(t.userData.u))e.uniforms[n]=r;for(let t of[`uTime`,`uSun`,`uEye`])e.uniforms[t]??=ol[t]},o4=`
varying vec3 vLit; varying vec3 vTint; float gThrough, gGloss, gSolid = 0.; vec3 gLeaf; // vLit: sun, sky, gloss
void RE_Direct_Leaf(const in IncidentLight dl, const in vec3 gp, const in vec3 gn, const in vec3 gv, const in vec3 gc, const in PhysicalMaterial m, inout ReflectedLight r) {
  float nl = dot(gn, dl.direction), front = clamp(mix(nl * .72 + .28, nl, gSolid), 0., 1.), back = clamp(.42 - nl * .58, 0., 1.), thru = pow(clamp(-dot(gv, dl.direction), 0., 1.), 4.); vec3 c = dl.color * vLit.x;
  r.directDiffuse += c * BRDF_Lambert(m.diffuseColor) * front; r.directDiffuse += c * BRDF_Lambert(gLeaf) * gThrough * (back * .62 + thru * 1.15);
  ReflectedLight t = ReflectedLight(vec3(0.), vec3(0.), vec3(0.), vec3(0.)); RE_Direct_Physical(dl, gp, gn, gv, gc, m, t); r.directSpecular += t.directSpecular * vLit.x * gGloss;
}
#undef RE_Direct
#define RE_Direct RE_Direct_Leaf`,s4=`{ float k_ = vLit.y; reflectedLight.indirectDiffuse *= k_; reflectedLight.indirectDiffuse += reflectedLight.indirectDiffuse * gThrough * .35 * gLeaf / max(diffuseColor.rgb, .02); reflectedLight.indirectSpecular *= k_ * k_ * gGloss * .7; }`,c4=`gLeaf = diffuseColor.rgb; { float g_ = smoothstep(.0, .06, gLeaf.g - gLeaf.b); gLeaf = mix(gLeaf * vec3(1.12, .98, 1.12) + vec3(.02, .012, .03), gLeaf * vec3(1.32, 1.18, .5) + vec3(.01, .012, 0.), g_); }`;function l4(e,t){let n=new hn({map:e.leaf,alphaTest:.5,alphaToCoverage:!0,side:2,roughness:.62,metalness:0});return n.userData.u=t,fl(n,t=>{a4(t,n),t.uniforms.tNrm={value:e.leafN},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aV, aT; varying vec3 vLit, vTint; varying vec2 vF; varying float vPh; uniform vec3 uLeaf; uniform float uSlim;
${e4}${i4}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t4}
      float d_ = distance(uEye, o_), ph_ = normal4.w; vPh = aT.a < .5 ? -1. : fract(ph_ * 7.31 + .5); /* below 0: solid bark of a palm trunk */ vF = vec2(1. - smoothstep(uFade.z, uFade.w, d_), 1. - smoothstep(uFade.x, uFade.y, d_)); vec3 nO_ = normalize(normal);
      float lit_ = aV.x + aV.y * 1.5 * dot(nO_, Lo_); vLit = vec3(clamp(lit_ * 1.35, .02, 1.), aV.z, aV.w); vTint = aT.rgb * 2. * vary(o_) * mix(vec3(1.), uLeaf, aT.a);
      if (d_ > uFade.w || d_ < uFade.x) transformed = vec3(0.); else { transformed += sway(position, o_); transformed += nO_ * sin(uTime * (3.2 + ph_) + ph_ * 21. + o_.x) * .012 * aT.a; }`).replace(`#include <beginnormal_vertex>`,`vec4 normal4 = aN; vec3 objectNormal = normal;`).replace(`attribute vec4 aV, aT;`,`attribute vec4 aV, aT, aN;`).replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
      #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
        { vec3 c_ = (modelMatrix * instanceMatrix * vec4(uCrown.xyz, 1.)).xyz, q_ = vSunShadowWorldPosition.xyz - c_; q_.y *= 1. - uSlim; float R_ = uCrown.w * s_, b_ = dot(q_, L_), h_ = b_ * b_ - dot(q_, q_) + R_ * R_; vSunShadowWorldPosition.xyz += L_ * clamp(h_ > 0. ? sqrt(h_) - b_ : 0., 0., 2. * R_) * .92; } // the crown's own shade is baked, so ask the shadow map from outside it
      #endif`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tNrm; varying vec2 vF; varying float vPh;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${o4}`).replace(`#include <map_fragment>`,`float in_ = clamp((1. - vF.y) * 1.6 - vPh * .6, 0., 1.), out_ = clamp(vF.x * 1.6 - vPh * .6, 0., 1.), keep_ = min(in_, out_); if (keep_ < .01) discard;
      vec4 t_ = texture2D(map, vMapUv); vec3 px_ = dFdx(vWp), py_ = dFdy(vWp), gn_ = normalize(cross(px_, py_)); vec2 ux_ = dFdx(vMapUv), uy_ = dFdy(vMapUv); vec2 sz_ = vec2(textureSize(map, 0)); float lod_ = max(0., .5 * log2(max(dot(ux_ * sz_, ux_ * sz_), dot(uy_ * sz_, uy_ * sz_)))), eo_ = abs(dot(gn_, normalize(uEye - vWp)));
      diffuseColor.a = t_.a * (1. + lod_ * .22) * smoothstep(.15, .44, eo_) * smoothstep(0., .8, keep_); if (vPh < 0.) { diffuseColor.a = 1.; gSolid = 1.; } diffuseColor.rgb = t_.rgb * vTint;`).replace(`#include <normal_fragment_begin>`,`vec3 nt_ = texture2D(tNrm, vMapUv).xyz; vec3 normal = normalize(vNormal); float det_ = ux_.x * uy_.y - uy_.x * ux_.y; vec3 T_ = (px_ * uy_.y - py_ * ux_.y) * sign(det_), B_ = (px_ * uy_.x - py_ * ux_.x) * sign(det_); T_ = normalize(T_ + 1e-9); B_ = normalize(B_ + 1e-9); vec2 dn_ = nt_.xy * 2. - 1.;
      normal = normalize(normal + mat3(viewMatrix) * (T_ * dn_.x + B_ * dn_.y) * .85); vec3 nonPerturbedNormal = normal; float faceDirection = 1.; gThrough = nt_.z; gGloss = .35 + vLit.z; ${c4}`).replace(`#include <normal_fragment_maps>`,``).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, .42, vLit.z);`).replace(`#include <aomap_fragment>`,s4)},`rleaf`),n}function u4(e,t,n){let r=new hn({roughness:.93,metalness:0});return r.userData.u={...t,tBark:{value:e[n]}},fl(r,e=>{a4(e,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aV, aT; varying vec3 vLit, vTint, vOp, vOn; varying vec2 vF; uniform vec3 uBark;
${e4}${i4}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t4}
      float d_ = distance(uEye, o_); vF = vec2(1. - smoothstep(uFade.z, uFade.w, d_), 1. - smoothstep(uFade.x, uFade.y, d_)); vLit = vec3(1., aV.z, 0.); vTint = aT.rgb * 2. * uBark * mix(vec3(1.), vary(o_), .6); vOp = position + o_ * .37; vOn = normal; if (d_ > uFade.w || d_ < uFade.x) transformed = vec3(0.); else transformed += sway(position, o_);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tBark; uniform float uTile, uBump; varying vec3 vLit, vTint, vOp, vOn;`).replace(`#include <map_fragment>`,`
      vec3 w_ = pow(abs(normalize(vOn)), vec3(4.)); w_ /= w_.x + w_.y + w_.z; vec3 q_ = vOp * uTile; vec3 b_ = texture2D(tBark, q_.zy).rgb * w_.x + texture2D(tBark, q_.xy).rgb * w_.z + texture2D(tBark, q_.xz * .7).rgb * w_.y; diffuseColor.rgb = b_ * vTint;`).replace(`#include <normal_fragment_maps>`,`{ float h_ = dot(b_, vec3(.33)) * uBump / max(1., pow(max(length(dFdx(q_)), length(dFdy(q_))) * 400., 1.5)); vec3 sx_ = dFdx(-vViewPosition), sy_ = dFdy(-vViewPosition), r1_ = cross(sy_, normal), r2_ = cross(normal, sx_); float dt_ = dot(sx_, r1_); vec3 gr_ = sign(dt_) * (dFdx(h_) * r1_ + dFdy(h_) * r2_); normal = normalize(abs(dt_) * normal - clamp(gr_, -abs(dt_) * 1.5, abs(dt_) * 1.5)); }`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= mix(.42, 1., vLit.y); reflectedLight.indirectSpecular *= vLit.y * vLit.y;`)},`rwood`),r}var d4=`uniform vec4 uRow; // first row, height of the picture's middle, half its size, rows in all
void farCard(vec3 toEye, out vec3 p, out float view) { vec3 d = normalize(vec3(toEye.x, 0., toEye.z) + 1e-5), r = vec3(d.z, 0., -d.x); view = atan(d.x, d.z) / 6.2831853 * 8. + 8.; p = r * position.x * uRow.z + vec3(0., uRow.y + position.y * uRow.z, 0.); }`,f4=`vec2 cell(float v) { vec2 q = clamp(vQ, .006, .994); return vec2((mod(v, 8.) + q.x) / 8., (uRow.x + 1. - q.y) / uRow.w); }`;function p4(e,t){let n=new hn({map:e.far,alphaTest:.5,alphaToCoverage:!0,side:2,roughness:.8,metalness:0});return n.userData.u=t,fl(n,t=>{a4(t,n),t.uniforms.tNrm={value:e.farN},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint, vLo; varying vec2 vF, vQ; flat varying float vView; flat varying mat3 vRot; ${e4}${i4}${d4}`).replace(`#include <begin_vertex>`,`${t4}
vec3 transformed; float view_; farCard(transpose(im_) * (uEye - o_), transformed, view_); vView = view_; vQ = position.xy * .5 + .5; vTint = vary(o_); vLo = Lo_; vRot = mat3(viewMatrix) * im_ / s_; float d_ = distance(uEye, o_); vF = vec2(1. - smoothstep(uFade.z, uFade.w, d_), 1. - smoothstep(uFade.x, uFade.y, d_)); if (d_ < uFade.x) transformed = vec3(0.);`).replace(`#include <shadowmap_vertex>`,`#include <shadowmap_vertex>
      #if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
        vSunShadowWorldPosition.xyz += L_ * uCrown.w * s_ * 1.25;
      #endif`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tNrm; uniform vec4 uRow; varying vec3 vLo; varying vec2 vQ; flat varying float vView; flat varying mat3 vRot; ${n4}${f4} uniform vec3 uLeaf; uniform float uShine;`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
${o4.replace(`varying vec3 vLit;`,`vec3 vLit;`)}`).replace(`#include <map_fragment>`,`${r4}
      float v0_ = floor(vView), k_ = smoothstep(.25, .75, vView - v0_); vec2 c0_ = cell(v0_), c1_ = cell(v0_ + 1.), gx_ = dFdx(vQ) / vec2(8., -uRow.w), gy_ = dFdy(vQ) / vec2(8., -uRow.w); vec4 a0_ = textureGrad(map, c0_, gx_ * .6, gy_ * .6), a1_ = textureGrad(map, c1_, gx_ * .6, gy_ * .6), t_ = mix(a0_, a1_, k_); t_.rgb = mix(a0_.rgb * a0_.a, a1_.rgb * a1_.a, k_) / max(t_.a, .01);
      vec2 ts_ = vec2(textureSize(map, 0)); float lod_ = max(0., .5 * log2(max(dot(gx_ * ts_, gx_ * ts_), dot(gy_ * ts_, gy_ * ts_)))); diffuseColor = vec4(t_.rgb * vTint, t_.a * (1. + lod_ * .2));`).replace(`#include <normal_fragment_begin>`,`vec4 n0_ = textureGrad(tNrm, c0_, gx_ * .6, gy_ * .6), n1_ = textureGrad(tNrm, c1_, gx_ * .6, gy_ * .6); diffuseColor.rgb *= mix(1., .55 + .9 * smoothstep(.0, .6, mix(n0_.z, n1_.z, k_)), .45); /* sharper than the mip level asks for, with deeper gaps between the leaf masses */ vec2 ne_ = mix(n0_.xy, n1_.xy, k_) * 2. - 1.; float va_ = vView / 8. * 6.2831853; vec3 no_ = normalize(vec3(cos(va_), 0., -sin(va_)) * ne_.x + vec3(0., ne_.y, 0.) + vec3(sin(va_), 0., cos(va_)) * sqrt(max(.02, 1. - dot(ne_, ne_)))); vec3 normal = normalize(vRot * no_), nonPerturbedNormal = normal; float faceDirection = 1., open_ = mix(n0_.z, n1_.z, k_), lf_ = mix(n0_.w, n1_.w, k_); diffuseColor.rgb *= .9 * mix(vec3(1.), uLeaf, lf_); vLit = vec3(clamp((open_ + min(open_ * 1.1, .55) * dot(no_, vLo)) * 1.35, .02, 1.), min(open_ * 1.25 + .06, 1.), 0.); gThrough = .7 * lf_; gGloss = uShine; ${c4}`).replace(`#include <normal_fragment_maps>`,``).replace(`#include <aomap_fragment>`,s4)},`rfar`),n}function m4(e,t){let n=new vn({depthPacking:y,side:2});return n.userData.u=t,n.onBeforeCompile=t=>{a4(t,n);let r=e===`far`;t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${e4}${r?`${d4} varying vec2 vQ; flat varying float vView; varying float vCut;`:``}`).replace(`#include <begin_vertex>`,`vec3 transformed = position, o_ = org(); float d_ = distance(uEye, o_), a_ = (uFade.x + uFade.y) * .5, b_ = (uFade.z + uFade.w) * .5; ${r?`float view_; vec3 l_ = normalize(transpose(mat3(instanceMatrix)) * vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])); farCard(l_, transformed, view_); vView = view_; vQ = position.xy * .5 + .5; { float h_ = smoothstep(.45, .8, l_.y); vec3 u_ = normalize(vec3(0., 1., 0.) - l_ * l_.y), a0_ = vec3(0., uCrown.y, 0.); transformed = mix(transformed, vec3(transformed.x, 0., transformed.z) + a0_ + u_ * (transformed.y - uCrown.y), h_); vCut = h_ * clamp((uCrown.y - uCrown.w * .8 - uRow.y) / uRow.z * .5 + .5, 0., 1.); } /* a high sun gets a leaning card without the trunk */ if (d_ < a_) transformed = vec3(0.);`:`transformed += sway(position, o_); if (d_ > b_) transformed = vec3(0.);`}`),e===`leaf`&&(t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,`vec2 ux_ = dFdx(vMapUv), uy_ = dFdy(vMapUv); vec2 sz_ = vec2(textureSize(map, 0)); diffuseColor.a = texture2D(map, vMapUv).a * (1. + max(0., .5 * log2(max(dot(ux_ * sz_, ux_ * sz_), dot(uy_ * sz_, uy_ * sz_)))) * .16);`)),r&&(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uRow; varying vec2 vQ; flat varying float vView; varying float vCut; ${f4}`).replace(`#include <map_fragment>`,`diffuseColor.a = textureLod(map, cell(floor(vView + .5)), 1.).a * step(vCut, vQ.y);`))},n.customProgramCacheKey=()=>`rdepth`+e,n}function h4(e){let t=new hn({map:e.prop,normalMap:e.propN,alphaTest:.5,alphaToCoverage:!0,side:2,roughness:1,metalness:0});return t.normalScale.set(1,1),fl(t,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime; attribute vec4 aV, aT; varying vec4 vX; varying vec3 vTint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vX = aV; vTint = aT.rgb * 2.; 
      #ifdef USE_INSTANCING
      { vec2 o_ = instanceMatrix[3].xz; transformed.xz += vec2(sin(uTime * 1.7 + o_.x + position.y * 5.), cos(uTime * 1.3 + o_.y + position.x * 6.)) * .014 * aV.w; }
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vX; varying vec3 vTint;`).replace(`#include <map_fragment>`,`vec4 t_ = texture2D(map, vMapUv); vec2 gx_ = dFdx(vMapUv), gy_ = dFdy(vMapUv); diffuseColor = vec4(t_.rgb * vTint, t_.a * (1. + vX.y * .2 * max(0., .5 * log2(max(dot(gx_, gx_), dot(gy_, gy_)) * 4194304.))));`).replace(`#include <roughnessmap_fragment>`,`vec3 nr_ = texture2D(normalMap, vNormalMapUv).xyz; float roughnessFactor = clamp(nr_.z, .12, 1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vX.x;`).replace(`#include <normal_fragment_maps>`,`vec3 mapN = vec3(nr_.xy * 2. - 1., 0.); mapN.z = sqrt(max(0., 1. - dot(mapN.xy, mapN.xy))); normal = normalize(tbn * mapN);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
if (vX.y > .01) reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(diffuseColor.rgb * vec3(1.35, 1.35, .6)) * vX.y * clamp(.35 - .65 * dot(normal, directLight.direction), 0., 1.) * .8;`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= vX.z; reflectedLight.indirectSpecular *= vX.z; reflectedLight.directDiffuse *= mix(1., vX.z, .3);`)},`rprop`),t}var g4={jacaranda:[`barkR`,`#d8cdc4`,.8,1.7],plane:[`barkP`,`#ffffff`,.62,.95,[1,1,1],.3,.01],nettle:[`barkR`,`#dcdad6`,.55,1.9],orange:[`barkR`,`#cfc6b6`,1.6,1.7,[1.75,1.5,1],1.1],olive:[`barkR`,`#d2cabb`,.9,1.9],palm:[`barkR`,`#ffffff`,.8,1.9,[.7,.65,.86],.5],pine:[`barkR`,`#dcb898`,.42,2,[.86,.88,.92],.25,.09],cypress:[`barkR`,`#d2c4b2`,.8,1.6,[1.3,1.2,1.15],.2]},_4=null;function v4(e,t=`props/`){return _4??=y4(e,t).catch(e=>{throw _4=null,e})}async function y4(e,t){let r=fetch(t+`props.bin`).then(async e=>{if(!e.ok)throw Error(`props.bin `+e.status);return ld(new Uint8Array(await e.arrayBuffer()))}),i=(n,r)=>T2(t+n,r,e),a={srgb:!0},o=Promise.all([i(`far.webp`,{...a,aniso:2}),i(`farn.webp`,{aniso:2})]).catch(()=>[null,null]),[s,c,l,u,d,f,p,[m,h]]=await Promise.all([r,i(`leaves.webp`,{...a,aniso:4}),i(`leavesn.webp`,{aniso:2}),i(`props.webp`,a),i(`propsn.webp`),i(`bark.webp`,{...a,crop:[0,0,512,512],repeat:!0}),i(`bark.webp`,{...a,crop:[0,512,512,512],repeat:!0}),o]),g={leaf:c,leafN:l,prop:u,propN:d,barkP:f,barkR:p,far:m,farN:h},_={trees:{},tex:g},v=h4(g),y=Object.keys(s.trees),b=new re(2,2);b.boundingSphere=new Sn(new z,1e6);for(let e of y){let t=s.trees[e],[r,i,a,o,c=[1,1,1],l=.3,u=.05]=g4[e],d=_.trees[e]={near:[{},{}],mid:[{},{}],far:[],size:t.size,sizes:[t.size,(t.other??t).size]},f=null;for(let p of[0,1]){if(!p||t.other){let{crown:e,size:s}=p?t.other:t,d={uCrown:{value:new St(...e)},uTall:{value:s[1]},uSlim:{value:t.slim??0},uBark:{value:new n(i).multiplyScalar(o)},uTile:{value:a},uLeaf:{value:new z(...c)},uShine:{value:l},uBump:{value:u}},m=(e,t,n,r)=>({...d,uFade:{value:new St(e,t,n,r)}}),h=m(-2,-1,...C2.near),_=m(...C2.near,...C2.mid);f={uf:m(...C2.mid,w2,0x989681),size:s,mats:{near:{wood:u4(g,h,r),leaf:l4(g,h)},mid:{wood:u4(g,_,r),leaf:l4(g,_)}},dep:{wood:m4(`wood`,_),leaf:m4(`leaf`,_)}}}let{mats:h,dep:_,uf:v,size:x}=f;for(let t of s.list)if(t.name===e&&t.v===p){let e=E2(s,t);t.part===`leaf`&&e.setAttribute(`aN`,e.attributes.normal),e.setAttribute(`normal`,new N(b4(e.attributes.normal),3,!0)),d[t.lod][p][t.part]={geometry:e,material:h[t.lod][t.part],depth:_[t.part]}}if(m){let t=Math.max(x[0]*.53,x[1]*.515),n={...v,uRow:{value:new St(y.indexOf(e)*2+p,x[1]*.5,t,y.length*2)}};d.far.push({geometry:b,material:p4(g,n),depth:m4(`far`,n)})}}}for(let e of s.list)if(e.part===`prop`){let t=_[e.name]??={size:e.size},n=E2(s,e);n.setAttribute(`normal`,new N(b4(n.attributes.normal),3,!0)),t[e.lod]={geometry:n,material:v}}return _.material=v,_}var b4=e=>{let t=e.count,n=new Int8Array(t*3);for(let r=0;r<t;r++)for(let t=0;t<3;t++)n[r*3+t]=e.array[r*4+t];return n},x4=14,S4=255,C4=(e,t,n=0)=>(Math.abs(Math.round(e*10)*7349+Math.round(t*10)*3571+n*9176)|0)+1,w4=e=>e===0||e===11||e===12;function T4(e,t){let n=e.halo;n.onBeforeRender=r=>{n.onBeforeRender=()=>{},v4(r).then(n=>{e.real=new E4(e,n,t),e.ver=-1}).catch(e=>console.warn(`real props:`,e.message))}}var E4=class{constructor(e,t,n){let r=Math.min(1,e.q),i=e.scene,a=e.pools;this.p=e,this.R=t,this.t={},this.o={};for(let r of Object.keys(t.trees)){let a=t.trees[r],o=(e,t,r)=>[0,1].map(o=>{let s=a[e][o],c=new n(i,[[s.wood.geometry,s.wood.material,r],[s.leaf.geometry,s.leaf.material,r]],t);return r&&(c.m[0].customDepthMaterial=s.wood.depth,c.m[1].customDepthMaterial=s.leaf.depth),c});this.t[r]={near:o(`near`,70,!1),mid:o(`mid`,150,!0),far:[0,1].map(e=>{let t=a.far[e],r=new n(i,[[t.geometry,t.material,!0]],1e3);return r.m[0].customDepthMaterial=t.depth,r})};let s=e.trees[r];if(s)for(let e of[...s.near,s.low])e.n=0,e.end()}for(let[e,[r,a]]of Object.entries({cafeSet:[40,110],cafeTable:[40,160],cafeTable2:[40,160],bin:[16,90],windowbox:[90,320],bag:[16,90],crate:[12,60],bottles:[12,0],menu:[14,50],menu2:[14,50],planter:[14,50],plant1:[20,60],plant2:[20,60],plant3:[20,60],plant4:[24,60]})){let o=t[e],s=(e,t,r)=>t&&new n(i,[[o[e].geometry,o[e].material,r]],t);this.o[e]={near:s(`near`,r,!0),far:s(`far`,a,e!==`windowbox`)}}for(let e of[`table`,`set`,`bin`])a[e].n=0,a[e].end();this.q=r}has(e){return e in this.t}begin(...e){for(let t of e)for(let e of Object.values(this.o[t]))e&&(e.n=0)}end(...e){for(let t of e)for(let e of Object.values(this.o[t]))e&&e.end()}put(e,t,n,r,i,a,o=1){let s=this.o[e],c=s.near;t<1024&&c.n<c.cap?c.add(n,r,i,a,o):s.far&&s.far.add(n,r,i,a,o)}trees(e,t){let n=this.t[e],r=this.p,i=(C2.near[1]+x4+1)**2,a=(C2.mid[1]+x4)**2,o=(C2.mid[0]-x4-1)**2,s=[...n.near,...n.mid,...n.far];for(let e of s)e.n=0;t((e,t)=>{let s=r.w.height(e[0],e[1]),c=(e[4]*10|0)%2,l=t=>t.add(e[0],s,e[1],e[4],e[3]);t<i&&l(n.near[c]),t<a&&l(n.mid[c]),t>o&&l(n.far[c])});for(let e of s)e.end()}cafeBegin(){this.begin(`cafeSet`,`cafeTable`,`cafeTable2`,`menu`,`menu2`,`planter`,`plant1`,`plant2`,`plant3`,`plant4`),this.tab=[]}cafe(e,t,n,r){let i=C4(Math.round(e[0]/18),Math.round(e[1]/18),3)%5<2;this.put(n?`cafeSet`:i?`cafeTable2`:`cafeTable`,r,e[0],t,e[1],e[2]),this.tab.push([e[0],e[1],n?2.1:1.8,r,e[2]])}free(e,t,n){let r=this.p.w;if(!w4(r.surface(e,t))||r.tram(e,t)<1.4+n)return!1;for(let i=0;i<6;i++){let a=i*1.0472;if(!w4(r.surface(e+Math.cos(a)*n,t+Math.sin(a)*n)))return!1}return!0}toWall(e,t){let n=this.p.w;for(let r=.8;r<5;r+=.3)for(let i=0;i<16;i++){let a=i*.3927,o=Math.cos(a),s=Math.sin(a);if(n.surface(e+o*r,t+s*r)===S4)return[o,s,r]}return null}wall(e,t,n=.95){let r=this.p.w,i=0,a=0,o=0;for(let s=0;s<8;s++){let c=s*.7854;r.surface(e+Math.cos(c)*n,t+Math.sin(c)*n)===S4&&(i+=Math.cos(c),a+=Math.sin(c),o++)}return o?[i,a]:null}cafeEnd(e){let t=this.tab,n=[];for(let e of t){if(e[3]>7225)continue;let r=dt(C4(e[0],e[1])),i=[];r()<.34&&i.push([r()<.5?`menu`:`menu2`,.42,1]),r()<.5&&i.push([[`plant1`,`plant2`,`plant3`,`plant4`][r()*4|0],.3,.8+r()*.2]),r()<.13&&i.push([`planter`,.72,1]);let a=i.length?this.toWall(e[0],e[1]):null;for(let[o,s,c]of i){let i=null,l=-1;for(let n=0;n<14;n++){let u,d;if(a&&n<10){let t=a[2]-s-.12,n=(r()<.5?-1:1)*(.4+r()*2.6);u=e[0]+a[0]*t-a[1]*n,d=e[1]+a[1]*t+a[0]*n}else{let t=r()*6.2832,n=e[2]+s*.5+r()*.5;u=e[0]+Math.cos(t)*n,d=e[1]+Math.sin(t)*n}if(!this.free(u,d,s)||t.some(e=>Math.hypot(e[0]-u,e[1]-d)<e[2]+s*.3))continue;let f=this.wall(u,d),p=(f?2:0)+r()*.5;p>l&&(l=p,i=[o,u,d,f?Math.atan2(-f[0],-f[1])+(r()-.5)*.3:r()*6.2832,s,C4(u,d,5),c])}i&&n.push(i)}}for(let t of n){if(n.some(e=>e!==t&&Math.hypot(t[1]-e[1],t[2]-e[2])<(/menu/.test(t[0])&&/menu/.test(e[0])?9:(t[4]+e[4])*.95)&&e[5]>t[5]))continue;let r=(t[1]-this.p.at.x)**2+(t[2]-this.p.at.z)**2;this.put(t[0],r,t[1],this.p.gnd(t[1],t[2]),t[2],t[3],t[6]),r<4900&&e?.push([t[1],t[2],t[4]+.15])}this.end(`cafeSet`,`cafeTable`,`cafeTable2`,`menu`,`menu2`,`planter`,`plant1`,`plant2`,`plant3`,`plant4`)}bins(){let e=this.p;this.begin(`bin`,`bag`,`crate`,`bottles`),e.each(e=>e.props.bin,130,(t,n)=>{let r=dt(C4(t[0],t[1],9)),i=r();if(this.put(`bin`,n,t[0],e.gnd(t[0],t[1]),t[1],t[2]),i>.6)return;let a=r()*6.2832;for(let o=i<.2?2:1;o>0;o--)for(let o=0;o<6;o++,a+=1.05){let o=t[0]+Math.cos(a)*.62,s=t[1]+Math.sin(a)*.62;if(!this.free(o,s,.3))continue;let c=e.gnd(o,s),l=r()*6.2832;i<.42?this.put(`bag`,n,o,c,s,l,.85+r()*.3):(this.put(`crate`,n,o,c,s,l),n<1024&&this.p.w.tram(o,s)>2.1&&this.put(`bottles`,n,o+Math.cos(a+1.4)*.38,c,s+Math.sin(a+1.4)*.38,l)),a+=1.05;break}}),this.end(`bin`,`bag`,`crate`,`bottles`)}boxes(){let e=this.p;this.begin(`windowbox`);for(let t of e.t.live.values()){let n=t.data.buf.balc;if(!(!n||Math.abs(t.x-e.at.x)>220||Math.abs(t.z-e.at.z)>220))for(let r=0;r<n.length;r+=4){let i=n[r]/100+t.data.cx,a=n[r+2]/100+t.data.cz,o=(i-e.at.x)**2+(a-e.at.z)**2;if(o>9025)continue;let s=C4(i,a,n[r+1])%100;if(s>21)continue;let c=n[r+3]/1e4,l=-.56,u=(s%3-1)*.22;this.put(`windowbox`,o,i+Math.sin(c)*l+Math.cos(c)*u,n[r+1]/100+.74,a+Math.cos(c)*l-Math.sin(c)*u,c,.92)}}this.end(`windowbox`)}},e3={plain:0,cell:2,fix:3,tint:4,iron:5,cloth:6,lamp:7,net:8},t3=(e,t=.75,n=0)=>[e,[e3.plain,t,n]],n3=(e=.6)=>[`#ffffff`,[e3.tint,e,0]],r3=t3(`#a4a9ab`,.48,.55),i3=t3(`#17181a`,.7);t3(`#6d5a4a`,.85);function a3(e,t,n,r=12,i=[!0,!0]){let a=t.map(([e,t,n,i,a=2.4])=>Array.from({length:r},(o,s)=>{let c=(s+.5)/r*sm,l=Math.cos(c),u=Math.sin(c);return[i*Math.sign(l)*Math.abs(l)**(2/a),t+n*Math.sign(u)*Math.abs(u)**(2/a),e]}));for(let r=0;r<a.length-1;r++){let i=(t[r][1]+t[r+1][1])/2;e.grid([a[r],a[r+1]],typeof n==`function`?(e,t)=>n(r,t):n,(e,t)=>[e,t-i,0],{loop:!0})}let o=e=>typeof n==`function`?n(Math.min(e,t.length-2),0):n;i[0]&&e.cap(a[0],o(0),[0,0,t[0][0]<t.at(-1)[0]?-1:1]),i[1]&&e.cap(a.at(-1),o(t.length-1),[0,0,t[0][0]<t.at(-1)[0]?1:-1])}function Q(e,t,n,r,i=6,a=!0){let o=null,s=t.map((e,r)=>{let a=mm(G(t[Math.min(r+1,t.length-1)],t[Math.max(r-1,0)]));o=mm(o?G(o,a.map(e=>e*(o[0]*a[0]+o[1]*a[1]+o[2]*a[2]))):fm(Math.abs(a[1])>.9?[1,0,0]:[0,1,0],a));let s=fm(a,o),c=Array.isArray(n)?n[r]:n;return Array.from({length:i},(t,n)=>{let r=n/i*sm;return K(K(e,o,c*Math.cos(r)),s,c*Math.sin(r))})});for(let n=0;n<s.length-1;n++){let i=[0,1,2].map(e=>(t[n][e]+t[n+1][e])/2);e.grid([s[n],s[n+1]],r,(e,r,a)=>{let o=G([e,r,a],i),s=mm(G(t[n+1],t[n])),c=o[0]*s[0]+o[1]*s[1]+o[2]*s[2];return G(o,s.map(e=>e*c))},{loop:!0})}a&&(e.cap(s[0],r,G(t[0],t[1])),e.cap(s.at(-1),r,G(t.at(-1),t.at(-2))))}function o3(e,t,n,r,i=null,a=`#ffffff`){let o=mm(fm(n,r)),s=i?e3.fix:e3.cell,[c,l,u,d]=i?i.map(e=>e/8):[0,0,1,1],f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,i])=>K(K(t,n,e),r,i));e.quad(...f,a,[[s,c,l+d],[s,c+u,l+d],[s,c+u,l],[s,c,l]],o,[o,o,o,o])}var s3=(e,t,n,r,i,a,o)=>o3(e,[t,n,r],[-i/2,0,0],[0,a/2,0],o),$={paint:[`#ffffff`,[U.paint,0,0]],black:[`#131416`,[U.plastic,.08,.1]],dull:[`#1c1d1f`,[U.plastic,.3,.3]],tyre:[`#0d0e0f`,[U.rubber,.3,.1]],seat:[`#17181a`,[U.cloth,1,.1]],brown:[`#5a3a26`,[U.cloth,1,.1]],alu:[`#a9adb0`,[U.metal,.12,0]],chrome:[`#cdd1d4`,[U.metal,-.08,0]],engine:[`#6f7376`,[U.metal,.28,.35]],red:[`#8d0f0b`,[U.light,.5,0]],amber:[`#c9720f`,[U.light,0,0]],lamp:[`#e9edf0`,[U.light,.15,0]],glass:[`#0f1416`,[U.glass,.28,0]],white:[`#eceae2`,[U.plastic,0,.1]]};function c3(e,t,n,r,i,a=5){let o=i?10:20;if(J(e,[-r/2,n,t],[1,0,0],i?[[0,n*.74],[r*.2,n],[r*.8,n],[r,n*.74]]:[[0,n*.72],[0,n*.88],[r*.22,n*.98],[r*.5,n],[r*.78,n*.98],[r,n*.88],[r,n*.72]],$.tyre,o,[!1,!1]),i)J(e,[-r*.3,n,t],[1,0,0],[[0,n*.74],[r*.6,n*.74]],$.alu,o,[!0,!0]);else{J(e,[-r*.42,n,t],[1,0,0],[[0,n*.66],[-.004,n*.75],[r*.84+.004,n*.75],[r*.84,n*.66]],$.alu,o,[!1,!1]),J(e,[-r*.5,n,t],[1,0,0],[[0,.03],[r*.2,.05],[r*.8,.05],[r,.03]],$.engine,10,[!0,!0]);for(let i=0;i<a;i++){let o=i/a*sm+.3,s=[0,Math.cos(o),Math.sin(o)];Y(e,[0,n+s[1]*n*.37,t+s[2]*n*.37],[r*.2,n*.33,.016],$.alu,{pitch:o})}J(e,[r*.3,n,t],[1,0,0],[[0,n*.34],[.006,n*.34]],$.chrome,14,[!0,!0])}}function l3(e,t,n,r,i,a=$.black){if(Q(e,i?[[-r,t-.01,n+.07],[r,t-.01,n+.07]]:[[-r,t-.01,n+.09],[-r*.55,t+.01,n+.03],[0,t,n],[r*.55,t+.01,n+.03],[r,t-.01,n+.09]],.013,a,i?4:7),i)for(let i of[-1,1])Y(e,[i*r*.82,t+.2,n-.02],[.06,.04,.008],$.black);else for(let i of[-1,1]){Q(e,[[i*r*.74,t,n+.06],[i*(r+.005),t-.01,n+.09]],.019,$.tyre,8),Q(e,[[i*r*.66,t,n+.02],[i*r*.72,t-.004,n-.02],[i*r*.98,t-.02,n+.03]],.006,$.alu,5),Q(e,[[i*r*.62,t+.01,n+.04],[i*r*.7,t+.12,n+0],[i*r*.8,t+.19,n-.01]],.006,$.black,5);let a=[i*r*.84,t+.215,n-.012];J(e,a,[0,.05,1],[[-.02,.03],[-.012,.056],[.004,.06],[.008,.052]],$.black,12,[!0,!1]),J(e,K(a,[0,0,.0085]),[0,.05,1],[[0,.052],[5e-4,.001]],$.chrome,12,[!1,!1])}}function u3(e=0,t=!1){let n=new q(.75),r=new q(.5),i=new q(1.1),a=t?6:14,o=e===1?.27:e===2?.3:.235,s=e===2?-.66:-.63,c=e===2?.66:.62,l=e===1?1.06:e===2?1:1.03,u=e===2?.37:.33;c3(r,s,o,e===2?.1:.11,t),c3(r,c,o,e===2?.13:.12,t);let d=s+.24;if(e===2){for(let e of[-1,1])Q(r,[[e*.085,o,s],[e*.085,.62,s+.13],[e*.075,.93,d]],t?.022:[.026,.024,.017],$.alu,t?4:8),t||Q(r,[[e*.1,o+.02,c],[e*.11,.66,.34]],.024,$.black,8),Q(r,[[e*.1,o,c],[e*.09,.33,.06]],.02,$.black,t?4:7);if(Q(r,[[0,.88,d+.04],[0,.68,-.1],[0,.72,.3],[0,.78,.72]],.026,$.black,t?4:8),Q(r,[[0,.82,d+.06],[0,.36,-.26],[0,.22,.05],[0,.34,.3],[0,.7,.32]],.022,$.black,t?4:8),a3(n,t?[[-.36,.82,.06,.07],[-.18,.84,.13,.15],[.12,.8,.08,.1]]:[[-.4,.8,.02,.03],[-.36,.82,.075,.085],[-.27,.845,.115,.135],[-.12,.85,.115,.145],[.04,.82,.09,.12],[.14,.79,.05,.08]],$.paint,a),a3(n,t?[[.06,.81,.05,.1],[.72,.84,.05,.1]]:[[.06,.79,.03,.06,3],[.12,.81,.05,.1,3],[.4,.81,.05,.13,3],[.62,.85,.045,.11,3],[.76,.87,.02,.06,3]],$.seat,a),Y(r,[0,.34,.02],[.11,.1,.15],$.engine),!t){for(let e=0;e<6;e++)Y(r,[0,.47+e*.028,-.1+e*.004],[.095,.006,.1],$.engine,{pitch:.25});for(let e of[-1,1])J(r,[e*.11,.33,.06],[e,0,0],[[0,.085],[.02,.08],[.03,.06]],$.alu,14);a3(n,[[.1,.62,.07,.12],[.3,.63,.08,.13],[.42,.66,.05,.1]],$.paint,10)}Q(r,[[.07,.46,-.2],[.09,.3,-.3],[.11,.2,-.1],[.13,.24,.3]],.018,$.chrome,t?4:8),J(r,[.15,.25,.28],[.02,.12,1],[[0,.026],[.06,.045],[.42,.05],[.44,.036]],$.chrome,t?6:12),a3(n,t?[[c-.2,.62,.02,.07],[c+.3,.66,.02,.07]]:[[c-.28,.6,.012,.07,3],[c-.1,.645,.014,.085,3],[c+.1,.65,.014,.085,3],[c+.3,.6,.01,.075,3]],$.black,t?4:8),t||a3(n,[[s-.22,o+.22,.012,.05,3],[s-.1,o*2+.02,.012,.062,3],[s+.08,o*2+.015,.012,.062,3],[s+.2,o+.24,.012,.05,3]],$.paint,8),J(r,[0,.88,d-.04],[0,-.04,-1],[[0,.04],[.03,.082],[.1,.09],[.115,.085]],$.black,a,[!0,!1]),J(r,[0,.876,d-.154],[0,-.04,-1],[[0,.083],[.018,.05],[.022,.001]],$.lamp,a,[!1,!1])}else{let c=e===1,u=c?.8:.78;a3(n,t?[[s-.26,.38,.05,.05],[s,.52,.06,.085],[s+.22,.42,.08,.06]]:[[s-.3,.33,.03,.03],[s-.26,.38,.06,.065],[s-.12,.47,.075,.085],[s+.04,.5,.075,.09],[s+.18,.47,.1,.08],[s+.25,.44,.1,.05]],$.paint,a),Q(r,[[0,.5,s+.06],[0,l-.06,d]],.035,$.black,t?4:8);for(let e of[-1,1])Q(r,[[e*.075,o,s],[e*.06,.5,s+.06]],.02,$.engine,t?4:7);{let e=t?3:7,r=t?3:7,i=t=>Array.from({length:e},(n,i)=>{let a=i/(e-1),o=W(.3,c?.98:.93,a),s=(c?.235:.2)*Math.sin(om*W(.24,.82,a))**.6*(a>.8?1-(a-.8)*1.1:1);return Array.from({length:r},(e,n)=>{let i=n/(r-1)*2-1;return[i*s,o,W(d+.16,d-.055,a)+.12*i*i+t-(c?.05*(1-i*i)*Math.sin(om*a):0)]})});n.grid(i(0),$.paint,[0,.1,-1]),n.grid(i(.022),c?$.dull:$.paint,[0,0,1]);let a=i(0),o=i(.022);for(let e of[0,r-1])n.grid(a.map((t,n)=>[t[e],o[n][e]]),$.black,[e?1:-1,0,0]);n.grid([a[e-1],o[e-1]],$.paint,[0,1,0])}if(Y(r,[0,.29,-.1],[.165,.022,.24],$.dull),!t)for(let e of[-.1,-.05,0,.05,.1])Y(r,[e,.313,-.1],[.008,.003,.21],$.tyre);if(a3(n,t?[[.02,.5,.2,.1],[.4,.55,.2,.2],[.9,.6,.06,.08]]:c?[[-.02,.42,.12,.1],[.05,.52,.21,.13],[.25,.54,.22,.19],[.55,.57,.18,.2],[.8,.64,.12,.16],[.96,.7,.06,.1],[1,.71,.03,.05]]:[[-.02,.44,.14,.1],[.04,.5,.22,.125],[.2,.53,.23,.17],[.42,.52,.23,.215],[.62,.53,.19,.21],[.8,.57,.12,.15],[.92,.61,.05,.08],[.94,.61,.02,.03]],$.paint,a),!t&&!c)for(let e of[-1,1]){J(r,[e*.205,.5,.42],[e,0,0],[[-.02,.13],[.012,.12],[.02,.1]],$.paint,16);for(let t=0;t<4;t++)Y(r,[e*.2,.43+t*.03,.66],[.012,.006,.06],$.dull,{yaw:e*.25})}if(a3(n,t?[[0,u,.05,.1],[.7,u+.03,.05,.11]]:[[-.02,u-.02,.025,.06,3],[.03,u,.05,.115,3],[.22,u-.005,.05,.15,3],[.36,u+.012,.05,.15,3],[.5,u+.035,.05,.14,3],[.68,u+.035,.045,.12,3],[.76,u+.02,.02,.07,3]],e===0?$.brown:$.seat,a),Y(r,[-.03,.27,.5],[.09,.09,.2],$.engine),t||J(r,[-.13,.27,.42],[-1,0,0],[[0,.1],[.02,.1],[.03,.07]],$.dull,14),J(r,[.15,.24,.42],[.03,.1,1],[[0,.03],[.05,.05],[.4,.055],[.42,.03]],c?$.black:$.chrome,t?6:12),c){a3(n,t?[[d-.2,.84,.05,.1],[d,.9,.12,.16]]:[[d-.24,.8,.03,.07],[d-.2,.83,.07,.13],[d-.1,.88,.11,.17],[d+.02,.94,.1,.15],[d+.1,.98,.05,.1]],$.paint,a);for(let e of[-1,1])Y(r,[e*.075,.83,d-.222],[.045,.02,.02],$.lamp,{yaw:-e*.5,roll:e*.3});let e=e=>[0,1,2,3].map(t=>[-1,-.5,0,.5,1].map(n=>{let r=t/3;return[n*W(.15,.17,r)*(r>.9?.8:1),W(.97,1.42,r),d-.12+r*.17+.08*n*n+e]}));i.grid(e(0),$.glass,[0,0,-1]),t||i.grid(e(.004),$.glass,[0,0,1])}else if(a3(n,t?[[d-.1,l,.07,.08],[d+.1,l,.05,.1]]:[[d-.11,l,.07,.075,2],[d-.05,l+.005,.085,.09,2.2],[d+.05,l,.07,.12,2.6],[d+.12,l-.01,.04,.09,2.6]],$.paint,a),J(r,[0,l,d-.108],[0,-.03,-1],[[0,.078],[.012,.08],[.016,.07]],$.chrome,a,[!1,!1]),J(r,[0,l,d-.118],[0,-.03,-1],[[0,.07],[.012,.045],[.015,.001]],$.lamp,a,[!1,!1]),!t)for(let e of[-1,1])J(r,[e*.13,.72,d-.02],[e*.4,0,-1],[[0,.025],[.02,.024],[.026,.001]],$.amber,9,[!1,!1]);if(c||e===3){let i=e===3?.235:.2,a=e===3?.225:.15,o=e===3?1.08:1.02,s=e===3?.7:.84;Y(n,[0,o,s],[i,a,i*.95],e===3?$.white:$.black,{taper:.93}),t||(Y(n,[0,o+a*.38,s],[+i,.012,i*.97],$.dull),Y(r,[0,o-a-.02,s-.02],[.09,.02,.16],$.engine),Y(r,[0,o+a*.3,s+i*.95],[.035,.02,.008],$.alu))}else t||Q(r,[[-.09,.8,.7],[-.09,.87,.98],[.09,.87,.98],[.09,.8,.7]],.009,$.chrome,6)}l3(r,l+.035,d+.02,u,t);let f=e===2?c+.3:e===1?1:.93;Y(r,[0,e===2?.7:e===1?.69:.62,f],[.06,.025,.016],$.red),Y(r,[0,.42,f-.02],[.012,.2,.008],$.dull,{pitch:-.18}),Y(r,[0,.36,f+.012],[.1,.066,.003],$.black,{pitch:-.18}),xm(r,[0,.36,f+.0175],[.095,0,0],[0,.06,.011],Cm.plate,`#ffffff`,256),t||(Q(r,[[-.1,.26,.1],[-.2,.015,.16]],.011,$.engine,6),Y(r,[-.21,.008,.17],[.03,.006,.02],$.engine));let p=Sm([n,r,i]);return p.applyMatrix4(new pn().makeRotationZ(-.14).multiply(new pn().makeTranslation(-0,0,0))),p}function d3(e=!1){let t=new q(.7),n=$.paint,r=.34,i=-.52,a=.52,o=e?4:7,s=[0,.28,.08],c=[0,.84,.24],l=[0,.86,-.34],u=[0,.72,-.38];for(let n of[i,a]){let i=e?12:26;if(J(t,[-.016,r,n],[1,0,0],e?[[0,.31000000000000005],[.016,r],[.032,.31000000000000005]]:[[0,.314],[.004,.332],[.016,r],[.028,.332],[.032,.314]],$.tyre,i,[!1,!1]),e)for(let e=0;e<3;e++){let i=e/3*om;Q(t,[[0,r-Math.cos(i)*r*.9,n-Math.sin(i)*r*.9],[0,r+Math.cos(i)*r*.9,n+Math.sin(i)*r*.9]],.002,$.alu,3,!1)}else{J(t,[-.012,r,n],[1,0,0],[[0,.29500000000000004],[0,.314],[.024,.314],[.024,.29500000000000004]],$.alu,i,[!1,!1]),J(t,[-.04,r,n],[1,0,0],[[0,.016],[.08,.016]],$.engine,8,[!0,!0]);for(let e=0;e<14;e++){let i=e/14*sm;Q(t,[[(e%2?.012:-.012)*2,r,n],[0,r+Math.cos(i)*.30000000000000004,n+Math.sin(i)*.30000000000000004]],.0016,$.alu,3,!1)}}}Q(t,[s,[0,.9,.27]],.016,n,o),Q(t,[c,l],.016,n,o),Q(t,[s,u],.019,n,o),Q(t,[[0,.95,-.32],u,[0,.66,-.4]],.02,n,o);for(let s of[-1,1])Q(t,[[s*.05,r,i],[s*.05,.6,-.43],[0,.67,-.4]],.011,n,o),Q(t,[[s*.055,r,a],[s*.035,.28,.12]],.009,n,e?3:6),Q(t,[[s*.055,r,a],[0,.8,.24]],.008,n,e?3:6);if(Q(t,[[-.29,1,-.2],[-.24,1.03,-.33],[0,1,-.38],[.24,1.03,-.33],[.29,1,-.2]],.011,$.alu,o),Q(t,[[0,.93,-.33],[0,1,-.38]],.013,$.alu,o),a3(t,[[.1,.95,.012,.025],[.22,.95,.025,.05],[.36,.965,.025,.085],[.42,.965,.012,.05]],$.seat,e?6:10),!e){J(t,[.05,.28,.08],[1,0,0],[[0,.09],[.006,.09]],$.engine,18,[!0,!0]),Y(t,[.075,.2,.06],[.01,.085,.012],$.engine,{pitch:.2}),Y(t,[-.075,.36,.1],[.01,.085,.012],$.engine,{pitch:.2}),Y(t,[.12,.115,.04],[.045,.01,.04],$.dull),Y(t,[-.12,.445,.12],[.045,.01,.04],$.dull),Q(t,[[.05,.37,.1],[.052,.37,.5]],.005,$.engine,4),Q(t,[[.05,.2,.1],[.052,.31,.5]],.005,$.engine,4);for(let e of[-1,1])Q(t,[[e*.24,1.025,-.31],[e*.29,1.002,-.19]],.017,$.tyre,7);Q(t,Array.from({length:13},(e,t)=>{let n=t/12*sm;return[Math.sin(n)*.1+.02,.62+Math.cos(n)*.16,.02+Math.sin(n)*.1]}),.012,[`#2a3f8a`,[U.plastic,.1,0]],6,!1);for(let e of[i,a])a3(t,[[e-.22,.64,.004,.022,3],[e-.05,.7150000000000001,.004,.026,3],[e+.12,.6950000000000001,.004,.026,3],[e+.28,.5800000000000001,.004,.022,3]],$.black,6)}let d=Sm([t]);return d.applyMatrix4(new pn().makeRotationZ(-.07)),d}function f3(){let e=y1(4)[0],t=e.index?e.toNonIndexed():e,n=[`position`,`normal`,`color`,`aMat`],r=t.attributes.position.array,i=[],a=0;for(let e=0;e<r.length;e+=9){let t=Math.min(r[e+2],r[e+5],r[e+8]),n=(r[e+1]+r[e+4]+r[e+7])/3,o=Math.max(Math.abs(r[e]),Math.abs(r[e+3]),Math.abs(r[e+6]));a=Math.max(a,r[e+1]),t>1.84&&n>.62&&n<1.66&&o<.84||i.push(e)}let s=new o;for(let e of n){let n=t.attributes[e].array,r=new Float32Array(i.length*9);i.forEach((e,t)=>{for(let i=0;i<9;i++)r[t*9+i]=n[e+i]}),s.setAttribute(e,new N(r,3))}let c=new q(.5),l=(e,t=.5)=>[e,[U.plastic,.2,t]],u=-.1,d=2.02,f=.74,p=.64,m=1.62,h=l(`#54575a`,.62);c.quad([-.74,p,u],[f,p,u],[f,p,d],[-.74,p,d],...l(`#3a3b3c`,.45),[0,1,0]),c.quad([-.74,m,u],[f,m,u],[f,m,d],[-.74,m,d],...l(`#8d8f90`,.75),[0,-1,0]),c.quad([-.74,p,u],[f,p,u],[f,m,u],[-.74,m,u],...l(`#5a5c5e`,.75),[0,0,1]);for(let e of[-1,1])c.quad([e*f,p,u],[e*f,p,d],[e*f,m,d],[e*f,m,u],...h,[-e,0,0]),c.quad([e*f,p,d],[e*.86,.62,2.05],[e*.86,m,1.96],[e*f,m,d],...l(`#2a2b2d`,.2),[0,0,1]);for(let[e,t,n,r,i,a,o]of[[-.42,.17,1.5,.26,.17,.3,.05],[.3,.22,1.42,.3,.22,.34,-.06],[-.4,.5,1.42,.24,.15,.24,-.2],[.32,.58,1.36,.22,.13,.26,.14],[-.1,.2,.8,.34,.2,.28,0],[.1,.62,.82,.3,.2,.26,.1]])Y(c,[e,p+t,n],[r,i,a],l([`#a5835a`,`#b08d63`,`#97754e`][(r*100|0)%3],.3),{yaw:o}),Y(c,[e,p+t+i+.001,n],[.03,.001,a*.99],l(`#c9b48c`,.3),{yaw:o});for(let e of[-1,1]){let t=e*1.95;e*.86+e*Math.sin(1.95-om/2)*0;let n=[Math.cos(t)*-e,0,Math.sin(Math.abs(t))],r=[e*.87-n[0]*-0+n[0]*-.4*-1,1.13,2.04+n[2]*.4];Y(c,r,[.4,.5,.022],$.paint,{yaw:-Math.atan2(n[2],n[0])}),Y(c,K(r,[-e*.026*Math.sin(Math.abs(t)),0,0]),[.34,.42,.012],l(`#6a6d70`,.25),{yaw:-Math.atan2(n[2],n[0])}),Y(c,[r[0]+n[0]*.3,1.05,r[2]+n[2]*.3],[.03,.05,.04],$.black)}return Sm([s,c])}var p3=(e,t,n,r)=>Array.from({length:r},(i,a)=>{let o=(a+.5)/r*sm,s=Math.cos(o),c=Math.sin(o);return[e*Math.sign(s)*Math.abs(s)**(2/n),t*Math.sign(c)*Math.abs(c)**(2/n)]}),m3=(e,t,n,r=20,i=5,a=0)=>{let o=t.map(([e,t,n,o])=>p3(t,n,o??i,r).map(([t,n])=>[t,e,n+a]));for(let r=0;r<o.length-1;r++)e.grid([o[r],o[r+1]],typeof n==`function`?()=>n(r):n,(e,n,i)=>[e,t[r][1]-t[r+1][1],i-a+(t[r][2]-t[r+1][2])*.01],{loop:!0});return o};function h3(e=0,t=!1){let n=new q(.7),r=new q(.4),i=[`#1f6b3f`,`#1f4f96`,`#e0b01c`][e],a=[`#174f30`,`#173a70`,`#b08912`][e],o=t3(i,.52),s=t3(a,.6),c=t?12:28;m3(n,[[.02,.6,.52],[.05,.63,.55]],i3,c);let l=m3(n,e===0?[[.05,.62,.54],[.12,.65,.57],[.5,.672,.592],[.52,.66,.58],[.56,.66,.58],[.58,.674,.594],[1.12,.66,.585],[1.36,.6,.54],[1.55,.47,.44,3.4],[1.68,.3,.29,2.6],[1.74,.12,.12,2]]:[[.05,.62,.54],[.12,.65,.57],[.5,.672,.592],[.52,.66,.58],[.56,.66,.58],[.58,.674,.594],[1.2,.665,.588],[1.22,.69,.61],[1.3,.69,.61],[1.32,.67,.59],[1.5,.6,.54,4],[1.63,.42,.4,3.4],[1.69,.2,.2,2.6]],t=>t===3||e&&t===7?s:o,c);if(n.cap(l.at(-1),o,[0,1,0]),!t)for(let e of[-.5,-.4,.4,.5])for(let t of[-1,1])Y(r,[e,.84,t*.598],[.02,.24,.012],o);for(let n of t?[-1]:[-1,1])if(e===1)Y(r,[0,1.43,n*.565],[.36,.06,.05],i3),Y(r,[0,1.51,n*.6],[.4,.014,.1],o,{pitch:n*.25});else for(let i of e?[0]:[-.26,.26])J(r,[i,1.3,n*.52],[0,.12,n],[[0,.15],[.09,.15],[.1,.125]],s,t?8:18,[!1,!1]),J(r,[i,1.31,n*.6],[0,.12,n],[[0,.125],[.002,.001]],i3,t?8:18,[!1,!1]);return s3(r,0,.86,-.606,.62,.5,[e,4,1,1]),t||(o3(r,[0,.86,.606],[.31,0,0],[0,.25,0],[e,4,1,1]),Q(r,[[-.09,1.7,0],[-.09,1.82,0],[.09,1.82,0],[.09,1.7,0]],.014,r3,6),s3(r,.42,.42,-.592,.26,.26,[e+3,5,1,1])),Sm([n,r])}function g3(e=!1){let t=new q(.6),n=new q(.4),r=t3(`#3f4446`,.62),i=e?12:20;if(m3(t,[[.07,.2,.24],[.1,.225,.265],[.86,.27,.335],[.88,.29,.36],[.93,.29,.36]],r,i,7),!e)for(let e of[-.13,0,.13])Y(n,[e,.45,-.3],[.016,.3,.012],r,{pitch:-.09});let a=m3(t,[[.935,.3,.375],[.965,.3,.375],[1,.26,.33],[1.03,.16,.24,4]],n3(.55),i,7);t.cap(a.at(-1),n3(.55),[0,1,0]),Y(n,[0,.97,.385],[.24,.018,.022],n3(.55));for(let t of[-1,1])J(n,[t*.2,.1,.26],[t,0,0],[[0,.1],[.055,.1],[.06,.06]],i3,e?8:16,[!0,!0]);return e||(Q(n,[[-.22,.9,.37],[-.22,.93,.43],[.22,.93,.43],[.22,.9,.37]],.014,r,6),s3(n,0,.66,-.329,.2,.2,[6,5,1,1])),Sm([t,n])}function _3(e=0,t=0){let n=new q(.5),r=2.62+(t?.22:0),i=r-.34,a=[28,3,3,8,4][e],o=[.3,.42,.42,.315,.39][e],s=[0,-om/2,om/2,om/8,om/4][e],c=[.31,.42,.42,.31,.29][e];Q(n,[[0,-.1,0],[0,r,0]],.03,r3,9),Y(n,[0,.012,0],[.075,.012,.075],r3);let l=e===1||e===2?-.1:0,u=Array.from({length:a},(e,t)=>{let n=s+t/a*sm;return[o*Math.cos(n),o*Math.sin(n)]}),d=([e,t],n)=>[-e,i+t+l,n];d([0,0],-.045);let f=([t,n])=>[e3.cell,cm(.5+t/c*.49,0,1),cm(.5-(n+(e===1?.105:e===2?-.105:0))/c*.49,0,1)],p=[0,0,-1];for(let e=0;e<a;e++){let t=u[e],r=u[(e+1)%a];n.tri(d([0,0],-.045),d(t,-.045),d(r,-.045),`#ffffff`,[f([0,0]),f(t),f(r)],p,[p,p,p]),n.tri(d([0,0],-.041),d(t,-.041),d(r,-.041),...t3(`#8f9496`,.5,.5),[0,0,1]),n.quad(d(t,-.045),d(r,-.045),d(r,-.035),d(t,-.035),...t3(`#b5b9bb`,.45,.5),[-(t[0]+r[0]),t[1]+r[1],0])}for(let e of[.12,-.12])Y(n,[0,i+e+l,-.02],[.045,.014,.024],r3);if(t){let r=i-.3-.17-(e===1?.18:0);Y(n,[0,r,-.038],[.2,.105,.003],r3),s3(n,0,r,-.0425,.4,.21,[t-1,3,1,.5])}return Sm([n])}function v3(){let e=new q(.5),t=t3(`#2b3a4a`,.5);return m3(e,[[0,.13,.11],[.03,.13,.11],[.04,.1,.085],[.9,.1,.085],[.92,.15,.125],[1.5,.15,.125],[1.56,.12,.1]],e=>e<2?t3(`#54585a`,.6):t,14,5),s3(e,0,1.24,-.127,.25,.5,[4,4,.5,1]),o3(e,[0,1.62,-0],[.14,0,0],[0,.06,.1],[7,4,1,1]),Y(e,[0,1.612,-.004],[.15,.006,.125],i3,{pitch:-.54}),Q(e,[[0,1.5,0],[0,1.62,0]],.02,i3,6),s3(e,0,1.92,-.012,.3,.3,[7,0,1,1]),o3(e,[0,1.92,.012],[.15,0,0],[0,.15,0],[7,0,1,1]),Q(e,[[0,1.6,0],[0,2.02,0]],.012,r3,6),Sm([e])}function y3(e=0){let t=new q(.4),n=[.42,.56,.34,.46][e],r=[1.12,1.24,.98,1.36][e],i=t3([`#8f9792`,`#a9a89c`,`#7e8c7c`,`#9aa0a3`][e],.6),a=t3(`#26292a`,.8);Y(t,[0,.05,0],[n-.02,.05,.15500000000000003],t3(`#8b8780`,.9)),Y(t,[0,.1+r/2,0],[n,r/2,.17],i),Y(t,[0,.1+r+.02,-.01],[n+.025,.022,.195],i,{taper:.94});for(let n of e===2?[]:[0])Y(t,[n,.1+r/2,-.171],[.004,r/2-.05,.002],a);for(let e of[.14,.06+r])Y(t,[0,e,-.171],[n-.03,.004,.002],a);for(let e of[-n+.03,n-.03])Y(t,[e,.1+r/2,-.171],[.004,r/2-.05,.002],a);for(let e of[-1,1])for(let i=0;i<5;i++)Y(t,[e*n*.5,.1+r-.1-i*.022,-.17-.003],[n*.32,.005,.005],t3(`#5d6462`,.7),{pitch:.5});return Y(t,[.04,.1+r*.5,-.17-.012],[.012,.05,.012],i3),e!==3&&s3(t,-n*.5,.1+r*.78,-.17-.0045,.13,.13,[7,5,1,1]),s3(t,n*.06,.1+r*.46,-.17-.0052,n*1.7,r*.74,null),Sm([t])}function b3(e=0){let t=new q(.4),n=e=>t3(e,.92),r=n(`#a98658`),i=n(`#b7946a`),a=n(`#6b5236`),o=t3(`#c7b083`,.4),s=(n,r,i,a,s,c,l,u)=>{Y(t,[n,r+s,i],[a,s,c],u,{yaw:l}),Y(t,[n,r+s*2+.001,i],[.026,.001,c*.995],o,{yaw:l});let d=Math.sin(l),f=Math.cos(l);o3(t,[n-d*(c+.002),r+s,i-f*(c+.002)],[-f*a*.96,0,d*a*.96],[0,s*.96,0],[e%2?6:5,4,1,1])};if(e===0)s(0,0,0,.23,.17,.17,0,r);else if(e===1)s(0,0,0,.25,.15,.19,0,i),s(.03,.3,.01,.19,.13,.15,.35,r),Y(t,[.36,.15,.06],[.012,.15,.2],i,{yaw:.2,roll:-.24});else if(e===2)for(let e=0;e<7;e++)Y(t,[Math.sin(e*2.3)*.03,.012+e*.021,Math.cos(e*3.1)*.03],[.34-e%3*.03,.009,.26-e%2*.03],[r,i,a][e%3==2?1:e%2],{yaw:Math.sin(e*1.7)*.14});else if(e===3){let e=.24,n=.3,o=.2;for(let[r,a,s,c]of[[0,-.2,e,.006],[0,o,e,.006],[-.24,0,.006,o],[e,0,.006,o]])Y(t,[r,n/2,a],[s,n/2,c],i);Y(t,[0,.16,0],[.22999999999999998,.01,.19],a);for(let[n,i,a,s,c,l]of[[0,-.27,e,.075,-.5,0],[0,.27,e,.075,.5,0],[-.31,0,.075,o,0,.6],[.3,0,.075,o,0,-.8]])Y(t,[n,.265,i],[a,.004,s],r,{pitch:c,roll:l});a3(t,[[-.14,.2,.05,.1],[0,.24,.07,.15],[.13,.2,.04,.1]],t3(`#d9d6cc`,.5),7),Y(t,[.08,.27,.02],[.03,.1,.03],t3(`#2f6a42`,.25),{roll:.5})}else for(let e=0;e<3;e++){let r=e*.2,i=n([`#b08a56`,`#a37d4c`,`#b99768`][e]),o=.29,s=.19,c=(e-1)*.012;for(let e of[-1,1]){for(let n of[.05,.135])Y(t,[c,r+n,e*s],[o,.032,.005],i),Y(t,[c+e*o,r+n,0],[.005,.032,s],i);for(let n of[-1,1])Y(t,[c+e*.27499999999999997,r+.1,n*.175],[.014,.1,.014],i)}if(Y(t,[c,r+.02,0],[o,.006,s],a),e===2)for(let e=0;e<12;e++)J(t,[c-.22+e%4*.145,r+.08+e%3*.008,-.12+(e/4|0)*.12],[0,1,0],[[-.05,.02],[-.03,.05],[0,.058],[.03,.05],[.05,.02]],t3([`#d9771c`,`#c9681a`,`#e08a28`][e%3],.5),7)}return Sm([t])}function x3(e=0){let t=new q(.7),n=t3(`#a6abad`,.42,.6),r=t3(`#9a7a50`,.85),i=.024,a=-.9,o=-.22;for(let s of[-1.2,1.2])for(let c of[a,o])Q(t,[[s,0,c],[s,2,c]],i,n,6,!1),e||(Y(t,[s,.01,c],[.075,.01,.075],n),Y(t,[s,-.01,c],[.12,.02,.12],r));for(let e of[-1.2,1.2])Q(t,[[e,1.93,a],[e,1.93,o]],i,n,6,!1);for(let e of[a,o])Q(t,[[-1.2,1.93,e],[1.2,1.93,e]],i,n,6,!1);for(let e=0;e<3;e++)Y(t,[0,1.975,-.78+e*.225],[1.19,.02,.105],r);if(Y(t,[0,2.07,-.88],[1.19,.075,.012],r),Q(t,[[-1.2,.25,a],[1.2,1.9,a]],.02,n,5,!1),e){for(let e of[.5,1])Q(t,[[-1.2,e,a],[1.2,e,a]],i,n,6,!1);let e=[0,.5,1,1.5,2].map(e=>Array.from({length:9},(t,n)=>{let r=n/8;return[W(-1.2,1.2,r),e,-.9500000000000001-.035*Math.sin(r*19+e*2)*Math.sin(om*r)-.04*Math.sin(e%1*om)*Math.sin(om*r)]})),r=new q(1.4);for(let t=0;t<4;t++)for(let n=0;n<8;n++){let i=e[t][n],a=e[t][n+1],o=e[t+1][n+1],s=e[t+1][n],c=e=>[e3.net,e[0],e[1]];r.quad(i,a,o,s,`#ffffff`,[c(i),c(a),c(o),c(s)],[0,0,-1]);let l=e=>K(e,[0,0,.004]);r.quad(l(i),l(a),l(o),l(s),`#c8c8c8`,[c(i),c(a),c(o),c(s)],[0,0,1])}return Sm([t,r])}for(let e of[-1.2,1.2])for(let n=0;n<5;n++)Q(t,[[e,.3+n*.16,a],[e,.38+n*.16,a]],.027,t3(n%2?`#e9e7e0`:`#c2281e`,.6),6,!1);Y(t,[0,.95,-.93],[1.2,.06,.004],t3(`#e5e2d8`,.5));for(let e=0;e<6;e++)Y(t,[-1+e*.4,.95,-.935],[.1,.06,.002],t3(`#c2281e`,.5));return Sm([t])}function S3(){let e=new q(.3),t=new q(.35),n=[`#ffffff`,[e3.cloth,0,0]],r=1.32,i=(e,t,n)=>Array.from({length:16},(r,i)=>{let a=i/16*sm,o=i%2,s=o?e*Math.cos(om/8):e;return[Math.cos(a)*s,t-(o?n:0),Math.sin(a)*s]}),a=[i(.02,2.62,0),i(.34,2.545,.008),i(.8,2.4,.022),i(r,2.2,.04),i(1.332,2.04,.03)];t.grid(a,n,(e,t,n)=>[e*.4,1,n*.4],{loop:!0}),t.grid(a.map(e=>e.map(([e,t,n])=>[e*.995,t-.008,n*.995])),n,(e,t,n)=>[-e*.4,-1,-n*.4],{loop:!0});let o=t3(`#8a6a45`,.5);Q(e,[[0,.05,0],[0,2.66,0]],.02,o,8),J(e,[0,2.62,0],[0,1,0],[[0,.03],[.05,.02],[.08,.001]],o,8);for(let t=0;t<8;t++){let n=t/8*sm,i=Math.cos(n),a=Math.sin(n);Q(e,[[0,2.56,0],[i*.8,2.375,a*.8],[i*r,2.175,a*r]],.008,o,4,!1),Q(e,[[0,2.05,0],[i*.62,2.43,a*.62]],.007,o,4,!1)}return J(e,[0,0,0],[0,1,0],[[0,.24],[.05,.24],[.07,.2],[.08,.05],[.3,.03]],t3(`#6f7070`,.8),16,[!1,!1]),Sm([e,t])}function C3(e=0){let t=new q(1.1),n=t3(`#7d8590`,.7),r=t3(`#a3aab2`,.7),i=t3(`#2d3138`,.6),a=t3(`#3e5a56`,.4),o=e>1,s=+(e===1),c=e===1?.55:o?.1:-.28,l=o?0:.125,u=new q(1.1);a3(u,[[-.1,.035,.012,.014,2],[-.085,.03,.032,.034,2],[-.04,.012,.05,.052,2],[.02,0,.05,.055,2],[.075,0,.032,.042,2],[.11,.004,.014,.026,2]],e=>e<2?a:n,9),a3(u,[[.09,.004,.01,.026,3],[.13,.002,.007,.03,3],[.19,-.002,.004,.036,3]],e=>e?i:n,6);let d=s?[0,-.012,-.15]:[0,.1,-.1];if(a3(u,[[d[2]-.026,d[1],.008,.008,2],[d[2]-.012,d[1]+.002,.02,.018,2],[d[2]+.008,d[1]+.002,.022,.02,2],[d[2]+.026,d[1]-.006,.012,.012,2]],n,7),Q(u,[[0,.03,-.075],K(d,[0,-.012,.012])],[.03,.017],a,7,!1),Q(u,[K(d,[0,-.003,-.022]),K(d,[0,-.008,-.042])],[.006,.002],i,4),o){let t=[0,0,.95,.1,-.7][e];for(let e of[-1,1]){let n=[[0,0],[.13,.5*t],[.32,t]].map(([t,n])=>[e*(.03+t*Math.cos(n)),.025+t*Math.sin(n)]),a=[[-.05,.07],[-.075,.06],[-.01,.035]];for(let e=0;e<2;e++){let t=n[e],o=n[e+1],s=[t[0],t[1],a[e][0]],c=[t[0],t[1],a[e][1]],l=[o[0],o[1],a[e+1][0]],d=[o[0],o[1],a[e+1][1]];u.quad(s,l,d,c,...e?i:r,[0,1,0]),u.quad(K(s,[0,-.004,0]),K(l,[0,-.004,0]),K(d,[0,-.004,0]),K(c,[0,-.004,0]),...r,[0,-1,0])}}}else for(let e of[-1,1])u.grid([[-.055,.03,.02],[-.02,.045,.035],[.04,.04,.03],[.12,.018,.012]].map(([t,n,r])=>[[e*(n+.013),.012+r*.8,t],[e*(n+.017),.012,t],[e*(n+.008),.012-r*.8,t]]),e=>e===1?r:e===2?i:n,[e,.2,0]);let f=u.done(),p=f.attributes.position,m=f.attributes.normal,h=new pn().makeTranslation(0,l,0).multiply(new pn().makeRotationX(-c));if(p.applyMatrix4(h),m.applyMatrix4(new pn().makeRotationX(-c)),!o)for(let e of[-1,1])Q(t,[[e*.02,.085,.012],[e*.022,.006,0]],.004,t3(`#b0524a`,.7),4,!1),Y(t,[e*.022,.004,-.012],[.012,.003,.018],t3(`#b0524a`,.7));return Sm([f,t])}var w3=()=>{let e=new q;return s3(e,0,0,-.012,1,1,null),Sm([e])},T3=()=>{let e=new q(.4);return Y(e,[0,0,-.5],[.5,.5,.5],t3(`#c9c8c2`,.4,.4),{skip:`z`}),s3(e,0,0,-1.02,.94,.94,null),Sm([e])},E3=()=>{let e=new q;return o3(e,[0,.012,0],[.5,0,0],[0,0,-.5],null),Sm([e])},e6=e=>[e,[e3.iron,0,0]],t6=`#1f4a37`;function n6(e,t,n,r,i,a,o,s,c=5){let l=a*3,u=Array.from({length:c+1},(e,a)=>{let s=a/c,u=W(t,n,s),d=W(r,i,s),f=o*cm(Math.min(s,1-s)*c*.9,0,1);return Array.from({length:l},(e,t)=>{let n=t/l*sm,r=d*(1-f*[0,1,1][t%3]);return[Math.cos(n)*r,u,Math.sin(n)*r]})});e.grid(u,s,(e,t,n)=>[e,0,n],{loop:!0})}function r6(e=!1){let t=e6(t6),n=new q(.75),r=new q(.45),i=e?7:20,a=(e,r=i)=>J(n,[0,0,0],[0,1,0],e,t,r,[!1,!1]);if(e)a([[0,.2],[.12,.2],[.16,.13],[.62,.12],[.7,.15],[.8,.07],[1,.062],[2.84,.036],[2.92,.06],[3,.036],[3.3,.04]]);else{{let e=Array.from({length:8},(e,t)=>{let n=(t+.5)/8*sm;return[Math.cos(n),Math.sin(n)]}),n=[[0,.225],[.075,.225],[.085,.205],[.12,.2]].map(([t,n])=>e.map(([e,r])=>[e*n,t,r*n]));r.grid(n,t,(e,t,n)=>[e,.2,n],{loop:!0}),r.cap(n.at(-1),t,[0,1,0])}a([[.11,.17],[.125,.178],[.145,.178],[.16,.165],[.175,.14],[.19,.132]]),n6(n,.19,.56,.132,.112,12,.085,t,5),a([[.555,.112],[.57,.128],[.585,.135],[.605,.135],[.62,.125],[.635,.105],[.66,.118],[.69,.124],[.72,.116],[.76,.088],[.8,.07],[.83,.064]]),a([[.83,.064],[.845,.074],[.86,.078],[.88,.078],[.895,.07],[.91,.056]]),n6(n,.91,2.5,.054,.04,10,.11,t,6),a([[2.5,.04],[2.515,.05],[2.535,.053],[2.555,.05],[2.57,.038],[2.6,.036],[2.76,.034],[2.78,.045],[2.8,.05],[2.82,.05],[2.84,.043],[2.88,.034],[2.93,.042],[2.97,.058],[3,.064],[3.03,.058],[3.06,.036],[3.12,.032],[3.2,.036],[3.26,.052],[3.29,.07],[3.31,.074]]),Q(r,[[-.32,2.8,0],[.32,2.8,0]],[.013,.013],t,8);for(let e of[-1,1])J(r,[e*.315,2.8,0],[e,0,0],[[-.02,.012],[-.01,.02],[.01,.026],[.03,.02],[.042,.001]],t,10,[!1,!1]);for(let e=0;e<4;e++){let n=e/4*sm+om/4,i=Math.cos(n),a=Math.sin(n),o=(e,t)=>[i*e,t,a*e];Q(r,[o(.045,3.05),o(.1,3.08),o(.135,3.13),o(.14,3.2),o(.115,3.25),o(.1,3.3),o(.135,3.335)],[.01,.012,.012,.011,.01,.01,.012],t,6),Q(r,[o(.135,3.13),o(.165,3.115),o(.175,3.14),o(.16,3.155)],.008,t,5)}}let o=3.32,s=3.8,c=.115,l=.2,u=[[-1,-1],[1,-1],[1,1],[-1,1]],d=[`#fff0c8`,[e3.lamp,1,0]];Y(r,[0,3.312,0],[.133,.013,.133],t),Y(r,[0,3.8059999999999996,0],[.218,.014,.218],t),u.forEach(([n,i],a)=>{let[f,p]=u[(a+1)%4],m=[n*c,o,i*c],h=[f*c,o,p*c],g=[f*l,s,p*l],_=[n*l,s,i*l],v=[n+f,0,i+p];r.quad(m,h,g,_,...d,v),Q(r,[[n*.11900000000000001,o,i*.11900000000000001],[n*.20400000000000001,s,i*.20400000000000001]],.0125,t,e?3:5,!1),e||((n+f)/2*.315/2*1.01,(i+p)/2*.315/2*1.06,Q(r,[[n*W(c,l,.74)*1.015,W(o,s,.74),i*W(c,l,.74)*1.015],[f*W(c,l,.74)*1.015,W(o,s,.74),p*W(c,l,.74)*1.015]],.006,t,4,!1))});{let i=[[3.82,.22],[3.8499999999999996,.19],[3.9299999999999997,.11],[3.96,.085],[3.9699999999999998,.085]].map(([e,t])=>u.map(([n,r])=>[n*t,e,r*t]));r.grid(i,t,(e,t,n)=>[e,.3,n],{loop:!0}),r.cap(i.at(-1),t,[0,1,0]),J(n,[0,3.96,0],[0,1,0],e?[[0,.07],[.06,.06],[.16,.001]]:[[0,.062],[.045,.062],[.05,.078],[.065,.074],[.085,.05],[.1,.02],[.115,.016],[.125,.026],[.14,.028],[.155,.018],[.165,.008],[.2,.001]],t,e?6:12,[!1,!1])}return Sm([n,r])}function i6(){let e=new q(.6),t=e6(`#a3201a`),n=t3(`#c9c4b4`,.5);J(e,[0,0,0],[0,1,0],[[0,.15],[.03,.15],[.04,.1],[.5,.095],[.52,.125],[.55,.125],[.57,.11],[.68,.1],[.75,.07],[.78,.03],[.82,.03],[.83,.001]],t,14,[!1,!1]);for(let[r,i,a]of[[1,0,.05],[-1,0,.05],[0,-1,.065]])J(e,[r*.08,.46,i*.08],[r,0,i],[[0,a*.8],[.05,a*.8],[.055,a],[.09,a],[.1,a*.5]],r?t:n,9);return Sm([e])}function a6(){let e=new q(.7);return J(e,[0,0,0],[0,1,0],[[0,.15],[.28,.15],[.31,.125],[1.25,.115],[1.28,.128],[1.34,.128],[1.37,.1],[3.9,.085],[3.93,.097],[3.98,.097],[4,.075],[6.8,.06],[6.84,.075],[6.88,.06],[6.96,.001]],e6(`#3f4a48`),12,[!1,!1]),Sm([e])}function o6(e=!1){let t=new q(.7),n=e6(`#2c3331`);return J(t,[0,-.04,0],[0,1,0],e?[[0,.075],[.16,.07],[.8,.05],[.86,.062],[.98,.001]]:[[0,.085],[.1,.085],[.115,.07],[.15,.066],[.165,.075],[.185,.075],[.2,.06],[.66,.05],[.675,.06],[.695,.064],[.715,.06],[.73,.045],[.77,.042],[.79,.055],[.83,.066],[.87,.066],[.91,.052],[.935,.03],[.945,.001]],n,e?7:14,[!1,!1]),Sm([t])}var s6=256,c6=Math.PI*2,l6={sign:e=>[e%8,e>>3],drain:[5,1],letter:[6,1],bell:[[7,1],[4,2],[5,2]],notice:[[6,2],[7,2]],stick:[[0,2],[1,2],[2,2],[3,2]],tag:[[4,3],[5,3],[6,3],[7,3],[5,7],[6,7],[7,7]],poster:[0,1,2,3,4,5,6,7].map(e=>[e,6]),leaf:[[0,7],[1,7],[2,7]],paper:[[3,7],[4,7]]},u6=`"Avenir Next", "Gill Sans", Arial, sans-serif`,d6=`Georgia, "Times New Roman", serif`;function f6(){let e=document.createElement(`canvas`);e.width=e.height=s6*8;let t=e.getContext(`2d`),n=dt(31);t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=t.lineCap=`round`;let r=(e,n,r)=>{t.save(),t.beginPath(),t.rect(e*s6,n*s6,s6,s6),t.clip(),t.translate(e*s6,n*s6),r(),t.restore()},i=(e,n,r=128,i=128)=>{t.fillStyle=n,t.beginPath(),t.arc(r,i,e,0,c6),t.fill()},a=e=>{t.fillStyle=e,t.fillRect(0,0,s6,s6)},o=(e,n,r,i,a,o)=>{t.fillStyle=a,t.font=i,t.fillText(e,n,r,o)},s=(e,n)=>{t.fillStyle=n,t.beginPath(),e.forEach(([e,n])=>t.lineTo(e,n)),t.closePath(),t.fill()},c=(e,n,r)=>{t.strokeStyle=r,t.lineWidth=n,t.beginPath(),e.forEach(([e,n])=>t.lineTo(e,n)),t.stroke()},l=`#b51f24`,u=`#1b4c9c`,f=`#f3f2ee`,p=`#17181a`,m=(e=26,r=.1)=>{for(let i=0;i<e;i++){t.fillStyle=`rgba(${n()<.5?`60,50,38`:`255,255,250`},${r*n()})`;let e=4+n()*50;t.beginPath(),t.ellipse(n()*s6,n()*s6,e,e*(.2+n()*.5),n()*3,0,c6),t.fill()}},h=(e,n,r,a)=>{t.save(),t.translate(e,n),t.scale(r,r),i(9,a,4,-44),c([[2,-30],[0,-4]],15,a),c([[0,-4],[15,18],[18,40]],9,a),c([[0,-4],[-12,18],[-24,38]],9,a),c([[2,-28],[20,-12]],7,a),c([[2,-28],[-16,-8]],7,a),t.restore()};r(0,0,()=>{a(u),i(128,l),i(97,u),c([[56,56],[200,200]],26,l),m()}),r(1,0,()=>{a(u),i(128,l),i(97,u),c([[56,56],[200,200]],26,l),c([[200,56],[56,200]],26,l),m()}),r(2,0,()=>{a(f),i(124,l),t.fillStyle=f,t.fillRect(38,106,180,44),m()}),r(3,0,()=>{a(l),s([[44,34],[212,34],[128,180]],f),m()}),r(4,0,()=>{a(l),t.strokeStyle=f,t.lineWidth=7,t.beginPath();for(let e=0;e<9;e++){let n=Math.PI/8+e/8*c6;t.lineTo(128+Math.cos(n)*118,128+Math.sin(n)*118)}t.stroke(),o(`STOP`,128,134,`700 82px ${u6}`,f,200),m()}),r(5,0,()=>{a(u),t.strokeStyle=f,t.lineWidth=6,t.strokeRect(9,9,238,238),s([[128,34],[186,104],[148,104],[148,222],[108,222],[108,104],[70,104]],f),m()}),r(6,0,()=>{a(u),t.strokeStyle=f,t.lineWidth=6,t.strokeRect(9,9,238,238),s([[128,30],[232,214],[24,214]],f),h(126,150,1.05,p);for(let e=0;e<5;e++)t.fillStyle=p,t.fillRect(58+e*30,197,17,12);m()}),r(7,0,()=>{a(u),t.strokeStyle=f,t.lineWidth=6,t.strokeRect(9,9,238,238),o(`P`,132,138,`700 200px ${u6}`,f),m()}),r(0,1,()=>{a(f),i(126,l),i(94,f),o(`30`,128,137,`700 118px ${u6}`,p),m()}),r(1,1,()=>{a(u),t.strokeStyle=f,t.lineWidth=6,t.beginPath(),t.arc(128,128,119,0,c6),t.stroke(),t.lineWidth=8;for(let e of[80,176])t.beginPath(),t.arc(e,152,35,0,c6),t.stroke();c([[80,152],[108,98],[162,98],[128,152],[80,152]],8,f),c([[176,152],[156,84],[174,80]],8,f),c([[128,152],[102,86],[90,86],[114,86]],8,f),m()}),r(2,1,()=>{a(u),t.strokeStyle=f,t.lineWidth=6,t.strokeRect(9,9,238,238),t.fillStyle=f,t.fillRect(108,92,40,128),t.fillStyle=l,t.fillRect(56,52,144,44),m()}),r(3,1,()=>{a(l),s([[128,54],[218,210],[38,210]],f),c([[122,198],[122,168],[142,146],[120,122],[126,108]],13,p),m()}),r(4,1,()=>{a(f),i(126,l),i(97,f),t.fillStyle=p,t.fillRect(56,98,92,52),t.fillRect(153,114,38,36),i(13,p,82,156),i(13,p,122,156),i(13,p,172,156),m()}),r(5,1,()=>{a(`#4b4a47`),t.fillStyle=`#23211f`,t.fillRect(14,14,228,228),t.fillStyle=`#0a0a0a`,t.fillRect(22,22,212,212);for(let e=0;e<8;e++)t.fillStyle=`#4f4b46`,t.fillRect(24+e*27.4,22,16,212),t.fillStyle=`#6d675f`,t.fillRect(26+e*27.4,22,3,212);t.fillStyle=`#4f4b46`,t.fillRect(22,116,212,22);for(let e=0;e<90;e++)t.fillStyle=`rgba(110,70,35,${n()*.4})`,t.fillRect(n()*s6,n()*s6,3+n()*9,2+n()*5)}),r(6,1,()=>{a(`#7d8a86`),t.strokeStyle=`#4a5451`,t.lineWidth=8,t.strokeRect(8,8,240,240),t.fillStyle=`#22292a`,t.fillRect(36,60,184,26),t.fillStyle=`#a7b2ad`,t.fillRect(36,48,184,12),o(`CORREIO`,128,128,`700 38px ${u6}`,`#1f2a29`,190),i(12,`#c7cbc8`,128,190),t.fillStyle=`#222`,t.fillRect(125,182,6,16),m(18,.2)});let g=(e,r,o,s)=>()=>{a(o),t.strokeStyle=`rgba(0,0,0,.4)`,t.lineWidth=6,t.strokeRect(5,5,246,246),t.fillStyle=`rgba(0,0,0,.55)`;for(let e=0;e<6;e++)t.fillRect(70,26+e*9,116,4);for(let a=0;a<e;a++)for(let o=0;o<r;o++){let c=128+(o-(r-1)/2)*104,l=104+138/e*a;t.fillStyle=`#f0ecdf`,t.fillRect(c-44,l-9,60,20),t.fillStyle=`rgba(30,30,40,.7)`,t.fillRect(c-38,l-1,24+n()*24,4),i(9,s,c+34,l+1)}};r(7,1,g(4,2,`#b9bab6`,`#2a2c2e`)),r(4,2,g(3,1,`#a98a4c`,`#e9e2cf`)),r(5,2,g(5,2,`#d9dad6`,`#3a5a8a`));let _=[`ZUKA`,`maré7`,`NÉVO`,`tripé`,`RIOX`,`luz!`,`OKTO`,`sal`,`BRUMA`,`gaj0`,`NOZ`,`véu`],v=0,y=(e,r,i=0,a=0,o=1)=>{let s=_[v++%_.length];t.save(),t.translate(i+128*o,a+132*o),t.scale(o,o),t.transform(1,-.1+n()*.12,-.18-n()*.15,1,0,0);let c=150;do t.font=`700 ${c-=6}px "Marker Felt", "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive`;while(t.measureText(s).width>205);t.strokeStyle=e,r>9?(t.lineWidth=r*1.5,t.strokeText(s,0,0),t.lineWidth=3,t.fillStyle=e===`#141518`?`#c9ccd0`:`#1b1b1e`,t.fillText(s,0,0)):(t.fillStyle=e,t.fillText(s,0,0),t.lineWidth=r*.5,t.strokeText(s,0,0)),t.lineWidth=r*.8,t.beginPath(),t.moveTo(-104,c*.5+8),t.quadraticCurveTo(0,c*.38+n()*14,108,c*.5-4),t.stroke();for(let e=0;e<4;e++){let e=-80+n()*160;t.lineWidth=2+n()*2.5,t.beginPath(),t.moveTo(e,c*.2),t.lineTo(e,c*.34+n()*50),t.stroke()}t.restore()},b=[[`#d9432f`,`#fff`,`OLÁ`],[`#f2c832`,`#17181a`,`Fado?`],[`#1c1d1f`,`#f2efe6`,`RIO`],[`#f4f1e8`,`#1f4f96`,`colina`],[`#2c7a4e`,`#fff`,`7`],[`#fff`,`#c2281e`,`A LUA`],[`#5a3d8a`,`#f6d8ea`,`zás`],[`#e98aa8`,`#2a1a20`,`maré`],[`#3aa0c4`,`#fff`,`SOL`],[`#e9e4d6`,`#333`,`gato`]],x=(e,r,a,s)=>{let[c,l,u]=b[n()*b.length|0],d=n()<.35,f=a*(.8+n()*.7),p=a*(.6+n()*.35);t.save(),t.translate(e,r),t.rotate(s),t.fillStyle=`rgba(0,0,0,.25)`,d?(i(a*.55+1.5,`#ffffff`,0,0),i(a*.5,c,0,0)):(t.fillStyle=`#fff`,t.fillRect(-f/2-2,-p/2-2,f+4,p+4),t.fillStyle=c,t.fillRect(-f/2,-p/2,f,p)),o(u,0,1,`700 ${a*.42}px ${u6}`,l,f*.9),t.restore()};for(let e=0;e<4;e++)r(e,2,()=>{e!==1&&y([`#1a1a1c`,``,`#f0f0ea`,`#7a2130`][e],7,0,10+n()*20,1),e===2&&y(`#20304f`,5,60,70,.7);for(let t=0;t<[7,12,6,9][e];t++)x(26+n()*204,24+n()*206,24+n()*26,(n()-.5)*.7);if(e===1||e===3){t.save(),t.translate(150,90),t.rotate(-.05),t.fillStyle=`#efece2`,t.fillRect(-36,-50,72,100),o(`ALUGA-SE`,0,-34,`700 13px ${u6}`,p),o(`quarto`,0,-12,`600 15px ${u6}`,p);for(let e=0;e<4;e++)t.fillStyle=`#888`,t.fillRect(-28,4+e*8,40+n()*16,2.5);t.restore()}});let S=(e,r,i)=>()=>{a(`#ece9df`),o(e,128,40,`700 34px ${u6}`,r,220);for(let e=0;e<i;e++)t.fillStyle=`rgba(40,40,46,.75)`,t.fillRect(28,74+e*15,130+n()*70,4);for(let e=0;e<9;e++)t.strokeStyle=`#999`,t.lineWidth=1.5,t.strokeRect(e*28.4,206,28.4,50),n()<.35&&t.clearRect(e*28.4+1,207,27,50)};r(6,2,S(`GATO PERDIDO`,`#a3221c`,3)),r(7,2,S(`Aulas de guitarra`,`#234a7a`,8)),r(6,2,()=>{t.fillStyle=`#6b6258`,t.beginPath(),t.ellipse(128,158,46,30,0,0,c6),t.fill(),i(24,`#6b6258`,128,122),s([[108,112],[106,88],[124,102]],`#6b6258`),s([[148,112],[150,88],[132,102]],`#6b6258`),i(3,`#e8d25a`,119,120),i(3,`#e8d25a`,137,120)});let C=(e,n,i,a=p)=>r(e,3,()=>{t.fillStyle=f,t.fillRect(0,0,s6,128),t.strokeStyle=p,t.lineWidth=4,t.strokeRect(6,6,244,116),o(n,128,44,`700 36px ${u6}`,a,226),o(i,128,88,`600 31px ${u6}`,p,226)});C(0,`Dias úteis`,`8h – 20h`),C(1,`Cargas e`,`descargas`,`#1b4c9c`),C(2,`Excepto`,`moradores`),C(3,`← 30 m →`,`ambos os lados`),[[`#141518`,11],[`#1f3f8a`,9],[`#e9e7df`,12],[`#8a1f2c`,10]].forEach(([e,t],n)=>r(4+n,3,()=>y(e,t))),[[`#17181a`,7],[`#2b6a4a`,12],[`#d8d6cc`,8]].forEach(([e,t],n)=>r(5+n,7,()=>{y(e,t),n===0&&y(`#17181a`,6,90,90,.6)})),[[`VIDRO`,`#1f6b3f`,`garrafas · frascos`],[`PAPEL`,`#1f4f96`,`papel · cartão`],[`PLÁSTICO`,`#e0b01c`,`embalagens · metal`]].forEach(([e,n,i],c)=>r(c,4,()=>{a(`#f1efe8`),t.fillStyle=n,t.fillRect(0,0,s6,92),o(e,128,50,`700 54px ${u6}`,c===2?p:`#fff`,230),o(i,128,122,`600 24px ${u6}`,p,230),t.strokeStyle=n,t.lineWidth=15;for(let e=0;e<3;e++){let r=e/3*c6-1.3;t.beginPath(),t.arc(128,194,32,r,r+1.5),t.stroke();let i=r+1.62;s([[128+Math.cos(i+.3)*32,194+Math.sin(i+.3)*32],[128+Math.cos(i-.12)*52,194+Math.sin(i-.12)*52],[128+Math.cos(i-.12)*13,194+Math.sin(i-.12)*13]],n)}m(20,.22),c!==1&&x(214,214,34,.3)})),r(4,4,()=>{t.fillStyle=`#22303e`,t.fillRect(0,0,128,s6),t.fillStyle=`#93b7a0`,t.fillRect(24,26,80,40),o(`0,80 €`,64,47,`700 22px ${u6}`,`#17302a`);for(let e=0;e<4;e++)i(8,[`#c33`,`#dcdcd4`,`#dcdcd4`,`#3a8a4a`][e],28+e*24,92);t.fillStyle=`#0c0e10`,t.fillRect(36,116,56,7),t.fillRect(36,206,56,26),t.fillStyle=`#e9e7de`,t.fillRect(20,134,88,58);for(let e=0;e<5;e++)t.fillStyle=`#556`,t.fillRect(28,142+e*10,40+n()*30,3);t.strokeStyle=`#8fa0ae`,t.lineWidth=3,t.strokeRect(5,5,118,246)}),[[`Laranjas do Vale`,`#2c5a2c`],[`FRÁGIL`,`#8a2a1c`]].forEach(([e,n],c)=>r(5+c,4,()=>{a(`#a98658`);for(let e=0;e<64;e++)t.fillStyle=`rgba(${e%2?`70,45,20`:`225,195,150`},.07)`,t.fillRect(e*4,0,2,s6);if(o(e,128,104,`700 42px ${c?u6:d6}`,n,200),t.fillStyle=n,c)for(let e of[96,150])s([[e,150],[e+14,170],[e-14,170]],n),t.fillRect(e-4,168,8,32);else i(20,`#c96a1c`,100,168),i(20,`#c96a1c`,146,168),i(20,`#c96a1c`,123,150);t.fillStyle=`rgba(200,180,135,.7)`,t.fillRect(112,0,32,56),m(16,.2)})),r(7,4,()=>{a(`#0c1420`),t.strokeStyle=`#4a5f7c`,t.lineWidth=2;for(let e=1;e<6;e++)c([[e*43,0],[e*43,s6]],2,`#4a5f7c`),c([[0,e*43],[s6,e*43]],2,`#4a5f7c`)});for(let[e,n]of[[3,`V`],[4,`P`],[5,`E`],[6,`0417`]])r(e,5,()=>{i(118,`#e9e7de`),t.strokeStyle=p,t.lineWidth=6,t.beginPath(),t.arc(128,128,108,0,c6),t.stroke(),o(n,128,136,`700 ${n.length>1?74:150}px ${u6}`,p)});r(7,5,()=>{s([[128,16],[246,232],[10,232]],p),s([[128,44],[222,218],[34,218]],`#efc21f`),s([[140,84],[104,152],[130,150],[114,204],[156,134],[130,137]],p)}),[()=>{a(`#1b2348`),i(66,`#f0c64a`,170,88),t.fillStyle=`#e05a3a`,t.fillRect(0,170,s6,86),o(`NOITE DE FADO`,128,200,`700 31px ${d6}`,`#fff3d8`,236),o(`Casa da Colina · 21h30`,128,232,`600 19px ${u6}`,`#fff3d8`,236),t.fillStyle=`#c98a4a`,t.beginPath(),t.ellipse(82,120,34,40,.5,0,c6),t.fill(),c([[100,96],[160,30]],9,`#7a4a22`),i(10,`#1b2348`,84,118)},()=>{a(`#e9dfc4`);for(let e=0;e<9;e++)s([[128,128],[128+Math.cos(e*.7)*260,128+Math.sin(e*.7)*260],[128+Math.cos(e*.7+.35)*260,128+Math.sin(e*.7+.35)*260]],`#d9472b`);i(74,`#e9dfc4`),o(`ARRAIAL`,128,112,`700 34px ${u6}`,`#1f2f6a`),o(`12 JUNHO`,128,146,`700 25px ${u6}`,`#1f2f6a`)},()=>{a(`#0f6a63`),t.fillStyle=`#f2e6c8`;for(let e=0;e<6;e++)t.save(),t.translate(26+e*41,150),t.rotate((e%3-1)*.07),t.fillRect(-15,-92-e*37%30,30,112+e*37%30),t.restore();o(`FEIRA DO LIVRO`,128,200,`700 30px ${d6}`,`#f2e6c8`,230),o(`no jardim, todos os sábados`,128,230,`600 17px ${u6}`,`#f2e6c8`,230)},()=>{a(`#f2efe6`),o(`A BARCA`,128,60,`700 52px ${d6}`,`#1a1a1c`,230),s([[60,140],[200,140],[170,178],[86,178]],`#b8372a`),s([[128,84],[128,134],[180,134]],`#1a1a1c`),o(`teatro da ribeira`,128,210,`600 23px ${u6}`,`#444`),o(`até 30 de Março`,128,236,`600 17px ${u6}`,`#444`)},()=>{a(`#f0b52e`),t.fillStyle=`#1a1a1c`;for(let e=0;e<12;e++){let n=24+e*53%80;t.fillRect(16+e*19,170-n,12,n)}o(`SOM NA RUA`,128,204,`700 35px ${u6}`,`#1a1a1c`,230),o(`entrada livre`,128,234,`600 19px ${u6}`,`#1a1a1c`)},()=>{a(`#c9d9e0`),t.fillStyle=`#23507e`;for(let e=0;e<4;e++)for(let n=0;n<6;n++)t.save(),t.translate(22+n*43,24+e*43),t.rotate((n+e)%4*Math.PI/2),t.beginPath(),t.arc(-20,-20,38,0,Math.PI/2),t.arc(-20,-20,24,Math.PI/2,0,!0),t.fill(),t.restore();t.fillStyle=`#f4f1e8`,t.fillRect(0,184,s6,72),o(`oficina de azulejo`,128,210,`600 27px ${d6}`,`#23507e`,230),o(`inscrições abertas`,128,238,`600 17px ${u6}`,`#333`)},()=>{a(`#d8d2c4`),t.fillStyle=`#c33a4e`,t.fillRect(14,14,228,120),o(`VENDE-SE`,128,76,`700 46px ${u6}`,`#fff`,210),o(`T2 · 3.º andar`,128,170,`600 27px ${u6}`,`#222`),o(`com vista`,128,206,`600 23px ${u6}`,`#222`)},()=>{a(`#23242a`),t.strokeStyle=`#e0457a`,t.lineWidth=9;for(let e=0;e<5;e++)t.beginPath(),t.arc(128,96,16+e*16,.3*e,4.4+.3*e),t.stroke();o(`VINIL & CAFÉ`,128,206,`700 31px ${u6}`,`#f4ead8`,230),o(`5.ª feira`,128,236,`600 19px ${u6}`,`#e0457a`)}].forEach((e,i)=>r(i,6,()=>{e(),t.globalAlpha=.5,t.strokeStyle=`rgba(255,255,255,.35)`,t.lineWidth=2;for(let e=0;e<3;e++)t.beginPath(),t.moveTo(n()*s6,0),t.lineTo(n()*s6,s6),t.stroke();if(t.globalAlpha=1,m(14,.16),i%3==1){t.globalCompositeOperation=`destination-out`,t.beginPath(),t.moveTo(s6,s6),t.lineTo(216-n()*70,s6);for(let e=0;e<6;e++)t.lineTo(196+e*12+n()*12,242-e*16-n()*12);t.lineTo(s6,146),t.fill(),t.globalCompositeOperation=`source-over`}}));let w=[`#7a5a2a`,`#94703a`,`#6a4a26`,`#a88444`,`#5c5a2c`,`#8a4e24`,`#b3954e`];for(let e=0;e<3;e++)r(e,7,()=>{for(let r=0;r<[70,130,38][e];r++){let e=n(),r=12+n()*232,i=238-e*e*200,a=5+n()*6,o=n()*6.28;t.save(),t.translate(r,i),t.rotate(o),t.fillStyle=w[n()*7|0],t.beginPath(),t.moveTo(-a*1.5,0),t.quadraticCurveTo(-a*.2,-a,a*1.4,0),t.quadraticCurveTo(-a*.2,a*.9,-a*1.5,0),t.fill(),t.strokeStyle=`rgba(40,26,10,.55)`,t.lineWidth=1.2,t.beginPath(),t.moveTo(-a*2,0),t.lineTo(a*1.2,0),t.stroke(),t.restore()}});for(let e=0;e<2;e++)r(3+e,7,()=>{let r=e?6:4;for(let e=0;e<r;e++){t.save(),t.translate(30+n()*196,90+n()*140),t.rotate(n()*6.28);let e=n()*4|0;if(e===0){t.fillStyle=`#e8e5da`,t.fillRect(-18,-12,36,24),t.fillStyle=`rgba(60,60,70,.5)`;for(let e=0;e<4;e++)t.fillRect(-14,-8+e*5,26,2)}else e===1?(t.fillStyle=`#d8d4c6`,t.fillRect(-14,-3,28,6),t.fillStyle=`#c06a2a`,t.fillRect(8,-3,7,6)):e===2?(s([[-14,-10],[10,-13],[15,3],[4,13],[-12,9]],`#dedbd0`),s([[-14,-10],[2,-2],[15,3],[4,13]],`#c4c0b4`)):(t.fillStyle=[`#b9352a`,`#2f6a9a`,`#d9b43a`][n()*3|0],t.fillRect(-12,-8,24,15),t.fillStyle=`rgba(255,255,255,.6)`,t.fillRect(-7,-4,13,5));t.restore()}for(let e=0;e<16;e++)t.save(),t.translate(n()*s6,60+n()*190),t.rotate(n()*6),t.fillStyle=w[n()*7|0],t.beginPath(),t.ellipse(0,0,8,3.6,0,0,c6),t.fill(),t.restore()});let T=new d(e);return T.colorSpace=gt,T.flipY=!1,T.anisotropy=8,T}var p6=class{constructor(){let e=this.c=document.createElement(`canvas`);e.width=2048,e.height=1024,this.g=e.getContext(`2d`),this.at=new Map,this.age=0;let t=this.g;t.textAlign=`center`,t.textBaseline=`middle`;for(let e=1;e<=128;e++){let n=1024+(e-1)%8*128,r=(e-1>>3)*64;t.fillStyle=`#eceae0`,t.fillRect(n,r,128,64),t.strokeStyle=`#24508a`,t.lineWidth=3,t.strokeRect(n+6,r+5,116,54),t.fillStyle=`#1c3f74`,t.font=`600 44px ${d6}`,t.fillText(e+(e%11==0?`A`:``),n+64,r+34,104)}let n=this.t=new d(e);n.colorSpace=gt,n.flipY=!1,n.anisotropy=8}number(e){return e=e-1&127,[8+e%8,e>>3]}name(e,t){let n=e+t,r=this.at.get(n);if(!r){let i=this.at.size;if(i>=32){let e=null;for(let[t,n]of this.at)(!e||n.age<e[1].age)&&(e=[t,n]);if(e[1].age===this.age)return null;i=e[1].i,this.at.delete(e[0])}this.at.set(n,r={i,age:0}),this.draw(i,e,t),this.t.needsUpdate=!0}return r.age=this.age,[r.i%4,r.i>>2]}draw(e,t,n){let r=this.g,i=e%4*256,a=(e>>2)*128,o=dt(e*7+t.length);if(r.save(),r.beginPath(),r.rect(i,a,256,128),r.clip(),n){r.fillStyle=`#d9d3c4`,r.fillRect(i,a,256,128);for(let e=0;e<160;e++)r.fillStyle=`rgba(${e%2?`120,108,90`:`255,250,240`},${o()*.16})`,r.fillRect(i+o()*256,a+o()*128,2+o()*14,1+o()*4);r.strokeStyle=`#8f8674`,r.lineWidth=3,r.strokeRect(i+7,a+7,242,114),r.fillStyle=`#26241f`}else{r.fillStyle=`#eef0ee`,r.fillRect(i,a,256,128),r.strokeStyle=`#2458a0`,r.lineWidth=9,r.strokeRect(i+7,a+7,242,114),r.lineWidth=2,r.strokeRect(i+17,a+17,222,94),r.strokeStyle=`rgba(110,120,130,.55)`,r.lineWidth=1.2;for(let e of[64,128,192])r.beginPath(),r.moveTo(i+e,a),r.lineTo(i+e,a+128),r.stroke();r.beginPath(),r.moveTo(i,a+64),r.lineTo(i+256,a+64),r.stroke(),r.fillStyle=`#1b4384`}let s=t.split(` `),c=t.length>13?[0,1,2].map(()=>[]):[s];if(c.length>1){let e=t.length>27?3:2,n=0,r=0;for(let i of s)r+i.length>t.length/e*1.04+1&&n<e-1&&r&&(n++,r=0),c[n].push(i),r+=i.length+1}let l=c.filter(e=>e.length).map(e=>e.join(` `)),u=[44,36,28][l.length-1];l.forEach((e,t)=>{r.font=`600 ${u}px ${n?`"Optima", "Copperplate", `+d6:d6}`,r.fillText(n?e.toUpperCase():e,i+128,a+65+(t-(l.length-1)/2)*u*1.02,206)}),r.restore()}};function m6(e,t=[1/8,1/8],n={}){return fl(new hn({vertexColors:!0,roughness:.7,metalness:0,...n}),n=>{n.uniforms.tPic=e,n.uniforms.uCell={value:new it(...t)},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aMat; attribute vec2 aCell; uniform vec2 uCell; varying vec3 vMt; varying vec3 vOp; varying vec2 vUp;`).replace(`#include <color_vertex>`,``).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vMt = aMat; vOp = position; int k_ = int(aMat.x + .5); if (k_ == 2) vMt.yz = (aCell + clamp(aMat.yz, .004, .996)) * uCell; vColor = vec4(color, 1.); vUp = vec2(0.);
      #ifdef USE_INSTANCING
        vUp = instanceMatrix[3].xz;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if (k_ == 4 || k_ == 6 || k_ == 8) vColor.rgb *= instanceColor.rgb;
      #endif`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vMt; varying vec3 vOp; varying vec2 vUp; uniform sampler2D tPic, tNoise; float vn_(vec2 p) { return texture2D(tNoise, p / 256.).r; }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      int kd = int(vMt.x + .5); vec2 w_ = vec2(vOp.x * 1.3 + vOp.z, vOp.y) + vUp * 3.7; float n1 = vn_(w_ * 5.), n2 = vn_(w_ * vec2(26., 9.)), low_ = (1. - smoothstep(.02, .5, vOp.y));
      if (kd == 2 || kd == 3) { vec4 t_ = texture2D(tPic, vMt.yz); if (t_.a < .5) discard; diffuseColor.rgb *= t_.rgb; }
      else if (kd == 8) { vec2 q_ = vMt.yz * 46.; vec2 g_ = abs(fract(q_) - .5), fw = fwidth(q_); float far_ = smoothstep(.25, .75, max(fw.x, fw.y)), hole = (1. - smoothstep(.22, .30, max(g_.x, g_.y))) * (1. - far_); if (hole > .5) discard; diffuseColor.rgb *= mix(1., .82, far_); diffuseColor.rgb *= .75 + .4 * n1; }
      else if (kd != 7) diffuseColor.rgb = mix(diffuseColor.rgb * (.84 + .2 * n1 + .1 * n2), vec3(.17, .145, .115), low_ * (.12 + .4 * n2) * (kd == 6 ? 0. : 1.));
      float chip_ = 0.; if (kd == 5) { float a_ = atan(vOp.z, vOp.x) * 3.; vec2 c_ = vec2(a_ * 2., vOp.y * 14.) + vUp * 5.; chip_ = smoothstep(.80, .87, .62 * vn_(c_ * 1.6) + .38 * vn_(c_ * 5.3)) * (1. - .55 * smoothstep(1.2, 2.6, vOp.y)); float run_ = smoothstep(.55, .95, vn_(vec2(a_ * 4. + vUp.x, vOp.y * .7 + vUp.y))) * .35; diffuseColor.rgb = mix(diffuseColor.rgb * (.8 + .5 * n1), vec3(.10, .052, .028), max(chip_, run_ * .5)); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
if (kd == 0 || kd == 4) roughnessFactor = clamp(vMt.y + (n1 - .5) * .2 + low_ * .2, .1, 1.); else if (kd == 5) roughnessFactor = mix(.44 + .24 * n2, .95, chip_); else if (kd == 6) roughnessFactor = .95; else if (kd < 4) roughnessFactor = .55;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
if (kd == 0) metalnessFactor = vMt.z;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (kd == 7) totalEmissiveRadiance += vColor.rgb * vMt.y * (uNight * 2.6 + .05); if (kd == 6 && !gl_FrontFacing) totalEmissiveRadiance += vec3(0.);`)},`clutter`)}var h6=[`#b3261e`,`#17181b`,`#e8e6df`,`#24476f`,`#2f5a48`,`#8d9296`,`#c9a23a`,`#17181b`,`#e8e6df`,`#6e2230`,`#4c5358`,`#7fa3a8`],g6=[`#1d1f22`,`#7a1f24`,`#2c4c78`,`#d7d2c4`,`#3c6b52`,`#c98a2a`,`#70777c`,`#8a4a6a`],_6=[`#3f4446`,`#2c6a43`,`#d3a91f`,`#24519a`],v6=[`#eceae4`,`#eceae4`,`#d9d6cc`,`#3d566e`,`#b9342b`],y6=[`#efe6d2`,`#a8322a`,`#2f5a48`,`#efe6d2`,`#27456f`,`#d8a43c`],b6=[`#dfe5e2`,`#3f7f5c`,`#dfe5e2`],x6={0:0,1:0,2:0,3:1,4:3,5:4,6:4,7:4,8:0,9:0,10:4,11:2,12:0},S6=e=>e===0||e===5||e===7||e===11||e===12,C6=e=>e===1||e===2,w6=new pn,T6=new x,E6=new z,eb=new z(1,1,1),tb=new z,nb=new z,rb=new z,ib=new n,ab=new fe,ob=(e,t)=>(Math.abs(Math.round(e*10)*7349+Math.round(t*10)*3571)|0)+1,sb={value:null},cb=null,lb=()=>cb??=(()=>{let e=new ae(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,sb.value=e,m6(sb)})(),ub=class{constructor(e,t){this.p=e,this.w=e.w,this.o={},this.ready=!1;let n=e.scene,r=e.q,i=lb(),a=uy(),s=this.o,c=(e,o,s={},c=i)=>{let l=Math.ceil(o*r),u=new t(n,[[e,c]],l,{color:!0,...s});return c!==a&&u.extra(`aCell`,2),u},l=(e,t)=>()=>{s[e]=t()},u=(e,r,i,o)=>({near:new t(n,[[e,a,!1],[r,fy(),!0]],i,{color:!0}),far:new t(n,[[r.clone(),a,!0]],o,{color:!0})});this.todo=[()=>{let e=sb.value;sb.value=f6(),e.dispose()},()=>{this.plates=new p6;let e=m6({value:this.plates.t},[1/8,1/8]),t=m6({value:this.plates.t},[1/16,1/16]);s.name=c(w3(),32,{shadow:!1},e),s.number=c(w3(),110,{shadow:!1},t)},...[0,1,2,3].map(e=>l(`moto`+e,()=>u(u3(e),u3(e,!0),26,90))),l(`cycle`,()=>u(d3(),d3(!0),24,70)),l(`van`,()=>new t(n,[[f3(),a,!1],[S1()[4],fy(),!0]],5,{color:!0})),...[0,1,2].map(e=>l(`eco`+e,()=>({near:c(h3(e),8),far:c(h3(e,!0),26)}))),l(`wheelie`,()=>({near:c(g3(),40),far:c(g3(!0),150)})),()=>{for(let[e,t]of[[0,0],[0,1],[0,2],[0,3],[1,0],[2,0],[3,0],[4,0],[4,1],[4,2],[4,3]])s[`sign`+e+t]=c(_3(e,t),34)},()=>{s.meter=c(v3(),20),s.hydrant=c(i6(),24);for(let e=0;e<4;e++)s[`cabinet`+e]=c(y3(e),24)},()=>{for(let e=0;e<5;e++)s[`carton`+e]=c(b3(e),24)},()=>{s.scaf0=c(x3(0),40),s.scaf1=c(x3(1),260),s.parasol=c(S3(),50)},()=>{s.pic=c(w3(),260,{shadow:!1}),s.box=c(T3(),90,{shadow:!1}),s.ground=c(E3(),340,{shadow:!1}),s.tpost=c(a6(),60)},()=>{s.bird=[0,1,2,3,4].map(e=>c(C3(e),80))},()=>{let t=this.wg=new o;t.setAttribute(`position`,new N(new Float32Array(6720),3)),t.setDrawRange(0,0),this.wires=new rt(t,new dn({color:`#141518`,transparent:!0,opacity:.7})),this.wires.frustumCulled=!1,n.add(this.wires),this.ready=!0,e.ver=-1}],this.birds=[],this.flocks=new Map,this.time=0}begin(...e){for(let t of e){let e=this.o[t];e.near?e.near.n=e.far.n=0:e.n=0}}end(...e){for(let t of e){let e=this.o[t];e.near?(e.near.end(),e.far.end()):e.end()}}pick(e,t,n){return e.near?t<n*n&&e.near.n<e.near.cap?e.near:e.far:e}add(e,t,n,r,i,a,o,s=1,c=s,l=s){let u=e.add(t,n,r,i,s,c,l,a);return u>=0&&o&&e.x.aCell&&e.x.aCell.setXY(u,o[0],o[1]),u}stand(e,t,n,r,i,a){if(e.n>=e.cap)return;let o=this.w,s=Math.sin(r),c=Math.cos(r),l=o.lift(o.surface(t,n)),u=o.height(t+s*i,n-c*i),d=o.height(t-s*i,n+c*i),f=o.height(t-c*.4,n-s*.4),p=o.height(t+c*.4,n+s*.4);ab.set(Math.atan2(u-d,2*i),-r,Math.atan2(p-f,.8),`YXZ`),w6.compose(E6.set(t,(u+d)/2+l,n),T6.setFromEuler(ab),eb),w6.toArray(e.mx.array,e.n*16),ib.set(a).toArray(e.c.array,e.n*3),e.n++}flat(e,t,n,r,i,a,o,s=1,c=0){let l=this.o.ground;if(l.n>=l.cap)return;let u=this.w,d=(e,t)=>u.height(e,t);tb.set(n,(d(e+n*.6,t+r*.6)-d(e-n*.6,t-r*.6))/1.2,r).normalize(),rb.set(-r*s,(d(e-r*.4*s,t+n*.4*s)-d(e+r*.4*s,t-n*.4*s))/.8,n*s).normalize(),nb.crossVectors(rb,tb).normalize(),nb.y<0&&(tb.negate(),nb.negate()),w6.makeBasis(tb.multiplyScalar(i),nb,rb.multiplyScalar(a)).setPosition(e,d(e,t)+c,t),w6.toArray(l.mx.array,l.n*16),l.x.aCell.setXY(l.n,o[0],o[1]),l.n++}plan(){if(!this.ready)return[];let{p:e,w:t,o:n}=this,r=e.at,i=(t,n,r)=>e.each(e=>e.props[t],n,r),a=(t,n)=>e.gnd(t,n),o=this.block=[];return[()=>{let e=[`moto0`,`moto1`,`moto2`,`moto3`];this.begin(...e),i(`moto`,125,(e,t)=>{let r=e[4]%11==5?3:e[3]===3?0:e[3];this.stand(this.pick(n[`moto`+r],t,36),e[0],e[1],e[2],.6,h6[e[4]]),t<4900&&o.push([e[0],e[1],.8])}),this.end(...e)},()=>{this.begin(`cycle`,`van`),i(`pbike`,100,(e,t)=>{let r=Math.sin(e[2]),i=Math.cos(e[2]),a=e[4]===9?0:e[4]*.62;this.stand(this.pick(n.cycle,t,30),e[0]+i*a,e[1]-r*a,e[4]===9?-e[2]:-e[2]+(e[3]%2?Math.PI:0),.52,g6[e[3]])}),i(`van`,170,e=>{this.stand(n.van,e[0],e[1],e[2],1.3,v6[e[3]])}),this.end(`cycle`,`van`)},()=>{let e=[`eco0`,`eco1`,`eco2`,`wheelie`,`meter`,`hydrant`,`cabinet0`,`cabinet1`,`cabinet2`,`cabinet3`];this.begin(...e),i(`eco`,190,(e,t)=>{this.add(this.pick(n[`eco`+e[3]],t,40),e[0],a(e[0],e[1]),e[1],e[2]),t<4900&&o.push([e[0],e[1],1.05])}),i(`wheelie`,105,(e,t)=>{this.add(this.pick(n.wheelie,t,34),e[0],a(e[0],e[1]),e[1],e[2],_6[e[3]]),t<3600&&o.push([e[0],e[1],.6])});for(let e of[`meter`,`hydrant`])i(e,100,t=>this.add(n[e],t[0],a(t[0],t[1]),t[1],t[2]));i(`cabinet`,95,(e,t)=>{this.add(n[`cabinet`+e[3]],e[0],a(e[0],e[1]),e[1],e[2],null,l6.stick[ob(e[0],e[1])&3]),t<3600&&o.push([e[0],e[1],.7])}),this.end(...e)},()=>{let e=Object.keys(n).filter(e=>e.startsWith(`sign`));this.begin(...e),i(`sign`,125,e=>{let t=x6[e[3]],r=t===0&&e[3]<2||e[3]===7?e[4]:0;this.add(n[`sign`+t+r],e[0],a(e[0],e[1]),e[1],e[2],null,l6.sign(e[3]))}),this.end(...e)},()=>{let t=[0,1,2,3,4].map(e=>`carton`+e);this.begin(...t);let r=e.real,s=(e,t,n)=>{r&&r.put(e,t,n[0],a(n[0],n[1]),n[1],n[2])};i(`carton`,72,(e,t)=>{e[3]<5?this.add(n[`carton`+e[3]],e[0],a(e[0],e[1]),e[1],e[2]):s(`bag`,t,e)}),i(`pot`,80,(e,t)=>{s(e[3]?`plant`+e[3]:`planter`,t,e),t<3600&&o.push([e[0],e[1],.8])}),this.end(...t),r&&r.end(`bag`,`planter`,`plant1`,`plant2`,`plant3`,`plant4`)},()=>{this.begin(`scaf0`,`scaf1`,`parasol`,`tpost`),i(`scaffold`,240,(e,t)=>{let r=Math.sin(e[2]),i=Math.cos(e[2]),s=e[3];for(let c=0;c<s;c++){let l=(c-(s-1)/2)*2.4,u=e[0]+i*l,d=e[1]-r*l,f=a(u-r*.6,d-i*.6);this.add(n.scaf0,u,f,d,e[2]);for(let t=1;t<e[4];t++)this.add(n.scaf1,u,f+t*2,d,e[2],b6[e[5]]);t<4900&&o.push([u-r*.6,d-i*.6,1.3])}}),i(`cafe`,125,e=>{if(e[3]===1)return;let r=ob(Math.round(e[0]/18),Math.round(e[1]/18));if(r%7>4||ob(e[0],e[1])%10>6)return;for(let n=0;n<8;n++)if(!S6(t.surface(e[0]+Math.cos(n*.785)*1.38,e[1]+Math.sin(n*.785)*1.38)))return;let i=Math.sin(e[2]),o=Math.cos(e[2]);this.add(n.parasol,e[0]+i*.52,a(e[0],e[1]),e[1]+o*.52,e[2],y6[r%6])});let e=this.wg.attributes.position,r=e.array,s=0,c=(...e)=>{s+6>r.length||(r.set(e,s),s+=6)};i(`tpole`,250,e=>this.add(n.tpost,e[0],a(e[0],e[1]),e[1],e[2])),i(`span`,260,e=>{let n=t.height(e[0],e[1])+5.95,r=[[e[2],e[3],e[6]],[e[4],e[5],e[7]]].map(([e,r,i])=>[e,Math.max(t.height(e,r)+(i?6.7:7.1),n+.35),r]);for(let[t,i,a]of r){let r=e[0]*.55+t*.45,o=e[1]*.55+a*.45,s=n*.55+i*.45-.12;c(t,i,a,r,s,o),c(r,s,o,e[0],n,e[1])}let i=r[0][0]-r[1][0],a=r[0][2]-r[1][2],o=Math.hypot(i,a)||1;for(let t of[-.3,0,.3])c(e[0]+i/o*t,n+Math.abs(t)*.1,e[1]+a/o*t,e[0],n-.33,e[1])}),e.needsUpdate=!0,this.wg.setDrawRange(0,s/3),this.end(`scaf0`,`scaf1`,`parasol`,`tpost`)},()=>{this.near=[...e.t.live.values()].filter(e=>Math.abs(e.x-r.x)<200&&Math.abs(e.z-r.z)<200&&!e.data.cl)},...[0,1,2,3].map(()=>()=>{let e=this.near?.shift();e&&(e.data.cl=this.walls(e))}),()=>{this.begin(`pic`,`box`,`number`,`name`),this.plates.age++;for(let t of e.t.live.values()){let e=t.data.cl;if(!(!e||Math.abs(t.x-r.x)>200||Math.abs(t.z-r.z)>200))for(let[t,i,a,o,s,c,l,u]of e){let e=(i-r.x)**2+(o-r.z)**2;(t===`number`?e<1600:t===`box`?e<2500:e<6400)&&this.add(n[t],i,a,o,s,null,t===`number`?this.plates.number(c):c,l,u,t===`box`?.04:1)}}let t=[];e.each(e=>e.props.plate,80,(e,n,r)=>t.push([n,e,e.up??=r.signs.reduce((t,n)=>Math.hypot(n[0]-e[0],n[2]-e[1])<3.4?Math.max(t,n[1]+.95):t,0)])),t.sort((e,t)=>e[0]-t[0]);for(let[,e,r]of t.slice(0,30)){let t=this.plates.name(e[3],e[4]);t&&this.add(n.name,e[0]-Math.sin(e[2])*.03,Math.max(r,a(e[0]-Math.sin(e[2])*.6,e[1]-Math.cos(e[2])*.6)+3.28),e[1]-Math.cos(e[2])*.03,e[2],null,t,e[4]?.84:.66,e[4]?.42:.33)}this.end(`pic`,`box`,`number`,`name`)},()=>this.kerbs(),()=>{let t=e.sit?.tables;t&&t.push(...o)}]}walls(e){let t=e.data.buf.wal,n=[];if(!t)return n;let r=new Uint16Array(t.buffer,t.byteOffset,t.length),i=e.data.cx,a=e.data.cz;for(let e=0;e<t.length;e+=10){let o=t[e]/100+i,s=t[e+1]/100+a,c=t[e+2]/100+i,l=t[e+3]/100+a,u=Math.hypot(c-o,l-s),d=r[e+7]>>4&15;if(d!==1||u<2)continue;let f=t[e+4]/100,p=r[e+6]/100,m=r[e+7]&15,h=r[e+7]>>8&15,g=r[e+7]>>12,_=r[e+8]&255,v=r[e+8]>>8,[y,b]=vl(_,77,5),x=h&1,S=(c-o)/u,C=(l-s)/u,w=C,T=-S,E=Math.atan2(-C,S),D=Math.round(u/p),O=e=>this.w.height(o+S*e+w*.3,s+C*e+T*.3)+.14,k=(e,t,r,i,a,c)=>n.push([e,o+S*t,r,s+C*t,E,i,a,c]),A=1+ob(o,s)%60*2;if(m===4||x)continue;let ee=[],j=e=>e>=0&&e<D&&!!(ee[e]??=[0,1,-1,-2].map(t=>eu({T:g,style:m,kind:d,shop:x,stairs:(h&8)>0,bal:h>>1&3,seed:_,rs:y,rs2:b,bay:p,lv:v,q:e,f:t,g:O((e+.5)*p)-.14-f})).find(e=>e?.door||e?.gate)??0);for(let e=0;e<D;e++){if(!j(e))continue;let t=(e+.5)*p+ee[e].ox,n=Math.max(O(t),ee[e].lo===0?f:-99),r=vl(e,91,_);ee[e].gate||(r[0]>.08&&k(`number`,t+.98,n+1.98,A+e*2,.22,.11),r[1]>.32&&k(`box`,t+.97,n+1.42,l6.bell[(r[1]*97|0)%3],.15,.23),r[2]>.55&&k(`box`,t-1,n+1.22,l6.letter,.32,.3))}let te=p-1.36;for(let e=1;e<D;e++){let t=e*p,n=vl(e,57,_+13),r=vl(e,58,_+29),i=j(e)||j(e-1),a=O(t);if(!i&&te>.72&&n[0]<.15){let e=te>1.7?1+(n[1]*2.99|0):1,i=r[0]*7.99|0;for(let n=0;n<e;n++)k(`pic`,t+(n-(e-1)/2)*.56,a+1.62+(r[1]-.5)*.1,l6.poster[r[2]<.5?i:i+n*3&7],.5,.7);if(e===3&&r[1]<.5)for(let e=0;e<3;e++)k(`pic`,t+(e-1)*.56,a+.9+(r[1]-.5)*.1,l6.poster[i+1&7],.5,.7)}else!i&&n[0]<.23?k(`pic`,t+(n[1]-.5)*.3,a+1.5,l6.notice[n[2]<.5?0:1],.21,.3):!i&&n[0]<.52&&te>.5&&k(`pic`,t+(n[1]-.5)*.2,a+1+n[2]*.35,l6.tag[r[0]*6.99|0],Math.min(1.3,te*.9),.6+r[1]*.25)}}return n}kerbs(){let{p:e,w:t}=this,n=t.graph,r=e.at,i=new Set,a=n.cell,o=Math.floor(r.x/a),s=Math.floor(r.z/a),c=[];this.begin(`ground`),e.each(e=>e.trees,62,e=>{e[2]!==`palm`&&e[2]!==`cypress`&&c.push(e)});for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let r of n.grid.get(o+e+`_`+(s+t))??[])i.add(r);for(let e of i){let i=n.edges[e];if(i.k===0)for(let n=1;n<i.p.length;n++){let[a,o]=i.p[n-1],[s,l]=i.p[n],u=Math.hypot(s-a,l-o);if(u<.5)continue;let d=(s-a)/u,f=(l-o)/u;for(let s=1.6;s<u;s+=1.6){let l=a+d*s,u=o+f*s;if(!((l-r.x)**2+(u-r.z)**2>2300))for(let r of[1,-1]){let a=(s/1.6|0)+n*31,o=vl(e,a,r+5),p=l-f*r*(i.w-.24),m=u+d*r*(i.w-.24),h=a%16==9,g=.1;if(!h){for(let e of c)if((e[0]-p)**2+(e[1]-m)**2<42){g=.85;break}if(o[0]>g+.07)continue}C6(t.surface(p,m))&&(S6(t.surface(p-f*r*.75,m+d*r*.75))||t.surface(p-f*r*.5,m+d*r*.5)===13)&&(h?this.flat(p,m,d,f,.62,.36,l6.drain,r):o[0]<g?this.flat(p+f*r*.1,m-d*r*.1,d,f,1.3+o[1]*.9,.62+o[2]*.3,l6.leaf[g>.5?o[1]*2.99|0:2],r,.004):this.flat(p+f*r*.1,m-d*r*.1,d,f,1.25,.7,l6.paper[o[1]<.5?0:1],r,.006))}}}}this.end(`ground`)}open(e,t){let n=this.w;if(!S6(n.surface(e,t))||n.tram(e,t)<1.9)return!1;for(let r=0;r<6;r++)if(!S6(n.surface(e+Math.cos(r*1.047)*1.2,t+Math.sin(r*1.047)*1.2)))return!1;return!0}flock(e,t){for(let[n,r]of this.flocks)Math.hypot(r.x-e,r.z-t)>130&&(this.flocks.delete(n),this.birds=this.birds.filter(e=>e.f!==r));for(let[n,r]of this.w.base.squares.entries()){if(this.flocks.has(n)||Math.hypot(r[1]-e,r[2]-t)>105||this.birds.length>56)continue;let i=dt(900+n);for(let e=0;e<40;e++){let e=i()*6.28,t=i()*26,a=r[1]+Math.cos(e)*t,o=r[2]+Math.sin(e)*t;if(!this.open(a,o)||!this.open(a+2.5,o)||!this.open(a,o+2.5))continue;let s={x:a,z:o};this.flocks.set(n,s);let c=12+(i()*12|0);for(let e=0;e<c;e++){let e=i()*6.28,t=Math.sqrt(i())*3.6,n=a+Math.cos(e)*t,r=o+Math.sin(e)*t;this.open(n,r)&&this.birds.push({f:s,x:n,z:r,y:0,a:i()*6.28,s:0,t:i()*3,r:i,fly:0,vx:0,vz:0,vy:0,ph:i()*9})}break}this.flocks.has(n)||this.flocks.set(n,{x:r[1],z:r[2]})}}fly(e,t,n,r){let i=this.o.bird,a=this.w;for(let e of i)e.n=0;if(ol.uNight.value>.75){for(let e of i)e.end();return}let o=this.time;for(let s of this.birds){let c=s.x-t,l=s.z-n,u=Math.hypot(c,l);s.t-=e;let d=0,f;if(!s.fly&&u<2.6+Math.min(r,9)*.55&&(r>.5||u<1.6)){s.fly=1,s.t=2.4+s.r()*2.2;let e=Math.atan2(l,c)+(s.r()-.5)*1.8,t=4.2+s.r()*2.4;s.vx=Math.cos(e)*t,s.vz=Math.sin(e)*t,s.vy=2.6+s.r()*1.4,s.y=Math.max(s.y,.02);for(let e of this.birds)!e.fly&&e.f===s.f&&(e.x-s.x)**2+(e.z-s.z)**2<5&&e.r()<.5&&(e.t=-1,e.scare=1)}if(s.scare&&!s.fly){s.scare=0,s.fly=1,s.t=2+s.r()*2.4;let e=Math.atan2(l,c)+(s.r()-.5)*2;s.vx=Math.cos(e)*5,s.vz=Math.sin(e)*5,s.vy=2.4+s.r()}if(s.fly){let t=((s.ph*10|0)%2?1:-1)*.75*e,n=Math.cos(t),r=Math.sin(t);if([s.vx,s.vz]=[s.vx*n-s.vz*r,s.vx*r+s.vz*n],s.vy+=((s.t>0?.5:-1.7)-s.vy)*e*1.6,s.x+=s.vx*e,s.z+=s.vz*e,s.y+=s.vy*e,s.a=Math.atan2(s.vx,-s.vz),s.t<0&&!this.open(s.x,s.z)){let t=s.f.x-s.x,n=s.f.z-s.z,r=Math.hypot(t,n)||1;s.vx+=t/r*9*e,s.vz+=n/r*9*e,s.y=Math.max(s.y,1.2)}Math.hypot(s.vx,s.vz)>(s.t<0&&s.y<2?2.4:6)&&(s.vx*=1-e*1.5,s.vz*=1-e*1.5),s.y<=0&&(s.y=0,s.fly=0,s.t=.5+s.r()*2,s.s=0,s.f.x+=(s.x-s.f.x)*.04,s.f.z+=(s.z-s.f.z)*.04);let i=Math.floor((o*(s.t>0?9:6)+s.ph)*4)&3;d=s.t<0&&s.y>2&&(o+s.ph)%1.6<.7?3:[2,3,4,3][i],s.fly||(d=0)}else{if(s.t<0){let e=s.r();s.s=e<.45?1:e<.8?2:0,s.t=s.s===1?.8+s.r()*2:.5+s.r()*1.6,s.s===1&&(s.a+=(s.r()-.5)*2.2,Math.hypot(s.x-s.f.x,s.z-s.f.z)>4&&(s.a=Math.atan2(s.f.x-s.x,-(s.f.z-s.z))+(s.r()-.5)))}if(s.s===1){let t=s.x+Math.sin(s.a)*.34*e,n=s.z-Math.cos(s.a)*.34*e;S6(a.surface(t,n))?(s.x=t,s.z=n):s.a+=2}d=+(s.s===2&&(o*1.7+s.ph)%1<.55)}f=this.p.gnd(s.x,s.z)+s.y+(s.fly?.1:s.s===1?Math.abs(Math.sin(o*9+s.ph))*.006:0),u<90&&i[d].add(s.x,f,s.z,-s.a)}for(let e of i)e.end()}update(e,t){if(this.todo.length){this.go&&this.todo.shift()();return}let n=ol.uTime.value,r=Math.min(.05,Math.max(0,n-this.time));this.time=n;let i=r>0?Math.min(20,Math.hypot(e-(this.lx??e),t-(this.lz??t))/r):0;if(this.lx=e,this.lz=t,this.v=(this.v??0)*.8+i*.2,(this.tick=(this.tick??0)+1)%50==1&&this.flock(e,t),this.birds.length)this.fly(r,e,t,this.v);else if(this.o.bird[0].m[0].visible||this.shown)for(let e of this.o.bird)e.n=0,e.end()}},db=new pn,fb=new x,pb=new z(0,1,0),mb=new z,hb=new z,gb=new n,_b=[`#e9e8e4`,`#dcdcda`,`#9a9da1`,`#5b5f66`,`#33363b`,`#c9c4b8`,`#7d2320`,`#27405f`,`#3f5a4c`,`#a9b7c2`,`#e9e8e4`,`#b9bcc0`],vb=class{constructor(e,t,n,{shadow:r=!0,color:i=!1,receive:a=!0}={}){this.cap=n,this.n=0,this.m=t.map(([t,i,o])=>{let s=new rn(t,i,n);return s.frustumCulled=!1,s.castShadow=o??r,s.receiveShadow=a,s.count=0,s.matrixAutoUpdate=!1,e.add(s),s}),this.mx=this.m[0].instanceMatrix;for(let e of this.m)e.instanceMatrix=this.mx;if(i){this.c=new cn(new Float32Array(n*3),3);for(let e of this.m)e.instanceColor=this.c}this.x={}}extra(e,t){let n=this.x[e]=new cn(new Float32Array(this.cap*t),t);for(let t of this.m)t.geometry.setAttribute(e,n);return this}add(e,t,n,r=0,i=1,a=i,o=i,s){return this.n>=this.cap?-1:(db.compose(mb.set(e,t,n),fb.setFromAxisAngle(pb,r),hb.set(i,a,o)),db.toArray(this.mx.array,this.n*16),s&&this.c&&gb.set(s).toArray(this.c.array,this.n*3),this.n++)}end(){for(let e of this.m)e.count=this.n,e.visible=this.n>0;if(this.n){this.mx.clearUpdateRanges(),this.mx.addUpdateRange(0,this.n*16),this.mx.needsUpdate=!0,this.c&&(this.c.needsUpdate=!0);for(let e of Object.values(this.x))e.needsUpdate=!0}}},yb={rest:[`Tasca do Zé`,`O Cantinho da Avó`,`Marisqueira Azul`,`Adega da Colina`,`Casa Lurdes`,`Churrasqueira Tejo`,`Cervejaria Real`,`Taberna do Carmo`],bar:[`Bar do Miradouro`,`Ginja da Esquina`,`Taberna Velha`,`O Marujo`,`Bar Pavão`,`Copo & Meio`,`Garrafeira Nova`,`A Viela`],cafe:[`Pastelaria Aurora`,`Café Bela Vista`,`Pastéis & Bica`,`Leitaria Nova`,`Confeitaria Lina`,`Café Eléctrico`,`Padaria do Forno`,`A Chávena`],hotel:[`Pensão Tejo`,`Hotel da Sé`,`Casa das Sete`,`Residencial Lua`,`Hotel Colina`,`Pátio das Laranjas`,`Hospedaria Rosa`,`Solar do Rio`],fash:[`Modas Lisete`,`Chapelaria Rosa`,`Sapataria Pombal`,`Linho & Lã`,`Camisaria Prata`,`Casa dos Botões`,`Luvas & Laços`,`Alfaiate Ramos`],hair:[`Barbearia Central`,`Salão Glória`,`Cabeleireiro Íris`,`O Barbeiro`,`Tesoura Fina`,`Salão Lili`,`Barbearia Lopes`,`Corte & Cor`],food:[`Mercearia Alves`,`Frutaria do Bairro`,`Talho Primavera`,`Conservas do Mar`,`Queijaria Serra`,`Peixaria Maré`,`Minimercado Sol`,`Garrafeira Dão`],home:[`Retrosaria`,`Loja das Loiças`,`Ferragens Lopes`,`Azulejos & Barro`,`Casa das Velas`,`Tapetes & Mantas`,`Drogaria Moderna`,`Florista Dália`],book:[`Livraria do Largo`,`Papelaria Minerva`,`Alfarrabista`,`Tabacaria Mundo`,`Livros & Mapas`,`Papelaria Lua`,`A Página`,`Quiosque Letras`],art:[`Galeria Cais`,`Atelier Azul`,`Antiguidades`,`Molduras & Arte`,`Cerâmica Viva`,`Galeria Torre`,`Discos Vinil`,`Oficina do Vidro`],bank:[`Banco do Rossio`,`Câmbios`,`Caixa do Povo`,`Seguros Tejo`,`Banco Colina`,`Notário`,`Contas & Cia`,`Imobiliária Sol`],pharm:[`Farmácia Lua Nova`,`Ervanária`,`Óptica Clara`,`Farmácia da Sé`,`Farmácia Central`,`Clínica Dentária`,`Farmácia Alecrim`,`Óptica Mira`],gift:[`Sardinhas & Galos`,`Recordações`,`Cortiça Fina`,`Loja do Fado`,`Galo & Coração`,`Postais Lisboa`,`Sabonetes Rosa`,`Filigrana`],tech:[`Telemóveis Já`,`Electro Baixa`,`Fotocópias`,`Relojoaria`,`Fotografia Íris`,`Som & Luz`,`Reparações`,`Computadores`],tour:[`Tuk Tours`,`Passeios do Tejo`,`Bicicletas Baixa`,`Lisboa a Pé`,`Viagens Atlas`,`Rota dos Miradouros`,`Barcos & Velas`,`Turismo Sete`],wash:[`Lavandaria`,`Lavandaria Sol`,`Costureira`,`Engomadoria`,`Lava & Seca`,`Sapateiro`,`Arranjos Rápidos`,`Chaves & Solas`]},bb=Object.keys(yb),xb=[[`#12352b`,`#f0dfb4`],[`#6d1f1c`,`#f6ead0`],[`#14284a`,`#f1e6c8`],[`#f1ead9`,`#7b2a22`],[`#2a2320`,`#e8c987`],[`#f5efe0`,`#1d4468`],[`#2f4f7a`,`#ffffff`],[`#d9a63a`,`#2a1c10`]],Sb=[`600 {}px Georgia, serif`,`italic 600 {}px Georgia, serif`,`700 {}px "Avenir Next", "Gill Sans", sans-serif`,`600 {}px "Copperplate", "Optima", serif`];function Cb(){let e=document.createElement(`canvas`);e.width=2048,e.height=4096;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`;let n=dt(5);bb.forEach((e,r)=>yb[e].forEach((i,a)=>{let o=a%4*512,s=(r*2+(a>>2))*128,[c,l]=e===`pharm`?[`#f4f6f2`,`#15803c`]:xb[(r*3+a*5)%xb.length];t.fillStyle=c,t.fillRect(o,s,512,128),t.strokeStyle=l,t.globalAlpha=.75,t.lineWidth=3,t.strokeRect(o+9,s+9,494,110),t.globalAlpha=1,t.fillStyle=l;let u=Sb[n()*4|0],d=66;do t.font=u.replace(`{}`,d-=2);while(t.measureText(i).width>452);t.fillText(i,o+256,s+64+3)}));let r=new d(e);return r.colorSpace=gt,r.anisotropy=8,r.flipY=!1,r}var wb=()=>Ct(R(1.5,.1,.45,`#cfc7b4`,0,-.1,-.22),R(1.5,.05,.04,`#1d1f22`,0,.95,-.43),R(1.5,.04,.03,`#1d1f22`,0,.5,-.43),R(1.5,.04,.03,`#1d1f22`,0,.08,-.43)),Tb=class{constructor(e,t,n,{quality:r=1}={}){this.w=e,this.t=t,this.scene=n,this.q=r,this.jobs=[],this.at={x:1e9,z:1e9},this.ver=-1,this.glows=[];let i=r,a=this.mat=pl({},null,`prop`),s=pl({side:2,roughness:.95},e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec2 o_ = vec2(instanceMatrix[3][0], instanceMatrix[3][2]); float k_ = clamp(-position.y * 1.3, 0., 1.); transformed.z += sin(uTime * 2.1 + o_.x * 1.7 + o_.y + position.x * 2.2) * .075 * k_; transformed.x += sin(uTime * 1.6 + o_.y * 2.) * .03 * k_; }`)},`cloth`);this.cloth=s;let c=(e,t,r,i=a)=>new vb(n,[[e,i]],t,r),l=this.pools={},u=lb(),d=(e,t)=>new vb(n,[[e,u]],t,{color:!0}).extra(`aCell`,2);l.lampNear=d(r6(),26),l.lamp=d(r6(!0),260*i),l.lampwall=c(nf(),260*i,{shadow:!1}),l.bench=c(rf(),90),l.bin=c(af(),60),l.postbox=c(of(),12),l.bollardNear=d(o6(),90),l.bollard=d(o6(!0),620*i),l.busstop=c(lf(),16),l.bikestand=c(sf(),60),l.fountain=c(_f(),8),l.kiosk=c(gf(`green`),8),l.kiosk2=c(gf(`pink`),8),l.table=c(mf(),160,{shadow:!0}),l.set=c(hf(),110),l.garland=c(Sf(8),90,{shadow:!1},s),this.laundry=Array.from({length:6},(e,t)=>c(yf(t+1),40,{},s)),l.awning=c(vf(2.4),110,{color:!0},s),l.balc=c(bf(1.5),520*i),l.balcFar=c(wb(),3200*i,{shadow:!1});{let e=uy(),t=S1();this.cars=y1().map((r,i)=>new vb(n,[[r,e,!1],[t[i],fy(),!0]],26,{color:!0})),this.carsFar=b1().map(t=>c(t,60,{color:!0},e))}let f=fl(hp({roughness:.8}),e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec2 o_ = vec2(instanceMatrix[3][0], instanceMatrix[3][2]); float k_ = smoothstep(2., 7., position.y); transformed.x += (sin(uTime * 1.3 + o_.x) + .5 * sin(uTime * 3.7 + position.z * 2. + o_.y)) * .045 * k_; transformed.z += cos(uTime * 1.1 + o_.y + position.x) * .04 * k_; }`)},`leaf`);this.leaf=f,this.trees={};for(let e of Cf)this.trees[e]={near:[0,1].map(t=>{let r=im(e,t);return new vb(n,[[r.trunk,a,!0],[r.leaves,f,!0]],110)}),low:new vb(n,[[am(e),f,!0]],1100)};this.sit=S2(n,{quality:i});let p=new re(1,1).rotateY(Math.PI);this.signs=new vb(n,[[p,fl(new hn({map:Cb(),roughness:.6}),e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aCell; varying vec2 vCell; varying vec2 vQ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCell = aCell; vQ = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vCell; varying vec2 vQ;`).replace(`#include <map_fragment>`,`vec4 sg_ = texture2D(map, (vCell + vec2(vQ.x, 1. - vQ.y)) / vec2(4., 32.)); diffuseColor *= sg_;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * uNight * .55;`)},`sign`),!1]],420).extra(`aCell`,2),l.dock=c(f_(),120),l.totem=c(p_(),6),l.bike=c(s_(),120);let m=this.gg=new o;m.setAttribute(`position`,new N(new Float32Array(2100),3)),m.setDrawRange(0,0),this.halo=new h(m,new ne({transparent:!0,depthWrite:!1,blending:2,uniforms:{uNight:ol.uNight,uCol:ol.uLampCol,uH:{value:900}},vertexShader:`uniform float uH; varying float f; void main() { vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = clamp(uH * 1.5 / -p.z, 2., 260.); f = (1. - smoothstep(120., 420., -p.z)); }`,fragmentShader:`uniform float uNight; uniform vec3 uCol; varying float f; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(1. - d, 0.), 3.) * .55 + (1. - smoothstep(.06, .16, d)) * 2.2; gl_FragColor = vec4(uCol * a * uNight * f, 1.); }`})),this.halo.frustumCulled=!1,this.halo.renderOrder=6,n.add(this.halo),this.real=null,this.clutter=new ub(this,vb),T4(this,vb)}each(e,t,n){let{x:r,z:i}=this.at;for(let a of this.t.live.values()){if(Math.abs(a.x-r)>t+125||Math.abs(a.z-i)>t+125)continue;let o=e(a.data);if(o)for(let e=0;e<o.length;e++){let s=o[e],c=s[0]-r,l=s[1]-i,u=c*c+l*l;u<t*t&&n(s,u,a.data,e)}}}gnd(e,t){return this.w.height(e,t)+this.w.lift(this.w.surface(e,t))}update(e,t,n=!1){(Math.hypot(e-this.at.x,t-this.at.z)>14||this.ver!==this.t.version)&&(!this.jobs.length||n)&&(this.at={x:e,z:t},this.ver=this.t.version,this.jobs=this.plan());for(let e=n?99:2;e>0&&this.jobs.length;e--)this.jobs.shift()();this.light(e,t),this.clutter.go=(this.runs=(this.runs??0)+1)>2,this.clutter.update(e,t)}plan(){let e=this.pools,t=this.q,n=(t,n,r=e[t])=>()=>{r.n=0,this.each(e=>e.props[t],n,e=>r.add(e[0],this.gnd(e[0],e[1]),e[1],e[2])),r.end()};return[()=>{this.glow=[];let t=e.lampNear;t.n=e.lamp.n=0,this.each(e=>e.props.lamp,230,(n,r)=>{let i=this.gnd(n[0],n[1]);r<28900&&(r<1296&&t.n<t.cap?t:e.lamp).add(n[0],i,n[1],n[2]),this.glow.push([n[0],i+ud[1],n[1],r])}),t.end(),e.lamp.end()},()=>{e.lampwall.n=0;let t=dd;this.each(e=>e.props.lampwall,230,(n,r)=>{let i=Math.sin(n[2]),a=Math.cos(n[2]),o=this.gnd(n[0],n[1])+((n.up??=this.w.tram(n[0]-i*.7,n[1]-a*.7)<1.65)?5:3.7);r<28900&&e.lampwall.add(n[0],o,n[1],n[2]),this.glow.push([n[0]+i*t[2],o+t[1],n[1]+a*t[2],r])}),e.lampwall.end();let n=this.gg.attributes.position,r=Math.min(700,this.glow.length);this.glow.sort((e,t)=>e[3]-t[3]);for(let e=0;e<r;e++)n.setXYZ(e,this.glow[e][0],this.glow[e][1],this.glow[e][2]);n.needsUpdate=!0,this.gg.setDrawRange(0,r)},()=>{for(let e of[`bench`,`bin`,`postbox`,`bikestand`])e===`bin`&&this.real||n(e,130)();this.real?.bins()},()=>this.real?.boxes(),()=>{for(let e of[`busstop`,`fountain`])n(e,170)();let t=e.bollardNear,r=e.bollard;t.n=r.n=0,this.each(e=>e.props.bollard,115,(e,n)=>(n<576&&t.n<t.cap?t:r).add(e[0],this.gnd(e[0],e[1]),e[1],e[2])),t.end(),r.end()},()=>{e.kiosk.n=e.kiosk2.n=0,this.each(e=>e.props.kiosk,260,t=>(Math.abs(t[0]*7|0)%2?e.kiosk:e.kiosk2).add(t[0],this.gnd(t[0],t[1]),t[1],t[2])),e.kiosk.end(),e.kiosk2.end()},()=>{e.table.n=e.set.n=0;let t=[],n=this.sit.tables=[],r=this.real;r?.cafeBegin(),this.each(e=>e.props.cafe,95,(i,a,o,s)=>{let c=i[3]===1,l=this.gnd(i[0],i[1]);if(r?r.cafe(i,l,c,a):(c?e.set:e.table).add(i[0],l,i[1],i[2]),a>4900)return;n.push([i[0],i[1],c?1.45:1.25]);let u=dt(Math.abs(i[0]*31+i[1]*17)|0),d=Math.sin(i[2]),f=Math.cos(i[2]),p=0;for(let[e,n,r]of c?pd:fd)u()>.52||t.push([i[0]+e*f+n*d,l,i[1]-e*d+n*f,-i[2]-r,{key:`g${i[0].toFixed(1)}_${i[1].toFixed(1)}_${p++}`,bare:!0,move:u()<.6?`sit`:`sit2`,seed:u()*1e6|0,phase:u()}])}),e.table.end(),e.set.end(),r?.cafeEnd(n),this.sit.keep(`guests`,t)},()=>{let e=this.cars,t=this.carsFar,n=[];for(let n of[...e,...t])n.n=0;this.each(e=>e.props.car,210,(e,t)=>n.push([t,e])),this.sit.cars=n.filter(e=>e[0]<4900).map(e=>e[1]),n.sort((e,t)=>t[0]-e[0]);for(let[r,i]of n){let n=Math.abs(Math.round(i[0]*10)*7+Math.round(i[1]*10)*3),a=n%6,o=this.w.height(i[0],i[1]);this.tilt((r<e8**2&&e[a].n<e[a].cap?e:t)[a],i[0],o,i[1],i[2],a===3&&(n>>4)%3==0?x1:_b[(n>>3)%_b.length])}for(let n of[...e,...t])n.end()},()=>{e.garland.n=0,this.each(e=>e.props.garland,120,t=>e.garland.add(t[0],this.w.height(t[0],t[1])+5.1,t[1],-t[2],t[3]/8,1,1)),e.garland.end()},()=>{for(let e of this.laundry)e.n=0;this.each(e=>e.laundry.map(e=>[e[0],e[2],e]),110,e=>{let t=e[2];this.laundry[t[4]].add(t[0],t[1],t[2],t[3])});for(let e of this.laundry)e.end()},()=>{let t=this.signs,n=e.awning,r=.09;t.n=n.n=0,this.each(e=>e.sg??=e.signs.map(e=>[e[0],e[2],e]),125,(e,i)=>{let a=e[2],o=Math.min(Math.max(a[6]*.72,1.6),3),s=Math.sin(a[3]),c=Math.cos(a[3]),l=t.add(a[0]-s*r,a[1],a[2]-c*r,a[3],o,o/4,1);if(l<0)return;let u=Math.max(0,typeof a[4]==`number`?a[4]:bb.indexOf(a[4])),d=a[7]??a[5]*7+Math.round(a[0]/5)&7;t.x.aCell.setXY(l,d%4,u%16*2+(d>>2));let f=bb[u];i<8100&&(e[3]??=[-1.4,0,1.4].every(e=>this.w.tram(a[0]-s*1.2+c*e,a[2]-c*1.2-s*e)>1.65))&&(a[7]!==void 0||(f===`rest`||f===`bar`||f===`cafe`?a[5]%5<3:a[5]%9==0))&&n.add(a[0]-s*.03,a[1]-o/8-.06,a[2]-c*.03,a[3],Math.min(a[6]*.95,3.6)/2.4,1,1,[`#8f2f28`,`#f1ead8`,`#2f5a48`,`#d8a23c`,`#28466e`,`#efe4cc`][a[5]%6])}),t.end(),n.end()},()=>{let t=e.balc,n=e.balcFar;t.n=n.n=0;for(let e of this.t.live.values()){let r=e.data.buf.balc;if(!r||Math.abs(e.x-this.at.x)>285||Math.abs(e.z-this.at.z)>285)continue;let i=e.data.cx,a=e.data.cz;for(let e=0;e<r.length;e+=4){let o=r[e]/100+i,s=r[e+2]/100+a,c=(o-this.at.x)**2+(s-this.at.z)**2;c>25600||(c<1936&&t.n<t.cap?t:n).add(o,r[e+1]/100,s,r[e+3]/1e4)}}t.end(),n.end()},...Cf.map(e=>()=>{let n=this.trees[e];n.near[0].n=n.near[1].n=n.low.n=0;let r=t=>this.each(t=>(t.tr??=Object.groupBy?Object.groupBy(t.trees,e=>e[2]):t.trees.reduce((e,t)=>((e[t[2]]??=[]).push(t),e),{}))[e],900,t);if(this.real?.has(e))return this.real.trees(e,r);r((e,r)=>{let i=this.w.height(e[0],e[1]),a=r<(75*t)**2?n.near[(e[4]*10|0)%2]:n.low;a.n>=a.cap&&(a=n.low),a.add(e[0],i,e[1],e[4],e[3])});for(let e of[...n.near,n.low])e.end()}),()=>{e.dock.n=e.totem.n=e.bike.n=0;for(let t of this.w.base.gira){if(Math.hypot(t.x-this.at.x,t.z-this.at.z)>200)continue;let n=t.a,r=Math.sin(n),i=-Math.cos(n),a=-n-Math.PI/2,o=t.n;if(t.back===void 0){t.back=0;let e=Math.sin(a),n=Math.cos(a),s=(o-1)*.39;for(;t.back<2.5&&[-s,0,s].some(a=>this.w.tram(t.x+r*a+e*(2.3-t.back),t.z+i*a+n*(2.3-t.back))<1.65);)t.back+=.1}let s=dt((t.x*13|0)+7),c=t.x-Math.sin(a)*t.back,l=t.z-Math.cos(a)*t.back,u=e=>[c+r*e,l+i*e];for(let t=0;t<o;t++){let[n,r]=u((t-(o-1)/2)*.78),i=this.gnd(n,r);if(e.dock.add(n,i,r,a)<0)break;if(s()<.92){let t=d_.bike,o=Math.sin(a),s=Math.cos(a);e.bike.add(n+t[0]*s+t[2]*o,i+t[1],r-t[0]*o+t[2]*s,a)}}let[d,f]=u(-(o+1)/2*.78-.5);e.totem.add(d,this.gnd(d,f),f,a)}e.dock.end(),e.totem.end(),e.bike.end()},...this.clutter.plan()]}tilt(e,t,n,r,i,a){if(e.n>=e.cap)return;let o=Math.sin(i),s=Math.cos(i),c=1.4,l=this.w.height(t+o*c,r-s*c),u=this.w.height(t-o*c,r+s*c),d=this.w.height(t-s*.8,r-o*.8),f=this.w.height(t+s*.8,r+o*.8);Eb.set(Math.atan2(l-u,2*c),-i,Math.atan2(f-d,1.6),`YXZ`),db.compose(mb.set(t,(l+u)/2,r),fb.setFromEuler(Eb),hb.set(1,1,1)),db.toArray(e.mx.array,e.n*16),a&&gb.set(a).toArray(e.c.array,e.n*3),e.n++}light(e,t){let n=ol.uLamps.value;if(ol.uNight.value<.02||!this.glow||(this.lt=(this.lt??0)+1)%6)return;let r=this.glow.map(n=>[n,Math.hypot(n[0]-e,n[2]-t)]).filter(e=>e[1]<46).sort((e,t)=>e[1]-t[1]),i=r[10]?.[1]??46;for(let e=0;e<10;e++){let t=r[e];t?n[e].set(t[0][0],t[0][1],t[0][2],8*Math.min(1,Math.max(0,(i-t[1])/7))):n[e].set(0,-999,0,0)}}},Eb=new fe,e8=56;export{Sl as $,om as A,W as B,w_ as C,S_ as D,T_ as E,cm as F,mm as G,lm as H,fm as I,Tl as J,cf as K,pm as L,sm as M,K as N,E_ as O,Y as P,nu as Q,Sm as R,o_ as S,e1 as T,G as U,hm as V,J as W,tu as X,yl as Y,El as Z,b1 as _,S2 as a,ol as at,C_ as b,wv as c,fl as ct,ev as d,vl as et,yv as f,y1 as g,x1 as h,by as i,hl as it,q as j,U as k,Tv as l,ei as lt,xv as m,vb as n,eu as nt,fy as o,sl as ot,bv as p,ld as q,Tb as r,Cl as rt,uy as s,pl as st,_b as t,wl as tt,T0 as u,al as ut,S1 as v,u_ as w,s_ as x,y_ as y,bm as z};