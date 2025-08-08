const NODE_RADIUS = 22;
const VERTICAL_SPACING = 70;

function drawTree(svg, tree) {
  svg.innerHTML = "";
  if (!tree.root) return;

  const svgWidth = svg.clientWidth;
  const treeHeight = tree.root.height;
  const neededHeight = VERTICAL_SPACING * (treeHeight - 1) + NODE_RADIUS * 2 + 20;

  svg.setAttribute("viewBox", `0 0 ${svgWidth} ${neededHeight + 10}`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

  assignCoordinates(tree.root, svgWidth / 2, NODE_RADIUS + 10, svgWidth / 4);
  drawElements(svg, tree.root);
}

function assignCoordinates(node, x, y, offset) {
  if (!node) return;
  node.x = x;
  node.y = y;
  assignCoordinates(node.left, x - offset, y + VERTICAL_SPACING, offset / 2);
  assignCoordinates(node.right, x + offset, y + VERTICAL_SPACING, offset / 2);
}

function drawElements(svg, node) {
  if (!node) return;
  if (node.left) drawLine(svg, node, node.left);
  if (node.right) drawLine(svg, node, node.right);
  drawElements(svg, node.left);
  drawElements(svg, node.right);
  drawNodeElement(svg, node);
}

function drawNodeElement(svg, node) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.setAttribute("class", "node");
  group.setAttribute("id", `node-${node.value}`);

  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("class", "node-circle");
  circle.setAttribute("cx", node.x);
  circle.setAttribute("cy", node.y);
  circle.setAttribute("r", NODE_RADIUS);

  const valueText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  valueText.setAttribute("class", "value-text");
  valueText.setAttribute("x", node.x);
  valueText.setAttribute("y", node.y);
  valueText.textContent = node.value;

  const heightText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  heightText.setAttribute("class", "height-text");
  heightText.setAttribute("x", node.x);
  heightText.setAttribute("y", node.y + NODE_RADIUS + 12);
  heightText.textContent = `h=${node.height}`;

  group.append(circle, valueText, heightText);
  svg.appendChild(group);
}

function drawLine(svg, from, to) {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("class", "link");
  line.setAttribute("x1", from.x);
  line.setAttribute("y1", from.y);
  line.setAttribute("x2", to.x);
  line.setAttribute("y2", to.y);
  svg.prepend(line);
}

function createMiniTreeVis(sourceTree, highlightedPath = []) {
  const miniSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  miniSvg.setAttribute("class", "mini-tree-svg");

  if (!sourceTree.root) return miniSvg;

  const tree = sourceTree.clone();

  const svgWidth = 300;
  const nodeRadius = 6;
  const verticalSpacing = 30;
  const fontSize = "7px";

  const treeHeight = tree.root.height;
  const neededHeight = verticalSpacing * (treeHeight - 1) + nodeRadius * 2 + 10;
  miniSvg.setAttribute("viewBox", `0 0 ${svgWidth} ${neededHeight}`);
  miniSvg.setAttribute("preserveAspectRatio", "xMidYMid meet");

  function assignMiniCoordinates(node, x, y, offset) {
    if (!node) return;
    node.x = x;
    node.y = y;
    assignMiniCoordinates(node.left, x - offset, y + verticalSpacing, offset / 2);
    assignMiniCoordinates(node.right, x + offset, y + verticalSpacing, offset / 2);
  }

  assignMiniCoordinates(tree.root, svgWidth / 2, nodeRadius + 5, svgWidth / 4);

  function drawMiniElements(node) {
    if (!node) return;
    if (node.left) drawMiniLine(node, node.left);
    if (node.right) drawMiniLine(node, node.right);
    drawMiniElements(node.left);
    drawMiniElements(node.right);
    drawMiniNode(node);
  }

  function drawMiniLine(from, to) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("class", "mini-link");
    line.setAttribute("x1", from.x);
    line.setAttribute("y1", from.y);
    line.setAttribute("x2", to.x);
    line.setAttribute("y2", to.y);
    miniSvg.prepend(line);
  }

  const highlightedValues = new Set(highlightedPath.map((p) => p.value));

  function drawMiniNode(node) {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", "node");

    if (highlightedValues.has(node.value)) {
      group.classList.add("traversed");
    }

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("class", "node-circle");
    circle.setAttribute("cx", node.x);
    circle.setAttribute("cy", node.y);
    circle.setAttribute("r", nodeRadius);

    const valueText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    valueText.setAttribute("class", "value-text");
    valueText.setAttribute("x", node.x);
    valueText.setAttribute("y", node.y);
    valueText.style.fontSize = fontSize;
    valueText.textContent = node.value;

    group.append(circle, valueText);
    miniSvg.appendChild(group);
  }

  drawMiniElements(tree.root);
  return miniSvg;
}

export { drawTree, createMiniTreeVis };
