document.addEventListener("DOMContentLoaded", () => {
  const plotConfig = { responsive: true, displayModeBar: false };

  const layoutBase = {
    margin: { t: 24, r: 20, b: 44, l: 50 },
    paper_bgcolor: "#ffffff",
    plot_bgcolor: "#ffffff",
    font: { family: "Inter, system-ui, sans-serif", size: 12, color: "#475569" },
    xaxis: { gridcolor: "#f1f5f9", zerolinecolor: "#cbd5e1" },
    yaxis: { gridcolor: "#f1f5f9", zerolinecolor: "#cbd5e1" }
  };

  // =========================================================================
  // CAPÍTULO 1: Iteração Discreta (Quiz + Série Temporal)
  // =========================================================================
  const plotCap1 = document.getElementById("plot-cap1");
  const quizButtons = document.querySelectorAll(".quiz-btn");
  const quizFeedback = document.getElementById("quiz-feedback");

  if (quizButtons.length > 0 && quizFeedback) {
    quizButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        quizButtons.forEach((b) => b.classList.remove("correct", "wrong"));
        const isCorrect = btn.dataset.correct === "true";

        if (isCorrect) {
          btn.classList.add("correct");
          quizFeedback.textContent =
            "Correto! Como o fator 0,8 é menor que 1, a cada etapa a quantidade é reduzida em 20%, aproximando-se de zero.";
          quizFeedback.style.color = "#065f46";
        } else {
          btn.classList.add("wrong");
          quizFeedback.textContent =
            "Ainda não. Multiplique 64 novamente por 0,8 para encontrar x₃.";
          quizFeedback.style.color = "#9f1239";
        }
      });
    });
  }

  if (plotCap1 && typeof Plotly !== "undefined") {
    const nVals = Array.from({ length: 16 }, (_, i) => i);
    const xVals = nVals.map((n) => 100 * Math.pow(0.8, n));

    Plotly.newPlot(
      plotCap1,
      [
        {
          x: nVals,
          y: xVals,
          type: "scatter",
          mode: "lines+markers",
          name: "xₙ = 100 · (0,8)ⁿ",
          line: { color: "#2563eb", width: 2.5 },
          marker: { size: 7, color: "#2563eb" }
        }
      ],
      {
        ...layoutBase,
        xaxis: { ...layoutBase.xaxis, title: "Etapa (n)", dtick: 2 },
        yaxis: { ...layoutBase.yaxis, title: "Valor (xₙ)", range: [0, 108] }
      },
      plotConfig
    );
  }

  // =========================================================================
  // CAPÍTULO 2: O Mapa Logístico (Parábola + Reta Identidade)
  // =========================================================================
  const plotCap2 = document.getElementById("plot-cap2");
  const sliderR2 = document.getElementById("slider-r2");
  const valR2 = document.getElementById("val-r2");

  if (plotCap2 && sliderR2 && typeof Plotly !== "undefined") {
    const xs = Array.from({ length: 201 }, (_, i) => i / 200);

    const drawCap2 = (r) => {
      if (valR2) valR2.textContent = r.toFixed(2);
      const ys = xs.map((x) => r * x * (1 - x));

      Plotly.react(
        plotCap2,
        [
          {
            x: [0, 1],
            y: [0, 1],
            type: "scatter",
            mode: "lines",
            name: "y = x",
            line: { color: "#cbd5e1", width: 2, dash: "dot" }
          },
          {
            x: xs,
            y: ys,
            type: "scatter",
            mode: "lines",
            name: "f(x) = r·x·(1 - x)",
            line: { color: "#7c3aed", width: 3 }
          }
        ],
        {
          ...layoutBase,
          showlegend: true,
          legend: { orientation: "h", y: 1.12, x: 0 },
          xaxis: { ...layoutBase.xaxis, title: "x", range: [0, 1] },
          yaxis: { ...layoutBase.yaxis, title: "f(x)", range: [0, 1.05] }
        },
        plotConfig
      );
    };

    drawCap2(parseFloat(sliderR2.value));
    sliderR2.addEventListener("input", (e) => drawCap2(parseFloat(e.target.value)));
  }

  // =========================================================================
  // CAPÍTULO 3: Gráfico de Teia (Cobweb Plot)
  // =========================================================================
  const plotCap3 = document.getElementById("plot-cap3");
  const sliderR3 = document.getElementById("slider-r3");
  const sliderX0 = document.getElementById("slider-x0");
  const valR3 = document.getElementById("val-r3");
  const valX0 = document.getElementById("val-x0");

  if (plotCap3 && sliderR3 && sliderX0 && typeof Plotly !== "undefined") {
    const xs = Array.from({ length: 201 }, (_, i) => i / 200);

    const drawCobweb = () => {
      const r = parseFloat(sliderR3.value);
      const x0 = parseFloat(sliderX0.value);
      if (valR3) valR3.textContent = r.toFixed(2);
      if (valX0) valX0.textContent = x0.toFixed(2);

      const ys = xs.map((x) => r * x * (1 - x));
      const cobX = [x0];
      const cobY = [0];
      let curr = x0;

      for (let i = 0; i < 40; i++) {
        const next = r * curr * (1 - curr);
        cobX.push(curr, next);
        cobY.push(next, next);
        curr = next;
      }

      Plotly.react(
        plotCap3,
        [
          {
            x: [0, 1],
            y: [0, 1],
            type: "scatter",
            mode: "lines",
            name: "y = x",
            line: { color: "#94a3b8", width: 1.8, dash: "dash" }
          },
          {
            x: xs,
            y: ys,
            type: "scatter",
            mode: "lines",
            name: "f(x)",
            line: { color: "#1e293b", width: 2.5 }
          },
          {
            x: cobX,
            y: cobY,
            type: "scatter",
            mode: "lines",
            name: "Trajetória (Teia)",
            line: { color: "#2563eb", width: 1.6 }
          },
          {
            x: [x0],
            y: [0],
            type: "scatter",
            mode: "markers",
            name: "Início (x₀)",
            marker: { color: "#059669", size: 9 }
          }
        ],
        {
          ...layoutBase,
          showlegend: true,
          legend: { orientation: "h", y: 1.12, x: 0 },
          xaxis: { ...layoutBase.xaxis, title: "xₙ", range: [0, 1] },
          yaxis: { ...layoutBase.yaxis, title: "xₙ₊₁", range: [0, 1.05] }
        },
        plotConfig
      );
    };

    drawCobweb();
    sliderR3.addEventListener("input", drawCobweb);
    sliderX0.addEventListener("input", drawCobweb);
  }

  // =========================================================================
  // CAPÍTULO 4: Ciclos e Caos (Sensibilidade às Condições Iniciais)
  // =========================================================================
  const plotCap4 = document.getElementById("plot-cap4");
  const sliderR4 = document.getElementById("slider-r4");
  const valR4 = document.getElementById("val-r4");

  if (plotCap4 && sliderR4 && typeof Plotly !== "undefined") {
    const steps = 45;
    const nVals = Array.from({ length: steps + 1 }, (_, i) => i);

    const simulate = (r, initX) => {
      const arr = [initX];
      let curr = initX;
      for (let i = 0; i < steps; i++) {
        curr = r * curr * (1 - curr);
        arr.push(curr);
      }
      return arr;
    };

    const drawChaos = (r) => {
      if (valR4) valR4.textContent = r.toFixed(2);
      const trajA = simulate(r, 0.2);
      const trajB = simulate(r, 0.2001);

      Plotly.react(
        plotCap4,
        [
          {
            x: nVals,
            y: trajA,
            type: "scatter",
            mode: "lines+markers",
            name: "x₀ = 0,2000",
            line: { color: "#2563eb", width: 2 },
            marker: { size: 5 }
          },
          {
            x: nVals,
            y: trajB,
            type: "scatter",
            mode: "lines+markers",
            name: "x₀ = 0,2001",
            line: { color: "#e11d48", width: 2, dash: "dot" },
            marker: { size: 5 }
          }
        ],
        {
          ...layoutBase,
          showlegend: true,
          legend: { orientation: "h", y: 1.12, x: 0 },
          xaxis: { ...layoutBase.xaxis, title: "Iteração (n)" },
          yaxis: { ...layoutBase.yaxis, title: "População (xₙ)", range: [0, 1.05] }
        },
        plotConfig
      );
    };

    drawChaos(parseFloat(sliderR4.value));
    sliderR4.addEventListener("input", (e) => drawChaos(parseFloat(e.target.value)));
  }
});