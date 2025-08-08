import { AVLTree } from "./avl.js";
import { drawTree, createMiniTreeVis } from "./ui.js";

const ANIMATION_DELAY = 400;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class AVLHandler {
  constructor(container) {
    this.svg = container.querySelector("#tree-svg");
    this.valueInput = container.querySelector("#node-value");
    this.detailsBtn = container.querySelector("#details-btn");
    this.deleteBtn = container.querySelector("#delete-btn");
    this.searchBtn = container.querySelector("#search-btn");
    this.resetBtn = container.querySelector("#reset-btn");
    this.modalBodyContent = document.getElementById("modal-body-content");
    this.detailsModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("detailsModal"));

    this.tree = new AVLTree();
    this.isAnimating = false;
    this.lastDetails = { values: [], action: "", baseTree: null };

    this.draw();
  }

  parseInput() {
    return this.valueInput.value
      .replace(/,/g, " ")
      .split(/\s+/)
      .filter((s) => s)
      .map((s) => parseInt(s, 10))
      .filter((n) => !isNaN(n));
  }

  highlightNode(node, className) {
    const el = this.svg.querySelector(`#node-${node.value}`);
    if (el) el.classList.add(className);
  }

  clearAllHighlights() {
    this.svg.querySelectorAll(".node.traversed, .node.highlighted").forEach((el) => {
      el.classList.remove("traversed", "highlighted");
    });
  }

  async animatePath(path, finalClassName) {
    this.clearAllHighlights();
    for (const node of path) {
      this.highlightNode(node, "traversed");
      await sleep(ANIMATION_DELAY);
    }
    if (path.length > 0) {
      this.highlightNode(path[path.length - 1], finalClassName);
    }
  }

  draw() {
    drawTree(this.svg, this.tree);
  }

  populateDetailsModal(values, action, baseTree) {
    this.modalBodyContent.innerHTML = "";
    let tempTree = baseTree.clone();

    values.forEach((value) => {
      const header = document.createElement("h5");
      header.className = "operation-header";
      header.textContent = `${action.charAt(0).toUpperCase() + action.slice(1)}: ${value} (Cây AVL)`;
      this.modalBodyContent.appendChild(header);

      const path = tempTree.findPath(value);
      const found = path.length > 0 && path[path.length - 1].value === value;

      const stepsContainer = document.createElement("div");
      if (path.length > 0) {
        path.forEach((node, index) => {
          const descDiv = document.createElement("div");
          descDiv.className = "step-description-only";
          let direction = "";
          if (value < node.value) {
            direction = `<b>${value} < ${node.value}</b>, đi sang trái.`;
            if (index === path.length - 1 && action === "insert" && !found) {
              direction += ` <div class="text-primary">→ Chèn vào con trái của ${node.value}.</div>`;
            }
          } else if (value > node.value) {
            direction = `<b>${value} > ${node.value}</b>, đi sang phải.`;
            if (index === path.length - 1 && action === "insert" && !found) {
              direction += ` <div class="text-primary">→ Chèn vào con phải của ${node.value}.</div>`;
            }
          } else {
            if (action === "insert") direction = `<b>${value} == ${node.value}</b>, nút đã tồn tại, không thêm.`;
            else if (action === "search") direction = `<b>${value} == ${node.value}</b>. <div class="text-primary">→ Đã tìm thấy Node ${value}, h = ${node.height}.</div>`;
            else if (action === "delete") direction = `<b>${value} == ${node.value}</b>. <div class="text-primary">→ Đã tìm thấy node ${value}, sẽ xóa nó.</div>`;
          }
          descDiv.innerHTML = `<b>Bước ${index + 1}:</b> So sánh với <b>${node.value}</b>. ${direction}`;
          stepsContainer.appendChild(descDiv);
        });
      } else if (action === "insert") {
        stepsContainer.innerHTML = "<p>Cây rỗng, nút này sẽ trở thành gốc.</p>";
      }

      if ((action === "search" || action === "delete") && !found) {
        const notFoundDiv = document.createElement("div");
        notFoundDiv.className = "step-description-only text-danger mt-2";
        notFoundDiv.innerHTML = `<b>Kết quả:</b> Không tìm thấy nút <b>${value}</b> trong cây.`;
        stepsContainer.appendChild(notFoundDiv);
      }
      this.modalBodyContent.appendChild(stepsContainer);

      if (action === "insert" && !found) {
        const { treeAfterBstInsert, unbalancedNode, caseType, bstPathNodes, treeAfterFirstRotation, firstRotationDescription } = tempTree.getInsertionDetails(value);
        const preHeader = document.createElement("h6");
        preHeader.className = "operation-header-child";
        preHeader.textContent = "1. Cây sau khi chèn (kiểu BST):";
        this.modalBodyContent.appendChild(preHeader);
        const preDiv = document.createElement("div");
        preDiv.className = "mini-vis";
        preDiv.appendChild(createMiniTreeVis(treeAfterBstInsert, bstPathNodes));
        this.modalBodyContent.appendChild(preDiv);

        if (unbalancedNode) {
          const balanceInfo = document.createElement("div");
          balanceInfo.className = "step-description-only text-danger mt-2 mb-2";
          balanceInfo.innerHTML = `→ Mất cân bằng <b>${caseType}</b> tại nút <b>${unbalancedNode.value}</b>.`;
          this.modalBodyContent.appendChild(balanceInfo);

          if (treeAfterFirstRotation) {
            const firstRotHeader = document.createElement("h6");
            firstRotHeader.className = "operation-header-child";
            firstRotHeader.textContent = `2. ${firstRotationDescription}:`;
            this.modalBodyContent.appendChild(firstRotHeader);
            const firstRotDiv = document.createElement("div");
            firstRotDiv.className = "mini-vis";
            firstRotDiv.appendChild(createMiniTreeVis(treeAfterFirstRotation, []));
            this.modalBodyContent.appendChild(firstRotDiv);

            const secondRotHeader = document.createElement("h6");
            secondRotHeader.className = "operation-header-child";
            const secondRotationType = caseType === "Left-Right" ? "phải" : "trái";
            secondRotHeader.textContent = `3. Xoay ${secondRotationType} tại ${unbalancedNode.value} để cân bằng:`;
            this.modalBodyContent.appendChild(secondRotHeader);
          } else {
            const rotHeader = document.createElement("h6");
            rotHeader.className = "operation-header-child";
            rotHeader.textContent = "2. Cây sau khi xoay và cân bằng:";
            this.modalBodyContent.appendChild(rotHeader);
          }

          const finalDiv = document.createElement("div");
          finalDiv.className = "mini-vis";
          const finalTree = tempTree.clone();
          finalTree.insert(value);
          finalDiv.appendChild(createMiniTreeVis(finalTree, []));
          this.modalBodyContent.appendChild(finalDiv);
        } else {
          const balanceInfo = document.createElement("div");
          balanceInfo.className = "step-description-only text-success mt-2 mb-2";
          balanceInfo.innerHTML = `→ Cây đã cân bằng, không cần xoay.`;
          this.modalBodyContent.appendChild(balanceInfo);
        }
      } else if (action === "delete" && found) {
        const preDeleteHeader = document.createElement("h6");
        preDeleteHeader.className = "operation-header-child";
        preDeleteHeader.textContent = "1. Cây trước khi xóa:";
        this.modalBodyContent.appendChild(preDeleteHeader);
        const preDeleteDiv = document.createElement("div");
        preDeleteDiv.className = "mini-vis";
        preDeleteDiv.appendChild(createMiniTreeVis(tempTree, path));
        this.modalBodyContent.appendChild(preDeleteDiv);

        const { balancingSteps, finalTree } = tempTree.getDeletionDetails(value);

        if (balancingSteps.length > 0) {
          balancingSteps.forEach((step, index) => {
            const stepHeader = document.createElement("h6");
            stepHeader.className = "operation-header-child";
            stepHeader.textContent = `${index + 2}. ${step.description}`;
            this.modalBodyContent.appendChild(stepHeader);
            const stepDiv = document.createElement("div");
            stepDiv.className = "mini-vis";
            stepDiv.appendChild(createMiniTreeVis(step.treeState, []));
            this.modalBodyContent.appendChild(stepDiv);
          });
          const finalHeader = document.createElement("h6");
          finalHeader.className = "operation-header-child";
          finalHeader.textContent = `${balancingSteps.length + 2}. Cây sau khi cân bằng hoàn tất:`;
          this.modalBodyContent.appendChild(finalHeader);
        } else {
          const finalHeader = document.createElement("h6");
          finalHeader.className = "operation-header-child";
          finalHeader.textContent = "2. Cây sau khi xóa (vẫn cân bằng):";
          this.modalBodyContent.appendChild(finalHeader);
        }

        const finalDiv = document.createElement("div");
        finalDiv.className = "mini-vis";
        finalDiv.appendChild(createMiniTreeVis(finalTree, []));
        this.modalBodyContent.appendChild(finalDiv);
      } else if (action === "search") {
        const visHeader = document.createElement("h6");
        visHeader.className = "operation-header-child";
        visHeader.textContent = "Đường đi tìm kiếm:";
        this.modalBodyContent.appendChild(visHeader);
        const visDiv = document.createElement("div");
        visDiv.className = "mini-vis";
        visDiv.appendChild(createMiniTreeVis(tempTree, path));
        this.modalBodyContent.appendChild(visDiv);
      }

      if (action === "insert") tempTree.insert(value);
      else if (action === "delete" && found) tempTree.delete(value);
    });
  }

  async handleInsert() {
    if (this.isAnimating) return;
    const values = this.parseInput();
    if (values.length === 0) return;

    this.lastDetails = { values, action: "insert", baseTree: this.tree.clone() };
    this.detailsBtn.disabled = false;
    this.deleteBtn.disabled = false;
    this.searchBtn.disabled = false;
    this.resetBtn.disabled = false;
    this.isAnimating = true;

    for (const v of values) {
      const path = this.tree.findPath(v);
      await this.animatePath(path, "highlighted");
      this.tree.insert(v);
      this.draw();
      await sleep(ANIMATION_DELAY * 2);
    }

    this.clearAllHighlights();
    this.isAnimating = false;
    this.valueInput.value = "";
  }

  async handleDelete() {
    if (this.isAnimating) return;
    const values = this.parseInput();
    if (values.length !== 1) return;
    const value = values[0];

    this.lastDetails = { values: [value], action: "delete", baseTree: this.tree.clone() };
    this.detailsBtn.disabled = false;
    this.isAnimating = true;

    const path = this.tree.findPath(value);
    await this.animatePath(path, "highlighted");

    this.tree.delete(value);
    this.draw();
    await sleep(ANIMATION_DELAY * 2);

    this.clearAllHighlights();
    this.isAnimating = false;
    this.valueInput.value = "";
  }

  async handleSearch() {
    if (this.isAnimating) return;
    const values = this.parseInput();
    if (values.length !== 1) return;
    const value = values[0];

    this.lastDetails = { values: [value], action: "search", baseTree: this.tree.clone() };
    this.detailsBtn.disabled = false;
    this.isAnimating = true;

    const path = this.tree.findPath(value);
    await this.animatePath(path, "highlighted");
    await sleep(ANIMATION_DELAY * 2);

    this.clearAllHighlights();
    this.isAnimating = false;
    this.valueInput.value = "";
  }

  showDetails() {
    if (this.lastDetails.baseTree) {
      this.populateDetailsModal(this.lastDetails.values, this.lastDetails.action, this.lastDetails.baseTree);
      this.detailsModal.show();
    }
  }

  reset() {
    this.tree = new AVLTree();
    this.lastDetails = { values: [], action: "", baseTree: null };
    this.valueInput.value = "";
    this.clearAllHighlights();
    this.draw();
  }
}

export { AVLHandler };
