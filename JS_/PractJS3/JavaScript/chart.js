const W = 820, H = 440;
const margin = { top: 40, right: 40, bottom: 100, left: 70 };
const innerW = W - margin.left - margin.right;
const innerH = H - margin.top - margin.bottom;

const numericFields = new Set(["number", "year", "TDP"]);
const perfOrder = { "Малая": 1, "Средняя": 2, "Большая": 3 };

const fieldLabels = {
    name: "Название",
    type: "Тип",
    architecture: "Архитектура",
    performance: "Производительность",
    year: "Год выпуска",
    TDP: "TDP (W)"
};

const colorScale = d3.scaleOrdinal(d3.schemeTableau10);

let svgEl, gEl, tooltipEl;

function getVal(d, field) {
    const raw = (d[field] || "").trim();
    if (field === "number" || field === "year" || field === "TDP") return +raw;
    if (field === "performance") return perfOrder[raw] || 0;
    return raw;
}

function showTooltip(event, d) {
    tooltipEl.style.opacity = "1";
    tooltipEl.innerHTML =
        `<b>${d.name.trim()}</b><br>` +
        `Тип: ${d.type.trim()}<br>` +
        `Архитектура: ${d.architecture.trim()}<br>` +
        `Производительность: ${d.performance.trim()}<br>` +
        `Год: ${d.year.trim()}<br>` +
        `TDP: ${d.TDP.trim()} W`;
    moveTooltip(event);
}

function moveTooltip(event) {
    tooltipEl.style.left = (event.clientX + 14) + "px";
    tooltipEl.style.top  = (event.clientY - 10) + "px";
}

function hideTooltip() {
    tooltipEl.style.opacity = "0";
}

function updateYAxisOptions() {
    const xField  = document.getElementById("xAxis").value;
    const ySelect = document.getElementById("yAxis");
    const current = ySelect.value;

    ySelect.innerHTML = "";

    [
        { value: "TDP",  label: "TDP (W)"     },
        { value: "year", label: "Год выпуска" }
    ]
        .filter(o => o.value !== xField)
        .forEach(o => {
            const opt = document.createElement("option");
            opt.value = o.value;
            opt.textContent = o.label;
            ySelect.appendChild(opt);
        });

    if ([...ySelect.options].find(o => o.value === current)) {
        ySelect.value = current;
    }
}

