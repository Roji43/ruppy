/* Self-contained WebGL coin. One closed cylinder replaces painted edge strips. */
(function () {
  'use strict';
  var FACE_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNDAiIGhlaWdodD0iMjQwIiB2aWV3Qm94PSIwIDAgMjQwIDI0MCIgZmlsbD0ibm9uZSI+PHRpdGxlPlJ1cHB5LCB0aGUgbWlsbGVkIOKCuSBjb2luPC90aXRsZT48Y2lyY2xlIGN4PSIxMjAiIGN5PSIxMjAiIHI9IjExOC43NyIgZmlsbD0iI0UyQjc0MCIvPjxnIHN0cm9rZT0iI0M3OUEyQyIgc3Ryb2tlLXdpZHRoPSI0LjAwIj48bGluZSB4MT0iMjI4LjAwIiB5MT0iMTIwLjAwIiB4Mj0iMjM4LjAwIiB5Mj0iMTIwLjAwIi8+PGxpbmUgeDE9IjIyNy41OSIgeTE9IjEyOS40MSIgeDI9IjIzNy41NSIgeTI9IjEzMC4yOCIvPjxsaW5lIHgxPSIyMjYuMzYiIHkxPSIxMzguNzUiIHgyPSIyMzYuMjEiIHkyPSIxNDAuNDkiLz48bGluZSB4MT0iMjI0LjMyIiB5MT0iMTQ3Ljk1IiB4Mj0iMjMzLjk4IiB5Mj0iMTUwLjU0Ii8+PGxpbmUgeDE9IjIyMS40OSIgeTE9IjE1Ni45NCIgeDI9IjIzMC44OCIgeTI9IjE2MC4zNiIvPjxsaW5lIHgxPSIyMTcuODgiIHkxPSIxNjUuNjQiIHgyPSIyMjYuOTQiIHkyPSIxNjkuODciLz48bGluZSB4MT0iMjEzLjUzIiB5MT0iMTc0LjAwIiB4Mj0iMjIyLjE5IiB5Mj0iMTc5LjAwIi8+PGxpbmUgeDE9IjIwOC40NyIgeTE9IjE4MS45NSIgeDI9IjIxNi42NiIgeTI9IjE4Ny42OCIvPjxsaW5lIHgxPSIyMDIuNzMiIHkxPSIxODkuNDIiIHgyPSIyMTAuMzkiIHkyPSIxOTUuODUiLz48bGluZSB4MT0iMTk2LjM3IiB5MT0iMTk2LjM3IiB4Mj0iMjAzLjQ0IiB5Mj0iMjAzLjQ0Ii8+PGxpbmUgeDE9IjE4OS40MiIgeTE9IjIwMi43MyIgeDI9IjE5NS44NSIgeTI9IjIxMC4zOSIvPjxsaW5lIHgxPSIxODEuOTUiIHkxPSIyMDguNDciIHgyPSIxODcuNjgiIHkyPSIyMTYuNjYiLz48bGluZSB4MT0iMTc0LjAwIiB5MT0iMjEzLjUzIiB4Mj0iMTc5LjAwIiB5Mj0iMjIyLjE5Ii8+PGxpbmUgeDE9IjE2NS42NCIgeTE9IjIxNy44OCIgeDI9IjE2OS44NyIgeTI9IjIyNi45NCIvPjxsaW5lIHgxPSIxNTYuOTQiIHkxPSIyMjEuNDkiIHgyPSIxNjAuMzYiIHkyPSIyMzAuODgiLz48bGluZSB4MT0iMTQ3Ljk1IiB5MT0iMjI0LjMyIiB4Mj0iMTUwLjU0IiB5Mj0iMjMzLjk4Ii8+PGxpbmUgeDE9IjEzOC43NSIgeTE9IjIyNi4zNiIgeDI9IjE0MC40OSIgeTI9IjIzNi4yMSIvPjxsaW5lIHgxPSIxMjkuNDEiIHkxPSIyMjcuNTkiIHgyPSIxMzAuMjgiIHkyPSIyMzcuNTUiLz48bGluZSB4MT0iMTIwLjAwIiB5MT0iMjI4LjAwIiB4Mj0iMTIwLjAwIiB5Mj0iMjM4LjAwIi8+PGxpbmUgeDE9IjExMC41OSIgeTE9IjIyNy41OSIgeDI9IjEwOS43MiIgeTI9IjIzNy41NSIvPjxsaW5lIHgxPSIxMDEuMjUiIHkxPSIyMjYuMzYiIHgyPSI5OS41MSIgeTI9IjIzNi4yMSIvPjxsaW5lIHgxPSI5Mi4wNSIgeTE9IjIyNC4zMiIgeDI9Ijg5LjQ2IiB5Mj0iMjMzLjk4Ii8+PGxpbmUgeDE9IjgzLjA2IiB5MT0iMjIxLjQ5IiB4Mj0iNzkuNjQiIHkyPSIyMzAuODgiLz48bGluZSB4MT0iNzQuMzYiIHkxPSIyMTcuODgiIHgyPSI3MC4xMyIgeTI9IjIyNi45NCIvPjxsaW5lIHgxPSI2Ni4wMCIgeTE9IjIxMy41MyIgeDI9IjYxLjAwIiB5Mj0iMjIyLjE5Ii8+PGxpbmUgeDE9IjU4LjA1IiB5MT0iMjA4LjQ3IiB4Mj0iNTIuMzIiIHkyPSIyMTYuNjYiLz48bGluZSB4MT0iNTAuNTgiIHkxPSIyMDIuNzMiIHgyPSI0NC4xNSIgeTI9IjIxMC4zOSIvPjxsaW5lIHgxPSI0My42MyIgeTE9IjE5Ni4zNyIgeDI9IjM2LjU2IiB5Mj0iMjAzLjQ0Ii8+PGxpbmUgeDE9IjM3LjI3IiB5MT0iMTg5LjQyIiB4Mj0iMjkuNjEiIHkyPSIxOTUuODUiLz48bGluZSB4MT0iMzEuNTMiIHkxPSIxODEuOTUiIHgyPSIyMy4zNCIgeTI9IjE4Ny42OCIvPjxsaW5lIHgxPSIyNi40NyIgeTE9IjE3NC4wMCIgeDI9IjE3LjgxIiB5Mj0iMTc5LjAwIi8+PGxpbmUgeDE9IjIyLjEyIiB5MT0iMTY1LjY0IiB4Mj0iMTMuMDYiIHkyPSIxNjkuODciLz48bGluZSB4MT0iMTguNTEiIHkxPSIxNTYuOTQiIHgyPSI5LjEyIiB5Mj0iMTYwLjM2Ii8+PGxpbmUgeDE9IjE1LjY4IiB5MT0iMTQ3Ljk1IiB4Mj0iNi4wMiIgeTI9IjE1MC41NCIvPjxsaW5lIHgxPSIxMy42NCIgeTE9IjEzOC43NSIgeDI9IjMuNzkiIHkyPSIxNDAuNDkiLz48bGluZSB4MT0iMTIuNDEiIHkxPSIxMjkuNDEiIHgyPSIyLjQ1IiB5Mj0iMTMwLjI4Ii8+PGxpbmUgeDE9IjEyLjAwIiB5MT0iMTIwLjAwIiB4Mj0iMi4wMCIgeTI9IjEyMC4wMCIvPjxsaW5lIHgxPSIxMi40MSIgeTE9IjExMC41OSIgeDI9IjIuNDUiIHkyPSIxMDkuNzIiLz48bGluZSB4MT0iMTMuNjQiIHkxPSIxMDEuMjUiIHgyPSIzLjc5IiB5Mj0iOTkuNTEiLz48bGluZSB4MT0iMTUuNjgiIHkxPSI5Mi4wNSIgeDI9IjYuMDIiIHkyPSI4OS40NiIvPjxsaW5lIHgxPSIxOC41MSIgeTE9IjgzLjA2IiB4Mj0iOS4xMiIgeTI9Ijc5LjY0Ii8+PGxpbmUgeDE9IjIyLjEyIiB5MT0iNzQuMzYiIHgyPSIxMy4wNiIgeTI9IjcwLjEzIi8+PGxpbmUgeDE9IjI2LjQ3IiB5MT0iNjYuMDAiIHgyPSIxNy44MSIgeTI9IjYxLjAwIi8+PGxpbmUgeDE9IjMxLjUzIiB5MT0iNTguMDUiIHgyPSIyMy4zNCIgeTI9IjUyLjMyIi8+PGxpbmUgeDE9IjM3LjI3IiB5MT0iNTAuNTgiIHgyPSIyOS42MSIgeTI9IjQ0LjE1Ii8+PGxpbmUgeDE9IjQzLjYzIiB5MT0iNDMuNjMiIHgyPSIzNi41NiIgeTI9IjM2LjU2Ii8+PGxpbmUgeDE9IjUwLjU4IiB5MT0iMzcuMjciIHgyPSI0NC4xNSIgeTI9IjI5LjYxIi8+PGxpbmUgeDE9IjU4LjA1IiB5MT0iMzEuNTMiIHgyPSI1Mi4zMiIgeTI9IjIzLjM0Ii8+PGxpbmUgeDE9IjY2LjAwIiB5MT0iMjYuNDciIHgyPSI2MS4wMCIgeTI9IjE3LjgxIi8+PGxpbmUgeDE9Ijc0LjM2IiB5MT0iMjIuMTIiIHgyPSI3MC4xMyIgeTI9IjEzLjA2Ii8+PGxpbmUgeDE9IjgzLjA2IiB5MT0iMTguNTEiIHgyPSI3OS42NCIgeTI9IjkuMTIiLz48bGluZSB4MT0iOTIuMDUiIHkxPSIxNS42OCIgeDI9Ijg5LjQ2IiB5Mj0iNi4wMiIvPjxsaW5lIHgxPSIxMDEuMjUiIHkxPSIxMy42NCIgeDI9Ijk5LjUxIiB5Mj0iMy43OSIvPjxsaW5lIHgxPSIxMTAuNTkiIHkxPSIxMi40MSIgeDI9IjEwOS43MiIgeTI9IjIuNDUiLz48bGluZSB4MT0iMTIwLjAwIiB5MT0iMTIuMDAiIHgyPSIxMjAuMDAiIHkyPSIyLjAwIi8+PGxpbmUgeDE9IjEyOS40MSIgeTE9IjEyLjQxIiB4Mj0iMTMwLjI4IiB5Mj0iMi40NSIvPjxsaW5lIHgxPSIxMzguNzUiIHkxPSIxMy42NCIgeDI9IjE0MC40OSIgeTI9IjMuNzkiLz48bGluZSB4MT0iMTQ3Ljk1IiB5MT0iMTUuNjgiIHgyPSIxNTAuNTQiIHkyPSI2LjAyIi8+PGxpbmUgeDE9IjE1Ni45NCIgeTE9IjE4LjUxIiB4Mj0iMTYwLjM2IiB5Mj0iOS4xMiIvPjxsaW5lIHgxPSIxNjUuNjQiIHkxPSIyMi4xMiIgeDI9IjE2OS44NyIgeTI9IjEzLjA2Ii8+PGxpbmUgeDE9IjE3NC4wMCIgeTE9IjI2LjQ3IiB4Mj0iMTc5LjAwIiB5Mj0iMTcuODEiLz48bGluZSB4MT0iMTgxLjk1IiB5MT0iMzEuNTMiIHgyPSIxODcuNjgiIHkyPSIyMy4zNCIvPjxsaW5lIHgxPSIxODkuNDIiIHkxPSIzNy4yNyIgeDI9IjE5NS44NSIgeTI9IjI5LjYxIi8+PGxpbmUgeDE9IjE5Ni4zNyIgeTE9IjQzLjYzIiB4Mj0iMjAzLjQ0IiB5Mj0iMzYuNTYiLz48bGluZSB4MT0iMjAyLjczIiB5MT0iNTAuNTgiIHgyPSIyMTAuMzkiIHkyPSI0NC4xNSIvPjxsaW5lIHgxPSIyMDguNDciIHkxPSI1OC4wNSIgeDI9IjIxNi42NiIgeTI9IjUyLjMyIi8+PGxpbmUgeDE9IjIxMy41MyIgeTE9IjY2LjAwIiB4Mj0iMjIyLjE5IiB5Mj0iNjEuMDAiLz48bGluZSB4MT0iMjE3Ljg4IiB5MT0iNzQuMzYiIHgyPSIyMjYuOTQiIHkyPSI3MC4xMyIvPjxsaW5lIHgxPSIyMjEuNDkiIHkxPSI4My4wNiIgeDI9IjIzMC44OCIgeTI9Ijc5LjY0Ii8+PGxpbmUgeDE9IjIyNC4zMiIgeTE9IjkyLjA1IiB4Mj0iMjMzLjk4IiB5Mj0iODkuNDYiLz48bGluZSB4MT0iMjI2LjM2IiB5MT0iMTAxLjI1IiB4Mj0iMjM2LjIxIiB5Mj0iOTkuNTEiLz48bGluZSB4MT0iMjI3LjU5IiB5MT0iMTEwLjU5IiB4Mj0iMjM3LjU1IiB5Mj0iMTA5LjcyIi8+PC9nPjxjaXJjbGUgY3g9IjEyMCIgY3k9IjEyMCIgcj0iMTAwLjAwIiBzdHJva2U9IiNDNzlBMkMiIHN0cm9rZS13aWR0aD0iNS4wMCIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik02MTAuMTQ0IDEwOC45MzlWMTM0LjA3OUg2NDIuMjExQzY0My41OTYgMTM0LjA3OSA2NDUuMTE0IDEzNC4xNDQgNjQ2Ljc2NCAxMzQuMjc2QzY0OC40MTMgMTM0LjQwOCA2NDkuOTMxIDEzNC42NzMgNjUxLjMxNiAxMzUuMDY4QzY1NC45NDUgMTM2LjA1OCA2NTcuNzUgMTM3Ljc0MSA2NTkuNzI5IDE0MC4xMTZDNjYxLjI3MiAxNDEuOTE1IDY2Mi40MzIgMTQzLjg5NSA2NjMuMjEzIDE0Ni4wNTVINjEwLjkzNlYxNjYuMDQ3SDY2My4yMzVDNjYyLjQ1NCAxNjguMTg5IDY2MS4yODYgMTcwLjE2OSA2NTkuNzI5IDE3MS45ODVDNjU3Ljc1IDE3NC4yOTUgNjU0Ljk0NSAxNzUuOTc3IDY1MS4zMTYgMTc3LjAzM0M2NDkuOTMxIDE3Ny40MjkgNjQ4LjQxMyAxNzcuNjkzIDY0Ni43NjQgMTc3LjgyNUM2NDUuMTE0IDE3Ny45NTcgNjQzLjU5NiAxNzguMDIyIDY0Mi4yMTEgMTc4LjAyMkg2MTAuMTQ0VjIwMy4xNjJMNjYzLjU5IDI1MS40NjFINzAxLjAwMUw2NDYuNjkxIDIwMy4xMjdDNjQ4LjIyNyAyMDMuMDk1IDY0OS41NyAyMDMuMDQzIDY1MC43MjMgMjAyLjk2NEM2NTIuNjM2IDIwMi44MzIgNjU1LjAxMiAyMDIuNDY5IDY1Ny44NDkgMjAxLjg3NUM2NjkuNDYxIDE5OS40MzQgNjc4LjA3MiAxOTQuMTg4IDY4My42ODEgMTg2LjEzOUM2ODcuNjQ3IDE4MC4zOTkgNjkwLjIxIDE3My43MDEgNjkxLjM3MSAxNjYuMDQ3SDcwOS45MDlWMTQ2LjA1NUg2OTEuMzYyQzY5MC43MyAxNDEuOTIgNjg5LjY4NiAxMzguMDI3IDY4OC4yMzMgMTM0LjM3NkM2ODcuNDgxIDEzMi40NjUgNjg2LjYwMyAxMzAuNjUxIDY4NS42MDIgMTI4LjkzMkg3MDkuMTE3VjEwOC45MzlINjEwLjE0NFoiIGZpbGw9IiNGRkZGRkYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyMCAxMjApIHNjYWxlKDEuMDAwMCkgdHJhbnNsYXRlKC02NTcuMDMzIC0xODAuMikiLz48L3N2Zz4NCg==';
  var TAU = Math.PI * 2;
  var RADIUS = .78;
  var HALF_DEPTH = .09;
  var SEGMENTS = 96;

  function mesh() {
    var data = [];
    function vertex(x, y, z, nx, ny, nz, u, v, kind, angle) {
      data.push(x, y, z, nx, ny, nz, u, v, kind, angle);
    }
    function faceVertex(x, y, z, normal, reverse) {
      vertex(x, y, z, 0, 0, normal,
        .5 + (reverse ? -x : x) / (2 * RADIUS), .5 + y / (2 * RADIUS), 0, 0);
    }
    for (var i = 0; i < SEGMENTS; i++) {
      var a = i * TAU / SEGMENTS;
      var b = (i + 1) * TAU / SEGMENTS;
      var ax = Math.cos(a) * RADIUS, ay = Math.sin(a) * RADIUS;
      var bx = Math.cos(b) * RADIUS, by = Math.sin(b) * RADIUS;
      faceVertex(0, 0, HALF_DEPTH, 1, false);
      faceVertex(ax, ay, HALF_DEPTH, 1, false);
      faceVertex(bx, by, HALF_DEPTH, 1, false);
      faceVertex(0, 0, -HALF_DEPTH, -1, true);
      faceVertex(bx, by, -HALF_DEPTH, -1, true);
      faceVertex(ax, ay, -HALF_DEPTH, -1, true);
      vertex(ax, ay, HALF_DEPTH, Math.cos(a), Math.sin(a), 0, 0, 0, 1, a);
      vertex(ax, ay, -HALF_DEPTH, Math.cos(a), Math.sin(a), 0, 0, 0, 1, a);
      vertex(bx, by, HALF_DEPTH, Math.cos(b), Math.sin(b), 0, 0, 0, 1, b);
      vertex(bx, by, HALF_DEPTH, Math.cos(b), Math.sin(b), 0, 0, 0, 1, b);
      vertex(ax, ay, -HALF_DEPTH, Math.cos(a), Math.sin(a), 0, 0, 0, 1, a);
      vertex(bx, by, -HALF_DEPTH, Math.cos(b), Math.sin(b), 0, 0, 0, 1, b);
    }
    return new Float32Array(data);
  }

  var VERTEX = 'attribute vec3 aPosition; attribute vec3 aNormal; attribute vec2 aUv; attribute float aKind; attribute float aAngle; varying vec3 vNormal; varying vec2 vUv; varying float vKind; varying float vAngle; uniform vec3 uTurn; void main(){ vec3 p=aPosition; vec3 n=aNormal; float cy=cos(uTurn.y),sy=sin(uTurn.y),cx=cos(uTurn.x),sx=sin(uTurn.x),cz=cos(uTurn.z),sz=sin(uTurn.z); p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z); n=vec3(cy*n.x+sy*n.z,n.y,-sy*n.x+cy*n.z); p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z); n=vec3(n.x,cx*n.y-sx*n.z,sx*n.y+cx*n.z); p=vec3(cz*p.x-sz*p.y,sz*p.x+cz*p.y,p.z); n=vec3(cz*n.x-sz*n.y,sz*n.x+cz*n.y,n.z); float perspective=1.0/(1.0-p.z*.18); gl_Position=vec4(p.xy*perspective,p.z*.2,1.0); vNormal=n; vUv=aUv; vKind=aKind; vAngle=aAngle; }';
  var FRAGMENT = 'precision mediump float; varying vec3 vNormal; varying vec2 vUv; varying float vKind; varying float vAngle; uniform sampler2D uFace; void main(){ vec3 light=normalize(vec3(-.45,.65,.9)); float lit=max(0.0,dot(normalize(vNormal),light)); if(vKind<.5){ vec4 art=texture2D(uFace,vUv); vec3 base=mix(vec3(.886,.718,.251),art.rgb,art.a); gl_FragColor=vec4(base*(.82+.18*lit),1.0); }else{ float reed=.5+.5*cos(vAngle*72.0); float shine=pow(max(0.0,dot(reflect(-light,normalize(vNormal)),vec3(0.0,0.0,1.0))),18.0); vec3 gold=vec3(.55,.33,.06)+vec3(.33,.32,.14)*lit+vec3(.09,.07,.025)*reed+vec3(.22,.18,.10)*shine; gl_FragColor=vec4(gold,1.0); }}';

  function shader(gl, type, source) {
    var result = gl.createShader(type);
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(result));
    return result;
  }
  function fallback(canvas) {
    var image = document.createElement('img');
    image.src = 'assets/coins/coin-03-upright.svg';
    image.alt = '';
    image.className = 'coin-fallback';
    canvas.replaceWith(image);
    return { draw: function () {} };
  }

  window.createCoinRenderer = function (canvas) {
    var gl;
    try { gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }); }
    catch (error) { return fallback(canvas); }
    if (!gl) return fallback(canvas);
    try {
      var program = gl.createProgram();
      gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      var vertices = mesh();
      var buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
      var stride = 10 * 4;
      [['aPosition',3,0],['aNormal',3,3],['aUv',2,6],['aKind',1,8],['aAngle',1,9]].forEach(function (item) {
        var location = gl.getAttribLocation(program, item[0]);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, item[1], gl.FLOAT, false, stride, item[2] * 4);
      });
      var turn = gl.getUniformLocation(program, 'uTurn');
      var texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([226,183,64,255]));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(program, 'uFace'), 0);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.viewport(0, 0, canvas.width, canvas.height);
      var last = [0, 10, 0];
      function draw(rotZ, tiltX, turnY) {
        last = [rotZ, tiltX, turnY];
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform3f(turn, tiltX * Math.PI / 180, turnY * Math.PI / 180, rotZ * Math.PI / 180);
        gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 10);
      }
      var face = new Image();
      face.onload = function () {
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, face);
        draw(last[0], last[1], last[2]);
      };
      face.src = FACE_URI;
      draw(0, 10, 0);
      return { draw: draw };
    } catch (error) { return fallback(canvas); }
  };
  if (typeof module !== 'undefined') module.exports = { mesh: mesh, radius: RADIUS, halfDepth: HALF_DEPTH, segments: SEGMENTS };
})();
