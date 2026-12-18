import { $, whenLoaded, whileVisible } from './dom.js'
import { ART } from './content.js'

// Say hello: Cubbon Park at dusk, one painted panorama shown whole (never cropped). The pond's reflections ripple
// under the pointer; trumpet flowers and rain-tree leaves fall now and then, more when you tap a tree, and float on the pond.
export function initLake(calm) {
  var box = $('#lake'); if (!box) return
  var cv = $('.lk', box), fx = $('.lk-fx', box), img = new Image(), spr = new Image()
  img.src = ART + 'cubbon-pano.webp'; spr.src = ART + 'falling.webp'
  whenLoaded(img, function () {
    if (calm) return
    var css = box.clientWidth, dpr = devicePixelRatio || 1
    var W = Math.round(Math.min(1920, Math.max(640, css * Math.min(dpr, 2)))), H = Math.round(W * img.naturalHeight / img.naturalWidth)
    cv.width = fx.width = W; cv.height = fx.height = H
    var s = document.createElement('canvas'); s.width = W; s.height = H
    var sc = s.getContext('2d', { willReadFrequently: true }); sc.drawImage(img, 0, 0, W, H)
    var base = sc.getImageData(0, 0, W, H).data, c = cv.getContext('2d'), f = fx.getContext('2d')
    var k = W / css * Math.max(.62, css / 1440)
    // where the pond starts in each column: the stone bank on the left sits lower
    var top = new Int16Array(W), Y = Math.round(H * .615)
    for (var x = 0; x < W; x++) { var u = x / W; top[x] = u < .29 ? Math.round(H * (.78 - (u / .29) * .165)) : Y }
    // where flowers and leaves can come from: pink blossom and green canopy above the bank
    var pinks = [], greens = []
    for (var y = Math.round(H * .06); y < Y - H * .08; y += 3) for (x = 0; x < W; x += 3) {
      var q = (y * W + x) * 4, r = base[q], g = base[q + 1], bl = base[q + 2]
      if (r > 175 && r - g > 45 && bl > g) pinks.push(x, y); else if (g > r + 6 && g > bl + 10 && g < 170) greens.push(x, y)
    }
    // The pond is seen at a low angle, so the ripple simulation runs on a grid that is
    // stretched in depth: a circle on the water reads as a flat ellipse on screen,
    // flatter and smaller towards the far bank, as it does to the eye.
    var WH = H - Y, SW = Math.ceil(W / 2), RM = new Float32Array(WH + 1), PP = new Float32Array(WH)
    for (var y0 = 0; y0 < WH; y0++) { var dd = y0 / WH; PP[y0] = .16 + .2 * dd; RM[y0 + 1] = RM[y0] + 1 / (2 * PP[y0]) }
    var SH = Math.ceil(RM[WH]) + 3, A = new Float32Array(SW * SH), B = new Float32Array(SW * SH)
    var GX = new Float32Array(SW * SH), GY = new Float32Array(SW * SH), out = c.createImageData(W, WH), o = out.data
    var R0 = new Int32Array(WH), RF = new Float32Array(WH)
    for (y0 = 0; y0 < WH; y0++) { R0[y0] = Math.min(SH - 3, RM[y0] | 0); RF[y0] = RM[y0] - R0[y0] }
    function drop(px, py, st, rad) {
      var yy = py - Y; if (yy < 0 || yy >= WH) return
      var cx = px / 2, cy = RM[yy] + 1; rad = rad || 2
      for (var j = -rad; j <= rad; j++) for (var i = -rad; i <= rad; i++) {
        var X = Math.round(cx) + i, Yw = Math.round(cy) + j; if (X < 1 || X >= SW - 1 || Yw < 1 || Yw >= SH - 1) continue
        var kk = 1 - Math.sqrt(i * i + j * j) / (rad + 1); if (kk > 0) A[Yw * SW + X] += st * kk * kk
      }
    }
    var splash = []
    function stone(x, y) {
      drop(x, y, 260, 3)
      setTimeout(function () { drop(x, y, -120, 2) }, 90)
      setTimeout(function () { drop(x, y, 70, 1) }, 260)
      var d = (y - Y) / WH, sc = (.5 + .7 * d) * k
      for (var n = 0; n < 14; n++) {
        var an = Math.random() * 6.3, sp = (18 + Math.random() * 34) * sc
        splash.push({ x: x, y: y, z: 0, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp * PP[Math.min(WH - 1, y - Y)] * 1.6, vz: (60 + Math.random() * 90) * sc, r: (.8 + Math.random() * 1.1) * sc, g: 260 * sc })
      }
    }
    var parts = [], amb = 0, fall = 1.5
    // sprite sheet: 4 x 3 cells of 160px. Flowers 0-7 (front/back pairs), leaves 8-11.
    var PAIR = [1, 0, 3, 2, 5, 4, 7, 6]
    function spawn(x, y, leafy, burst) {
      var cell = leafy ? 8 + ((Math.random() * 4) | 0) : (Math.random() * 8) | 0
      parts.push({
        x: x, y: y, delay: burst ? Math.random() * .5 : 0, age: 0, cell: cell, leaf: leafy,
        vt: (leafy ? 30 : 46) + Math.random() * 16, amp: leafy ? 26 + Math.random() * 22 : 8 + Math.random() * 8,
        w: leafy ? 2.2 + Math.random() * 1.4 : 1.4 + Math.random(), ph: Math.random() * 6.3, wind: 5 + Math.random() * 7,
        r: Math.random() * 6.3, vr: (Math.random() < .5 ? -1 : 1) * (leafy ? .6 : 1.6 + Math.random() * 1.6),
        fl: Math.random() * 6.3, vf: (Math.random() < .5 ? -1 : 1) * (leafy ? 3 + Math.random() * 3 : 1 + Math.random() * 1.5),
        s: (leafy ? 10 : 15) * (.8 + Math.random() * .45), land: Y + 4 + Math.random() * (H - Y - 8)
      })
      if (parts.length > 160) parts.splice(0, parts.length - 160)
    }
    function from(list) { var i = ((Math.random() * list.length / 2) | 0) * 2; return [list[i], list[i + 1]] }
    function step(t, dt) {
      var i, x, y
      for (y = 1; y < SH - 1; y++) for (x = 1; x < SW - 1; x++) {
        i = y * SW + x
        B[i] = ((A[i - 1] + A[i + 1] + A[i - SW] + A[i + SW]) / 2 - B[i]) * .978
      }
      var tmp = A; A = B; B = tmp
      for (i = SW; i < SW * (SH - 1); i++) { GX[i] = A[i + 1] - A[i - 1]; GY[i] = A[i + SW] - A[i - SW] }
      for (y = 0; y < WH; y++) {
        var sy = Y + y, d = y / WH, sw = Math.sin(sy * .32 + t * 1.6) * (.25 + d * 1.4)
        var r0 = R0[y] * SW, fr = RF[y], pp = PP[y], dsp = .35 + d * .5
        for (x = 0; x < W; x++) {
          var p = (y * W + x) * 4
          if (sy < top[x]) { o[p + 3] = 0; continue }
          var c0 = x >> 1, fc = (x & 1) * .5, a = r0 + c0, b = a + SW
          var gx = (GX[a] * (1 - fc) + GX[a + 1] * fc) * (1 - fr) + (GX[b] * (1 - fc) + GX[b + 1] * fc) * fr
          var gy = (GY[a] * (1 - fc) + GY[a + 1] * fc) * (1 - fr) + (GY[b] * (1 - fc) + GY[b + 1] * fc) * fr
          var tx = Math.min(W - 1, Math.max(0, Math.round(x + gx * dsp + sw))), ty = Math.min(H - 1, Math.max(top[x], Math.round(sy + gy * pp * dsp * 2.2)))
          // slopes tilted towards the viewer catch the sky; the far side of each ring goes darker
          var si = (ty * W + tx) * 4, sh = -gy * .55 * (.6 + d) + gx * .12
          o[p] = Math.min(255, base[si] + sh); o[p + 1] = Math.min(255, base[si + 1] + sh); o[p + 2] = Math.min(255, base[si + 2] + sh * 1.1); o[p + 3] = 255
        }
      }
      c.putImageData(out, 0, Y)
      // the pond stirs a little on its own
      amb -= dt; if (amb < 0) { amb = .6 + Math.random() * 1.2; drop((Math.random() * W) | 0, Y + 6 + ((Math.random() * (WH - 12)) | 0), 40, 1) }
      // now and then a flower or a leaf lets go
      fall -= dt; if (fall < 0) { fall = 1 + Math.random() * 1.8; var lf = Math.random() < .3, L = lf ? greens : pinks; if (L.length) { var at0 = from(L); spawn(at0[0], at0[1], lf) } }
      f.clearRect(0, 0, W, H)
      // a thrown stone throws up a crown of droplets that fall back onto the surface
      for (var m = splash.length - 1; m >= 0; m--) {
        var s2 = splash[m]; s2.vz -= s2.g * dt; s2.z += s2.vz * dt; s2.x += s2.vx * dt; s2.y += s2.vy * dt
        if (s2.z <= 0 && s2.vz < 0) { splash.splice(m, 1); drop(s2.x | 0, s2.y | 0, 14, 1); continue }
        f.globalAlpha = .85; f.fillStyle = '#eef3f7'; f.beginPath(); f.arc(s2.x, s2.y - s2.z, s2.r, 0, 6.3); f.fill()
      }
      f.globalAlpha = 1
      if (!spr.complete) return
      for (var n = parts.length - 1; n >= 0; n--) {
        var q = parts[n]
        if (q.delay > 0) { q.delay -= dt; continue }
        q.age += dt
        if (!q.floating) {
          var sw2 = Math.sin(q.age * q.w + q.ph)
          // leaves swing side to side and drop fastest through the middle of each swing; trumpet flowers spin as they drop
          q.x += (sw2 * q.amp + q.wind) * k * dt
          q.y += q.vt * k * (q.leaf ? .45 + .55 * Math.abs(Math.cos(q.age * q.w + q.ph)) : 1) * Math.min(1, q.age * 2) * dt
          q.r += (q.leaf ? sw2 * 1.4 : q.vr) * dt; q.fl += q.vf * dt
          var lx = Math.max(0, Math.min(W - 1, q.x | 0))
          if (q.y >= Math.max(top[lx], q.land)) { q.floating = true; q.life = 6 + Math.random() * 3; q.max = q.life; q.fl = 0; drop(lx, q.y | 0, 55, 1) }
        } else {
          q.life -= dt; if (q.life <= 0) { parts.splice(n, 1); continue }
          q.x += (4 + Math.sin(q.age * .7 + q.ph) * 3) * k * dt; q.y += .5 * k * dt; q.r += Math.sin(q.age * .5 + q.ph) * .12 * dt
        }
        var fl = Math.cos(q.fl), cell = q.cell
        if (fl < 0 && !q.leaf) cell = PAIR[cell]
        var sz = q.s * k, sx = (cell % 4) * 160, sy2 = ((cell / 4) | 0) * 160
        f.save(); f.translate(q.x, q.y)
        if (q.floating) {
          var fade = Math.min(1, q.life / (q.max * .5))
          f.globalAlpha = .3 * fade; f.fillStyle = '#1e2430'; f.beginPath(); f.ellipse(sz * .08, sz * .14, sz * .5, sz * .14, 0, 0, 6.3); f.fill()
          f.globalAlpha = fade; f.scale(1, .45); f.rotate(q.r)
        } else { f.rotate(q.r); f.scale(1, Math.max(.2, Math.abs(fl))) }
        f.drawImage(spr, sx, sy2, 160, 160, -sz / 2, -sz / 2, sz, sz)
        f.restore()
      }
    }
    function at(e) { var b = cv.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * W), Math.round((e.clientY - b.top) / b.height * H)] }
    var lp = null
    box.addEventListener('pointermove', function (e) {
      var p = at(e)
      if (lp) { var sp = Math.min(Math.hypot(p[0] - lp[0], p[1] - lp[1]), 30); if (p[1] > Y && p[0] >= 0 && p[0] < W && p[1] < H && p[1] >= top[p[0]]) drop(p[0], p[1], 4 + sp * 2.2, 2) }
      lp = p
    })
    box.addEventListener('pointerleave', function () { lp = null })
    box.addEventListener('pointerdown', function (e) {
      var p = at(e), x = p[0], y = p[1]; if (x < 0 || x >= W || y < 0 || y >= H) return
      if (y >= top[x]) { stone(x, y); return }
      var np = 0, ng = 0, R = Math.round(W / 90)
      for (var j = -R; j <= R; j += 2) for (var i = -R; i <= R; i += 2) {
        var X = x + i, Yy = y + j; if (X < 0 || X >= W || Yy < 0 || Yy >= H) continue
        var kk = (Yy * W + X) * 4, r = base[kk], g = base[kk + 1], b = base[kk + 2]
        if (r > 160 && r - g > 35 && b > g) np++; else if (g > r + 4 && g > b + 8) ng++
      }
      if (np + ng < 4) return
      var leafy = ng > np, count = leafy ? 6 : 9
      for (var n = 0; n < count; n++) spawn(x + (Math.random() - .5) * W / 30, y + (Math.random() - .5) * H / 10, leafy, true)
    })
    whileVisible(box, step)
  })
}