function drawChart() {
    gEl.selectAll("*").remove();

    const chartType = document.getElementById("chartType").value;
    const xField    = document.getElementById("xAxis").value;
    const yField    = document.getElementById("yAxis").value;

    const data = graphics.map(d => ({
        ...d,
        xVal: getVal(d, xField),
        yVal: getVal(d, yField)
    }));

    if (chartType === "line" || chartType === "bar") {
        data.sort((a, b) =>
            typeof a.xVal === "number"
                ? a.xVal - b.xVal
                : String(a.xVal).localeCompare(String(b.xVal))
        );
    }

    const xIsNum = numericFields.has(xField) || xField === "performance";

    let xScale;
    if (xIsNum) {
        xScale = d3.scaleLinear()
            .domain(d3.extent(data, d => d.xVal)).nice()
            .range([0, innerW]);
    } else {
        xScale = d3.scaleBand()
            .domain(data.map(d => d.xVal))
            .range([0, innerW])
            .padding(0.25);
    }

    let yScale;
    if (yField === "year") {
        yScale = d3.scaleLinear()
            .domain([2020, 2030])
            .range([innerH, 0]);
    } else {
        yScale = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.yVal) * 1.1]).nice()
            .range([innerH, 0]);
    }

    gEl.append("g").attr("class", "chart-grid")
        .call(d3.axisLeft(yScale).tickSize(-innerW).tickFormat(""));

    const xAxisG = gEl.append("g").attr("class", "chart-axis")
        .attr("transform", `translate(0,${innerH})`)
        .call(xIsNum
            ? d3.axisBottom(xScale).tickFormat(d3.format("d"))
            : d3.axisBottom(xScale));

    xAxisG.selectAll("text")
        .attr("transform", "rotate(-35)")
        .style("text-anchor", "end")
        .attr("dy", "0.4em")
        .attr("dx", "-0.5em");

    const yAxis = yField === "year"
        ? d3.axisLeft(yScale).tickFormat(d3.format("d")).ticks(10)
        : d3.axisLeft(yScale);

    gEl.append("g").attr("class", "chart-axis").call(yAxis);

    gEl.append("text").attr("class", "chart-axis-label")
        .attr("x", innerW / 2)
        .attr("y", innerH + 88)
        .attr("text-anchor", "middle")
        .text(fieldLabels[xField]);

    gEl.append("text").attr("class", "chart-axis-label")
        .attr("transform", "rotate(-90)")
        .attr("x", -innerH / 2)
        .attr("y", -55)
        .attr("text-anchor", "middle")
        .text(fieldLabels[yField]);

    const xPos = d => xIsNum
        ? xScale(d.xVal)
        : xScale(d.xVal) + xScale.bandwidth() / 2;

    if (chartType === "bar") {
        const bw = xIsNum
            ? Math.max(8, innerW / data.length - 4)
            : xScale.bandwidth();

        gEl.selectAll(".chart-bar")
            .data(data).enter()
            .append("rect").attr("class", "chart-bar")
            .attr("x", d => xIsNum ? xScale(d.xVal) - bw / 2 : xScale(d.xVal))
            .attr("y", innerH)
            .attr("width", bw)
            .attr("height", 0)
            .attr("fill", (_, i) => colorScale(i))
            .attr("rx", 3)
            .on("mousemove", (event, d) => { showTooltip(event, d); moveTooltip(event); })
            .on("mouseleave", hideTooltip)
            .transition().duration(600).ease(d3.easeCubicOut)
            .attr("y", d => yScale(d.yVal))
            .attr("height", d => innerH - yScale(d.yVal));

    } else if (chartType === "scatter") {
        gEl.selectAll(".chart-dot")
            .data(data).enter()
            .append("circle").attr("class", "chart-dot")
            .attr("cx", xPos)
            .attr("cy", innerH)
            .attr("r", 0)
            .attr("fill", (_, i) => colorScale(i))
            .attr("opacity", 0.85)
            .on("mousemove", (event, d) => { showTooltip(event, d); moveTooltip(event); })
            .on("mouseleave", hideTooltip)
            .transition().duration(500).ease(d3.easeBackOut)
            .attr("cy", d => yScale(d.yVal))
            .attr("r", 8);

    } else if (chartType === "line") {
        const line = d3.line()
            .x(xPos)
            .y(d => yScale(d.yVal))
            .curve(d3.curveMonotoneX);

        const path = gEl.append("path")
            .datum(data)
            .attr("class", "chart-line")
            .attr("d", line);

        const totalLen = path.node().getTotalLength();
        path.attr("stroke-dasharray", totalLen)
            .attr("stroke-dashoffset", totalLen)
            .transition().duration(800).ease(d3.easeLinear)
            .attr("stroke-dashoffset", 0);

        gEl.selectAll(".chart-dot")
            .data(data).enter()
            .append("circle").attr("class", "chart-dot")
            .attr("cx", xPos)
            .attr("cy", innerH)
            .attr("r", 5)
            .attr("fill", "#2196f3")
            .attr("stroke", "#fff")
            .attr("stroke-width", 2)
            .on("mousemove", (event, d) => { showTooltip(event, d); moveTooltip(event); })
            .on("mouseleave", hideTooltip)
            .transition().delay(800).duration(300)
            .attr("cy", d => yScale(d.yVal));
    }
}

function initChart() {
    svgEl = d3.select("#chart-svg")
        .attr("width", W)
        .attr("height", H);

    gEl = svgEl.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    tooltipEl = document.getElementById("chart-tooltip");

    document.getElementById("chartType").addEventListener("change", drawChart);
    document.getElementById("xAxis").addEventListener("change", () => {
        updateYAxisOptions();
        drawChart();
    });
    document.getElementById("yAxis").addEventListener("change", drawChart);

    updateYAxisOptions();
    drawChart();
}
