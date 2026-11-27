setcpm(64/4)

const frase = t => {
  const bar = t % 49;
  if (bar >= 44) return 1.0;
  const p = t % 4;
  if (p < 3.4) return 0.90 + Math.sin((p / 3.4) * Math.PI) * 0.14;
  return 0.70 + ((4 - p) / 0.6) * 0.20;
};

const gonfiore = t => {
  const bar = t % 49;
  if (bar < 12) return 0.24 + (bar / 12) * 0.22;
  if (bar < 24) return 0.46 + ((bar - 12) / 12) * 0.26;
  if (bar < 36) return 0.72 + ((bar - 24) / 12) * 0.18;
  return Math.min(1.0, 0.90 + ((bar - 36) / 12) * 0.10);
};

const respiro = t => {
  const bar = t % 49;
  const onda = Math.sin(t * Math.PI * 0.25) * 0.12;
  if (bar < 16) return (0.35 + (bar / 16) * 0.25 + onda * 0.5) * frase(t);
  if (bar < 24) return (0.60 + ((bar - 16) / 8) * 0.15 + onda * 0.4) * frase(t);
  if (bar < 40) return (0.75 + ((bar - 24) / 16) * 0.18 + onda * 0.3) * frase(t);
  return Math.min(1.0, 0.93 + ((bar - 40) / 8) * 0.07);
};

const climax = t => {
  const bar = t % 49;
  if (bar < 12) return 0.04;
  if (bar < 24) return 0.12 + ((bar - 12) / 12) * 0.36;
  if (bar < 36) return 0.48 + ((bar - 24) / 12) * 0.32;
  return Math.min(1.0, 0.80 + ((bar - 36) / 12) * 0.20);
};

const digitale = t => {
  const bar = t % 49;
  if (bar < 12) return 0.0;
  if (bar < 24) return ((bar - 12) / 12) * 0.28;
  if (bar < 36) return 0.28 + ((bar - 24) / 12) * 0.36;
  return Math.min(1.0, 0.64 + ((bar - 36) / 12) * 0.36);
};

const tecno = t => {
  const bar = t % 49;
  if (bar < 24) return 0.0;
  if (bar < 40) return 0.28 + ((bar - 24) / 16) * 0.47;
  return Math.min(1.0, 0.75 + ((bar - 40) / 8) * 0.25);
};

const acido = t => {
  const bar = t % 49;
  if (bar < 40) return 0.0;
  return Math.min(1.0, 0.58 + ((bar - 40) / 8) * 0.42);
};

