import{an as e}from"./forme-4lvmoyP5.js";import{n,t}from"./clipPlaneFragment-BzagmjjN.js";import{t as r}from"./logDepthDeclaration-Di9JNWfr.js";import{t as i}from"./logDepthFragment-6UNslkPk.js";var a=`outlinePixelShader`,o=`#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
uniform vec4 color;
#ifdef ALPHATEST
varying vec2 vUV;uniform sampler2D diffuseSampler;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#ifdef ALPHATEST
if (texture2D(diffuseSampler,vUV).a<0.4)
discard;
#endif
#include<logDepthFragment>
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}`;e.ShadersStore[a]||(e.ShadersStore[a]=o);var s=[n,r,t,i];for(let n of s)e.IncludesShadersStore[n.name]||(e.IncludesShadersStore[n.name]=n.shader);var c={name:a,shader:o};export{c as outlinePixelShader};