stack(
  note(`<
    [e5@3 f5 e5@2 d5@2]     [c5@3 d5 a4@4]          [bb4@3 a4 g4@2 f4@2]    [e4@2 f4 g4 bb4@2 a4@2]
    [f5@3 e5 d5@2 c5@2]     [b4@3 c5 d5@2 f5@2]     [e5@4 c#5@2 ~@2]        [eb5@3 d5 c5@2 bb4@2]
    [a5@3 g5 f5@2 d5@2]     [e5@3 db5 bb4@2 g4@2]   [a4@2 c5 e5 g5@2 f5@2]  [g5@3 f5 eb5@2 d5@2]
    [d5@3 c5 bb4@2 g4@2]    [bb4@3 a4 g4@2 e4@2]    [f4@3 g4 ab4@2 b4@2]    [a4@4 g4@2 ~@2]

    [bb4@3 a4 g4@2 d4@2]    [g4@3 f4 eb4@4]         [f4@3 eb4 d4@2 c4@2]    [f#4@3 g4 a4@3 ~]
    [bb4@3 c5 d5@2 bb4@2]   [ab4@3 g4 f4@4]         [f4@3 gb4 ab4@2 db5@2]  [c#5@4 bb4@2 a4@2]

    [a5@3 bb5 a5@2 f5@2]    [d5@3 f5 a5@4]          [bb5@3 a5 g5@2 f5@2]    [e5@3 g5 bb5@2 a5@2]
    [f5@3 g5 a5@2 d5@2]     [g5@3 f5 eb5@2 d5@2]    [d5@3 c5 bb4@2 g4@2]    [bb4@3 a4 g4@2 e4 ~]
    [a5@3 g5 f5@2 e5@2]     [g5@3 f5 e5@2 c5@2]     [d5@3 e5 f5@2 a5@2]     [c6@3 a5 g5@2 e5 ~]
    [bb5@3 a5 g5@2 d5@2]    [g5@3 f5 eb5@2 bb4@2]   [d5@3 c5 bb4@2 g4@2]    [c#5@3 d5 e5@2 g5 ~]

    [f5@3 e5 d5@2 a4@2]     [bb4@3 c5 d5@2 g5@2]    [g5@3 f5 e5@2 d5@2]     [e5@3 f5 g5@2 bb5@2]
    [a5@3 bb5 a5@2 f5@2]    [bb5@3 a5 g5@2 e5@2]    [g5@2 a5@2 bb5@2 c#6@2] [c#6@7 ~]

    [d6@8]
  >`)
    .s("gm_violin").attack(0.28).release(1.1).vib(5.4).vibmod(0.16).late(perlin.range(0.01, 0.032).slow(3))
    .velocity(signal(t => (0.76 + (t % 49) / 49 * 0.22) * frase(t))).lpf(signal(t => 3600 + respiro(t) * 1800))
    .hpf(240).pan(0.32).room(1.4).gain(0.86),

  note(`<
    [~@2 a4@2 g4@2 f4@2]    [e4@4 g4@2 f4@2]        [d4@4 e4@2 d4@2]        [c#4@4 e4@2 g4 ~]
    [a4@4 f4@2 e4@2]        [d4@4 f4@2 g#4@2]       [g4@4 a4@2 e4@2]        [c5@4 f#4@2 g4 ~]
    [d5@4 bb4@2 a4@2]       [g4@4 e4@2 g4@2]        [f4@4 a4@2 c#5@2]       [bb4@4 g4@2 bb4 ~]
    [g4@4 e4@2 d4@2]        [e4@4 c#4@2 e4@2]       [d4@4 f4@2 d4@2]        [e4@4 c#4@2 ~@2]

    [d4@4 f4@2 d4@2]        [bb3@4 g4@2 f4@2]       [g4@4 eb4@2 g4@2]       [c4@4 eb4@2 f#4 ~]
    [d4@4 g4@2 f4@2]        [c4@4 eb4@2 c4@2]       [ab3@4 c4@2 f4@2]       [g4@4 e4@2 g4 ~]

    [f5@4 d5@2 c5@2]        [bb4@4 d5@2 f5@2]       [d5@4 bb4@2 a4@2]       [c#5@4 e5@2 g5 ~]
    [d5@4 f5@2 bb4@2]       [bb4@4 g4@2 bb4@2]      [g4@4 e4@2 g4@2]        [g4@4 e4@2 c#4 ~]
    [f5@4 d5@2 c5@2]        [e5@4 c5@2 g4@2]        [bb4@4 d5@2 f5@2]       [a5@4 f5@2 c5 ~]
    [d5@4 f5@2 bb4@2]       [bb4@4 g4@2 eb4@2]      [g4@4 e4@2 d4@2]        [g4@4 bb4@2 c#5 ~]

    [a4@4 f4@2 a4@2]        [d5@4 bb4@2 d5@2]       [bb4@4 g4@2 bb4@2]      [c#5@4 e5@2 g5 ~]
    [f5@4 d5@2 f5@2]        [d5@4 bb4@2 d5@2]       [e5@2 g5@2 a5@2 g5@2]   [g5@7 ~]

    [g5@8]
  >`)
    .s("gm_violin").attack(0.38).release(1.1).vib(5.0).vibmod(0.14).late(perlin.range(0.01, 0.032).slow(3.3))
    .velocity(signal(t => (0.24 + gonfiore(t) * 0.62) * frase(t))).lpf(signal(t => 1500 + gonfiore(t) * 1800))
    .hpf(240).pan(0.68).room(1.4).gain(signal(t => 0.24 + gonfiore(t) * 0.42)),

  note(`<
    [~@4 a3@2 g4@2]         [a4@4 e4@4]             [f4@4 d4@4]             [c#4@4 e4@2 g4 ~]
    [a4@4 g4@4]             [g#4@4 f4@4]            [a4@3 g#4 a4@2 g4@2]    [f#4@4 a4@3 ~]
    [d5@4 bb4@4]            [bb4@4 g4@4]            [e4@4 c#5@4]            [bb4@4 g4@3 ~]
    [g4@4 e4@4]             [g4@3 f4 e4@2 c#4@2]    [d4@4 f4@4]             [d4@3 c#4 e4@2 ~@2]

    [d4@4 bb4@4]            [bb4@4 g4@4]            [g4@4 eb4@4]            [c4@4 eb4@2 c4 ~]
    [d4@4 g4@4]             [c4@4 ab4@4]            [ab4@4 f4@4]            [e4@4 g4@3 ~]

    [f5@4 d5@4]             [bb4@4 d5@4]            [d5@4 bb4@4]            [c#5@4 e5@3 ~]
    [d5@4 bb4@4]            [bb4@4 g4@4]            [g4@4 e4@4]             [g4@4 c#4@3 ~]
    [f5@4 d5@4]             [e5@4 c5@4]             [d5@4 bb4@4]            [a4@4 c5@3 ~]
    [d5@4 bb4@4]            [bb4@4 g4@4]            [g4@4 e4@4]             [g4@4 c#4@3 ~]

    [d5@4 a4@4]             [g4@4 bb4@4]            [g4@4 e4@4]             [a4@4 g4@3 ~]
    [d5@4 a4@4]             [bb4@4 g4@4]            [c#5@4 e5@4]            [e5@7 ~]

    [f5@8]
  >`)
    .s("gm_violin").attack(0.45).release(1.1).vib(4.8).vibmod(0.12).late(perlin.range(0.008, 0.03).slow(4))
    .velocity(signal(t => (0.18 + gonfiore(t) * 0.50) * frase(t))).lpf(signal(t => 1300 + gonfiore(t) * 1100))
    .hpf(240).pan(0.42).room(1.5).gain(signal(t => 0.15 + gonfiore(t) * 0.28)),

  note(`<
    [~]                     [~]                     [~]                     [~]
    [~]                     [~]                     [~]                     [~]
    [~@4 d5@2 c5@2]         [~]                     [~@4 e5@2 f5@2]         [~]
    [~]                     [~]                     [~@4 b4@2 d5@2]         [c#5@4 ~@4]

    [d5@3 c5 bb4@2 g4@2]    [bb4@4 g4@4]            [eb5@3 d5 c5@2 g4@2]    [a4@4 f#4@3 ~]
    [g4@4 bb4@4]            [c5@3 bb4 ab4@4]        [ab4@4 f4@4]            [g4@4 e4@3 ~]

    [~]                     [f5@4 d5@4]             [~]                     [g5@4 e5@3 ~]
    [~]                     [eb5@4 bb4@4]           [~]                     [c#5@4 e5@3 ~]
    [~]                     [e5@4 g5@4]             [~]                     [a5@4 f5@3 ~]
    [~]                     [eb5@4 bb4@4]           [~]                     [c#5@4 e5@3 ~]

    [d5@4 a4@4]             [bb4@4 g4@4]            [g5@4 e5@4]             [g5@4 e5@3 ~]
    [f5@4 d5@4]             [g5@4 e5@4]             [a5@4 g5@4]             [g5@7 ~]

    [bb4@8]
  >`)
    .s("gm_oboe").attack(0.28).release(0.95).vib(4.6).vibmod(0.11).late(perlin.range(0.015, 0.035).slow(2.5))
    .velocity(signal(t => (0.26 + gonfiore(t) * 0.48) * frase(t))).lpf(2300)
    .hpf(260).pan(0.56).room(1.4).gain(signal(t => 0.16 + gonfiore(t) * 0.24)),

  note(`<
    [d3,e3,f3,a3]           [c3,e3,g3,a3]           [bb2,d3,f3,a3]          [[a2,c#3,g3,bb3]@7 ~]
    [d3,f3,a3,c4]           [b2,d3,f3,g#3]          [a2,d3,e3,g3]           [[d3,f#3,c4,eb4]@7 ~]
    [g2,bb2,d3,f3,a3]       [c3,e3,bb3,db4]         [f2,a2,c#3,e3]          [[eb2,g2,bb2,d3]@7 ~]
    [e2,g2,bb2,d3]          [a2,c#3,g3,bb3]         [bb2,d3,f3,g#3]         [[a2,c#3,e3,g3]@7 ~]

    [g2,bb2,d3,f3]          [eb2,g2,bb2,f3]         [c3,eb3,g3,d4]          [[d3,f#3,c4,eb4]@7 ~]
    [g2,bb2,d3,f3]          [f2,ab2,c3,eb3]         [db2,f2,ab2,c3]         [[a2,c#3,g3,bb3]@7 ~]

    [d3,e3,f3,a3]           [bb2,d3,f3,a3]          [g2,bb2,d3,f3,a3]       [[a2,c#3,g3,bb3]@7 ~]
    [bb2,d3,f3,a3]          [eb2,g2,bb2,d3]         [e2,g2,bb2,d3]          [[a2,c#3,g3,bb3]@7 ~]
    [d3,f3,a3,c4]           [c3,e3,g3,a3]           [bb2,d3,f3,a3]          [[f2,a2,c3,e3]@7 ~]
    [g2,bb2,d3,f3,a3]       [eb2,g2,bb2,d3]         [e2,g2,bb2,d3]          [[a2,c#3,g3,bb3]@7 ~]

    [d3,e3,f3,a3]           [g2,bb2,d3,f3]          [e2,g2,bb2,d3]          [[a2,c#3,g3,bb3]@7 ~]
    [bb2,d3,f3,a3]          [g2,bb2,d3,e3]          [a2,c#3,e3,g3,a3]       [[a2,c#3,e3,g3,a3]@7 ~]

    [d3,f3,g3,a3,d4]
  >`)
    .s("gm_string_ensemble_1").attack(0.75).release(1.6).lpf(signal(t => 680 + respiro(t) * 1150))
    .hpf(180).velocity(signal(t => (0.22 + gonfiore(t) * 0.56) * frase(t))).pan(0.5).room(1.7)
    .gain(signal(t => 0.20 + gonfiore(t) * 0.34)),

  note(`<
    [a4]     [a4]     [a4]     [bb4@7 ~]
    [a4]     [g#4]    [a4]     [eb5@7 ~]
    [d5]     [db5]    [c#5]    [d5@7 ~]
    [bb4]    [bb4]    [b4]     [a4@7 ~]

    [d5]     [bb4]    [g4]     [f#4@7 ~]
    [d5]     [c5]     [db5]    [c#5@7 ~]

    [a4]     [f4]     [d4]     [e4@7 ~]
    [d4]     [eb4]    [bb4]    [c#4@7 ~]
    [a4]     [g4]     [f4]     [e4@7 ~]
    [d4]     [eb4]    [bb4]    [c#4@7 ~]

    [a4]     [g4]     [bb4]    [c#5@7 ~]
    [f4]     [g4]     [g4]     [g4@7 ~]

    [bb4]
  >`)
    .s("gm_tremolo_strings").attack(0.85).release(1.4).lpf(signal(t => 1200 + gonfiore(t) * 650))
    .hpf(300).velocity(signal(t => (0.12 + gonfiore(t) * 0.46) * frase(t))).pan(0.62).room(1.7)
    .gain(signal(t => 0.09 + gonfiore(t) * 0.16)),

  note(`<
    [~]             [~]             [~]             [~]
    [~]             [~]             [~]             [~]
    [g3@6 bb3@2]    [c4@8]          [f3@6 c#4@2]    [eb3@7 ~]
    [~]             [~]             [~]             [~]

    [g3@6 d3@2]     [eb3@8]         [c3@6 g3@2]     [d3@5 eb3@2 ~]
    [g3@8]          [f3@6 c4@2]     [db3@8]         [a3@5 g3@2 ~]

    [d4@6 a3@2]     [bb3@8]         [g3@6 d4@2]     [c#4@5 bb3@2 ~]
    [f3@6 d4@2]     [eb3@6 bb3@2]   [e3@6 bb3@2]    [a3@5 g3@2 ~]
    [d4@6 c4@2]     [c4@8]          [bb3@6 d4@2]    [c4@5 a3@2 ~]
    [g3@6 d4@2]     [eb3@6 bb3@2]   [e3@6 bb3@2]    [a3@5 g3@2 ~]

    [d4@6 a3@2]     [g3@6 d4@2]     [e3@6 bb3@2]    [a3@5 g3@2 ~]
    [bb3@6 d4@2]    [g3@6 bb3@2]    [a3@4 c#4@2 e4@2] [e4@7 ~]

    [d4@8]
  >`)
    .s("gm_french_horn").attack(0.48).release(1.4).lpf(signal(t => 660 + climax(t) * 1350))
    .hpf(130).velocity(signal(t => (0.20 + climax(t) * 0.62) * frase(t))).pan(0.36).room(1.5)
    .gain(signal(t => 0.20 + climax(t) * 0.34)),

  note(`<
    [~]             [~]             [~]             [~]
    [~]             [~]             [~]             [~]
    [~]             [~]             [~]             [~]
    [~]             [~]             [~]             [~]

    [~]             [~]             [~]             [~]
    [~]             [~]             [~]             [~]

    [d2,a2]         [bb1,f2]        [g1,d2]         [[a1,e2]@7 ~]
    [bb1,f2]        [eb1,bb1]       [e1,bb1]        [[a1,e2]@7 ~]
    [d2,a2]         [c2,g2]         [bb1,f2]        [[f1,c2]@7 ~]
    [g1,d2]         [eb1,bb1]       [e1,bb1]        [[a1,e2]@7 ~]

    [d2,a2]         [g1,d2]         [e1,bb1]        [[a1,e2]@7 ~]
    [bb1,f2]        [g1,d2]         [a1,e2,g2]      [[a1,e2,g2]@7 ~]

    [d2,a2,d3]
  >`)
    .s("gm_trombone").attack(0.52).release(1.5).lpf(signal(t => 480 + climax(t) * 850))
    .velocity(signal(t => (0.22 + climax(t) * 0.66) * frase(t))).pan(0.64).room(1.3)
    .gain(signal(t => 0.24 + climax(t) * 0.38)),

  note(`<
    [~]                 [~]                 [~]                 [~]
    [~]                 [~]                 [~]                 [~]
    [~]                 [~]                 [~]                 [~]
    [~]                 [~]                 [~]                 [~]

    [g3,bb3,d4]         [eb3,g3,bb3]        [c4,eb4,g4]         [[d4,f#4,c5]@7 ~]
    [g3,bb3,d4]         [f3,ab3,c4]         [db4,f4,ab4]        [[a3,c#4,g4]@7 ~]

    [d4,f4,a4]          [bb3,d4,f4]         [g4,bb4,d5]         [[a4,c#5,e5]@7 ~]
    [bb4,d5,f5]         [eb4,g4,bb4]        [e4,g4,bb4]         [[a3,c#4,g4]@7 ~]
    [d4,f4,a4]          [c4,e4,g4]          [bb3,d4,f4]         [[f4,a4,c5]@7 ~]
    [g4,bb4,d5]         [eb4,g4,bb4]        [e4,g4,bb4]         [[a3,c#4,g4]@7 ~]

    [d4,f4,a4]          [g3,bb3,d4]         [e4,g4,bb4]         [[a3,c#4,g4]@7 ~]
    [bb3,d4,f4,a4]      [g3,bb3,d4,e4]      [a3,c#4,e4,g4]      [[a3,c#4,e4,g4]@7 ~]

    [d4,f4,g4,a4,d5]
  >`)
    .s("gm_choir_aahs").attack(1.0).release(1.8).lpf(signal(t => 680 + climax(t) * 1150))
    .hpf(260).velocity(signal(t => (0.16 + climax(t) * 0.56) * frase(t))).pan(0.5).room(2.0)
    .gain(signal(t => 0.16 + climax(t) * 0.26)),

  note(`<
    [d4 a4 f4 e4]               [~]               [bb3 f4 d4 a4]    [~]
    [d4 a4 c5 f4]               [~]               [a3 e4 g4 d4]     [~]
    [~]                         [~]               [~]               [eb4 bb4 g4 ~]
    [~]                         [~]               [~]               [a3 e4 g4 ~]

    [g3 d4 bb4 f4]              [eb3 bb3 g4 f4]   [c4 g4 eb5 d5]    [d4 a4 f#4 ~]
    [g3 d4 bb4 f4]              [f3 c4 ab4 eb4]   [db3 ab3 f4 c4]   [a3 e4 g4 ~]

    [~]                         [~]               [~]               [~]
    [~]                         [~]               [~]               [~]
    [~]                         [~]               [~]               [~]
    [~]                         [~]               [~]               [~]

    [d4 a4 f4 e4]               [g3 d4 bb4 f4]    [e3 bb3 g4 d4]    [a3 e4 g4 ~]
    [bb3 f4 d4 a4]              [g3 d4 bb4 e4]    [a3 c#4 e4 g4 a4 c#5 e5 g5] [a3 c#4 e4 g4 a4 c#5 e5 ~]

    [d4 f4 g4 a4 d5@4]
  >`)
    .s("gm_orchestral_harp").velocity(perlin.range(0.24, 0.46).slow(3)).late(perlin.range(0.005, 0.02).slow(2))
    .lpf(2300).hpf(240).pan(0.24).room(1.5).gain(signal(t => 0.15 + gonfiore(t) * 0.20)),

  stack(
    note(`<
      [d3 ~ f3 a3]      [c3 ~ e3 a3]      [bb2 ~ f3 d3]     [a2 ~ g3 ~]
      [d3 ~ a3 f3]      [b2 ~ f3 d3]      [a2 ~ e3 c#3]     [d3 ~ a3 ~]
      [g2 ~ d3 bb3]     [c3 ~ g3 e3]      [f2 ~ c3 a3]      [eb2 ~ bb2 ~]
      [e2 ~ bb2 g3]     [a2 ~ e3 g3]      [bb2 ~ f3 d3]     [a2 ~ e3 ~]

      [g2 ~ d3 bb2]     [eb2 ~ bb2 g3]    [c3 ~ g3 eb3]     [d3 ~ a3 ~]
      [g2 ~ d3 bb2]     [f2 ~ c3 ab2]     [db2 ~ ab2 f3]    [a2 ~ e3 ~]

      [d3 ~ a3 f3]      [bb2 ~ f3 d3]     [g2 ~ d3 bb3]     [a2 ~ e3 ~]
      [bb2 ~ f3 d3]     [eb2 ~ bb2 g3]    [e2 ~ bb2 g3]     [a2 ~ e3 ~]
      [d3 ~ a3 f3]      [c3 ~ g3 e3]      [bb2 ~ f3 d3]     [f2 ~ c3 ~]
      [g2 ~ d3 bb3]     [eb2 ~ bb2 g3]    [e2 ~ bb2 g3]     [a2 ~ e3 ~]

      [d3 ~ a3 f3]      [g2 ~ d3 bb2]     [e2 ~ bb2 g2]     [a2 ~ e3 ~]
      [bb2 ~ f3 d3]     [g2 ~ d3 bb3]     [a2 c#3 e3 g3]    [a2 e3 g3 ~]

      [d2,a2,f3]
    >`)
      .s("gm_cello").attack(0.26).release(0.85).vib(4.2).vibmod(0.1).late(perlin.range(0, 0.02).slow(2.5))
      .velocity(signal(t => (0.28 + gonfiore(t) * 0.60) * frase(t))).lpf(signal(t => 1150 + gonfiore(t) * 650))
      .pan(0.66).room(1.2).gain(signal(t => 0.25 + gonfiore(t) * 0.44)),

    note(`<
      d3     c3     bb2    [a2@7 ~]
      d3     b2     a2     [d3@7 ~]
      g2     c3     f2     [eb2@7 ~]
      e2     a2     bb2    [a2@7 ~]

      g2     eb2    c3     [d3@7 ~]
      g2     f2     db2    [a2@7 ~]

      d3     bb2    g2     [a2@7 ~]
      bb2    eb2    e2     [a2@7 ~]
      d3     c3     bb2    [f2@7 ~]
      g2     eb2    e2     [a2@7 ~]

      d3     g2     e2     [a2@7 ~]
      bb2    g2     a2     [a2@7 ~]

      d2
    >`)
      .s("gm_bassoon").attack(0.38).release(0.95).lpf(980).pan(0.55).room(1.1)
      .velocity(signal(t => (0.20 + gonfiore(t) * 0.62) * frase(t)))
      .gain(signal(t => 0.17 + gonfiore(t) * 0.35))
  ),

  stack(
    note(`<
      d2     c2     bb1    [a1@7 ~]
      d2     b1     a1     [d2@7 ~]
      g1     c2     f1     [eb1@7 ~]
      e1     a1     bb1    [a1@7 ~]

      g1     eb1    c2     [d2@7 ~]
      g1     f1     db1    [a1@7 ~]

      d2     bb1    g1     [a1@7 ~]
      bb1    eb1    e1     [a1@7 ~]
      d2     c2     bb1    [f1@7 ~]
      g1     eb1    e1     [a1@7 ~]

      d2     g1     e1     [a1@7 ~]
      bb1    g1     a1     [a1@7 ~]

      d1
    >`)
      .s("gm_contrabass").attack(0.42).release(1.3).lpf(440).pan(0.5).room(0.8)
      .velocity(signal(t => (0.30 + gonfiore(t) * 0.64) * frase(t)))
      .gain(signal(t => 0.30 + gonfiore(t) * 0.52)),

    note(`<
      [d2 ~ ~ a2]       [c2 ~ ~ g2]       [bb1 ~ ~ f2]      [a1 ~ ~ ~]
      [d2 ~ ~ a2]       [b1 ~ ~ f2]       [a1 ~ ~ e2]       [d2 ~ ~ ~]
      [g1 ~ ~ d2]       [c2 ~ ~ g2]       [f1 ~ ~ c2]       [eb1 ~ ~ ~]
      [e1 ~ ~ bb1]      [a1 ~ ~ e2]       [bb1 ~ ~ f2]      [a1 ~ ~ ~]

      [g1 ~ ~ d2]       [eb1 ~ ~ bb1]     [c2 ~ ~ g2]       [d2 ~ ~ ~]
      [g1 ~ ~ d2]       [f1 ~ ~ c2]       [db1 ~ ~ ab1]     [a1 ~ ~ ~]

      [~]               [~]               [~]               [~]
      [~]               [~]               [~]               [~]
      [~]               [~]               [~]               [~]
      [~]               [~]               [~]               [~]

      [d2 ~ a2 f2]      [g1 ~ d2 bb1]     [e1 ~ bb1 g1]     [a1 ~ e2 ~]
      [bb1 ~ f2 d2]     [g1 ~ d2 bb1]     [a1 e2 g2 c#3]    [a1 e2 g2 ~]

      [d1 ~ ~ ~]
    >`)
      .s("gm_pizzicato_strings").velocity(perlin.range(0.22, 0.40).slow(3)).late(rand.range(0, 0.015))
      .lpf(820).pan(0.38).room(1.0).gain(signal(t => 0.15 + gonfiore(t) * 0.23))
  ),

  note(`<
    [~]                         [~]                         [~]                         [~]
    [~]                         [~]                         [~]                         [~]
    [~]                         [~]                         [~]                         [~]
    [~@6 g4@2]                  [~@6 e4@2]                  [~@6 f4@2]                  [~@4 e4@2 ~@2]

    [~@4 d5@2 f4@2]             [~@4 bb4@2 g4@2]            [~@4 g4@2 d5@2]             [~@4 c5@2 ~@2]
    [~@4 d5@2 bb4@2]            [~@4 c5@2 eb5@2]            [~@4 ab4@2 c5@2]            [~@4 e4@2 g4 ~]

    [a4 ~ f4 d5]                [f4 ~ d5 a4]                [d5 ~ bb4 f4]               [e4 ~ c#5 ~]
    [f4 ~ a4 d5]                [g4 ~ bb4 d5]               [g4 ~ bb4 e5]               [g4 ~ c#5 ~]
    [a4 ~ c5 f4]                [g4 ~ c5 e4]                [f4 ~ d5 a4]                [a4 ~ c5 ~]
    [d5 a4 f4 d5 a4 bb4 g4 d5]  [eb5 bb4 g4 d5 bb4 g4 eb5 d5] [e5 bb4 g4 d5 bb4 g4 e5 d5] [e5 c#5 g4 bb4 a4 g4 ~@2]

    [f5 d5 a4 e4 f4 a4 d5 e5]   [d5 bb4 g4 f4 d4 g4 bb4 d5] [d5 bb4 g4 e4 g4 bb4 d5 e5] [e5 c#5 a4 g4 e4 g4 ~@2]
    [f5 d5 bb4 a4 f4 a4 bb4 d5] [g5 e5 d5 bb4 g4 bb4 d5 e5] [a5 g5 e5 c#5 a4 c#5 e5 g5] [a4 c#5 e5 g5 a5 g5 e5 ~]

    [d5,g5,a5]
  >`)
    .s("sine").attack(0.05).release(1.0).fm(signal(t => 0.35 + digitale(t) * 1.0)).fmh(2)
    .lpf(signal(t => 1400 + digitale(t) * 1200)).hpf(350).delay(0.36).delaytime(0.375).delayfeedback(0.38)
    .pan(sine.range(0.25, 0.75).slow(6)).room(1.8).gain(signal(t => 0.03 + digitale(t) * 0.085)),

  note(`<
    [~]            [~]            [~]            [~]
    [~]            [~]            [~]            [~]
    [~]            [~]            [~]            [~]
    [~]            [~]            [~]            [~]

    [~]            [~]            [~]            [~]
    [~]            [~]            [~]            [~]

    d2             bb1            g1             [a1@7 ~]
    bb1            eb1            e1             [a1@7 ~]
    d2             c2             bb1            [f1@7 ~]
    [g1@6 d2@2]    [eb1@6 bb1@2]  [e1@6 bb1@2]   [a1@7 ~]

    [d2@6 a1@2]    [g1@6 d2@2]    [e1@6 bb1@2]   [a1@7 ~]
    [bb1@6 f2@2]   [g1@6 d2@2]    [a1@8]         [a1@7 ~]

    [d1@8]
  >`)
    .s("sine").attack(0.3).release(1.3).lpf(170).pan(0.5).room(0.2)
    .gain(signal(t => tecno(t) * 0.22)),

  note(`<
    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]

    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]

    [d2 d2 a2 d2 f2 d2 a2 d2]       [bb1 bb1 f2 bb1 d2 bb1 f2 bb1]  [g1 g1 d2 g1 bb1 g1 d2 g1]      [a1 a1 e2 a1 g2 e2 c#2 ~]
    [bb1 bb1 f2 bb1 d2 bb1 f2 bb1]  [eb1 eb1 bb1 eb1 g1 eb1 bb1 eb1] [e1 e1 bb1 e1 g1 e1 bb1 e1]    [a1 a1 e2 a1 g2 e2 c#2 ~]
    [d2 d2 a2 d2 c3 a2 f2 d2]       [c2 c2 g2 c2 a2 g2 e2 c2]       [bb1 bb1 f2 bb1 a2 f2 d2 bb1]   [f1 f1 c2 f1 e2 c2 a1 ~]
    [g1 g1 d2 g1 f2 d2 bb1 g1]      [eb1 eb1 bb1 eb1 d2 bb1 g1 eb1] [e1 e1 bb1 e1 d2 bb1 g1 e1]     [a1 a1 e2 a1 g2 e2 c#2 ~]

    [d2 d2 a2 d2 f2 a2 d3 a2]       [g1 g1 d2 g1 bb1 d2 g2 d2]      [e1 e1 bb1 e1 g1 bb1 d2 bb1]    [a1 a1 e2 a1 g2 e2 c#2 ~]
    [bb1 bb1 f2 bb1 d2 f2 a2 f2]    [g1 g1 d2 g1 bb1 d2 e2 d2]      [a1 a1 e2 a1 g2 a2 c#3 g2]      [a1 a1 c#2 e2 g2 e2 a2 ~]

    [d1,d2]
  >`)
    .s("sawtooth").attack(0.01).release(0.24).lpq(4.5).hpf(90)
    .lpf(signal(t => 340 + tecno(t) * 1150 + Math.abs(Math.sin(t * Math.PI * 1.5)) * 320))
    .delay(0.22).delaytime(0.25).delayfeedback(0.28).pan(0.45).room(0.75)
    .gain(signal(t => tecno(t) * 0.13)),

  note(`<
    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]

    [~]                             [~]                             [~]                             [~]
    [~]                             [~]                             [~]                             [~]

    [d4 a3 f4 d4 e4 a3 f4 a3]       [bb3 f4 d4 bb3 a3 f4 d4 f4]     [g3 d4 bb3 g3 f4 d4 bb3 d4]     [a3 e4 c#4 a3 g4 e4 ~@2]
    [bb3 f4 d4 bb3 a3 f4 d4 f4]     [eb3 bb3 g4 eb3 d4 bb3 g4 bb3]  [e3 bb3 g4 e3 d4 bb3 g4 bb3]    [a3 e4 c#4 a3 g4 e4 ~@2]
    [d4 a3 f4 c4 a3 f4 d4 f4]       [c4 g3 e4 a3 g3 e4 c4 e4]       [bb3 f4 d4 a3 f4 d4 bb3 d4]     [f3 c4 a3 e4 c4 a3 ~@2]
    [g3 bb3 d4 f4 a4 f4 d4 bb3]     [eb3 g3 bb3 d4 g4 d4 bb3 g3]    [e3 g3 bb3 d4 g4 d4 bb3 g3]     [a3 c#4 e4 g4 a4 g4 ~@2]

    [d3 f3 a3 e4 f4 e4 a3 f3]       [g3 bb3 d4 f4 g4 f4 d4 bb3]     [e3 g3 bb3 d4 e4 d4 bb3 g3]     [a3 c#4 e4 g4 a4 g4 ~@2]
    [bb2 d3 f3 a3 d4 a3 f3 d3]      [g3 bb3 d4 e4 g4 e4 d4 bb3]     [a3 c#4 e4 g4 a4 g4 e4 c#4]     [a3 c#4 e4 g4 a4 c#5 e5 ~]

    [d3,f3,g3,a3,d4]
  >`)
    .s("triangle").attack(0.015).release(0.32).fm(signal(t => 0.4 + tecno(t) * 0.85)).fmh(2)
    .lpf(signal(t => 950 + tecno(t) * 1250)).lpq(2.8).hpf(280).delay(0.38).delaytime(0.375).delayfeedback(0.38)
    .pan(sine.range(0.24, 0.76).slow(4)).room(1.4).gain(signal(t => tecno(t) * 0.095)),

  note(`<
    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]

    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]

    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]
    [~]                                                       [~]                                                       [~]                                                       [~]

    [d2 d3 a2 f2 d2 e2 f2 d3 d2 a2 f2 d3 e2 f2 a2 d3]         [g1 g2 d2 bb1 g1 a1 bb1 g2 g1 d2 bb1 g2 a1 bb1 d2 g2]     [e1 e2 bb1 g1 e1 g1 bb1 e2 e1 bb1 g1 e2 d2 bb1 g1 e2]     [a1 a2 g2 e2 c#2 e2 g2 a2 a1 g2 e2 c#2 e2 g2 ~@2]
    [bb1 bb2 f2 d2 bb1 d2 f2 bb2 a2 f2 d2 bb1 f2 a2 bb2 d3]   [g1 g2 d2 bb1 g1 bb1 d2 g2 e2 d2 bb1 g1 bb1 d2 e2 g2]     [a1 a2 c#3 e3 g3 e3 c#3 a2 a1 e2 g2 c#3 e3 c#3 g2 e2]     [a1 a2 c#3 e3 g3 e3 c#3 a2 a1 c#3 e3 g3 a3 g3 ~@2]

    [d2,d3]
  >`)
    .s("sawtooth").attack(0.008).release(0.18).lpq(9.2).hpf(110)
    .lpf(signal(t => 300 + acido(t) * 1900 + Math.abs(Math.sin(t * Math.PI * 3)) * 1050))
    .delay(0.28).delaytime(0.25).delayfeedback(0.34).pan(sine.range(0.28, 0.56).slow(2)).room(1.0)
    .gain(signal(t => acido(t) * 0.16)),

  note(`<
    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]

    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]

    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]
    [~]                                                                   [~]                                                                   [~]                                                                   [~]

    [[d3,a3] [d3,a3] [d3,a3] [f3,a3] [d3,a3] [d3,a3] [e3,a3] [f3,a3]]     [[g2,d3] [g2,d3] [g2,d3] [bb2,d3] [g2,d3] [g2,d3] [a2,d3] [bb2,d3]]   [[e2,bb2] [e2,bb2] [e2,bb2] [g2,bb2] [e2,bb2] [e2,bb2] [g2,d3] [bb2,d3]] [[a2,e3] [a2,e3] [g2,e3] [a2,e3] [c#3,e3] [a2,e3] [g2,c#3] ~]
    [[bb2,f3] [bb2,f3] [bb2,f3] [d3,f3] [bb2,f3] [bb2,f3] [a2,f3] [d3,f3]] [[g2,d3] [g2,d3] [g2,d3] [bb2,d3] [g2,d3] [g2,d3] [bb2,e3] [d3,e3]]  [[a2,e3] [a2,e3] [c#3,g3] [a2,e3] [e3,g3] [c#3,g3] [a2,e3] [g2,e3]]      [[a2,e3] [a2,e3] [c#3,g3] [e3,a3] [g3,c#4] [e3,a3] [g3,c#4] ~]

    [d3,g3,a3,bb3,d4]
  >`)
    .s("square").attack(0.008).release(0.20).fm(0.6).fmh(1).lpq(2.8).hpf(240)
    .lpf(signal(t => 1150 + acido(t) * 1450)).delay(0.20).delaytime(0.25).delayfeedback(0.25)
    .pan(0.68).room(0.95).gain(signal(t => acido(t) * 0.10))
).spectrum()