import { BSTHandler } from "./bst-main.js";
import { AVLHandler } from "./avl-main.js";

document.addEventListener("DOMContentLoaded", () => {
  // --- Lấy các element trên UI một lần ---
  const bstRadio = document.getElementById("bst-radio");
  const avlRadio = document.getElementById("avl-radio");
  const treeContainer = document.getElementById("tree-container");
  const title = document.getElementById("tree-title");
  const insertBtn = document.getElementById("insert-btn");
  const deleteBtn = document.getElementById("delete-btn");
  const searchBtn = document.getElementById("search-btn");
  const detailsBtn = document.getElementById("details-btn");
  const resetBtn = document.getElementById("reset-btn");
  const detailsModalLabel = document.getElementById("detailsModalLabel");

  let currentHandler;

  // --- Khởi tạo các bộ xử lý ---
  const bstHandler = new BSTHandler(document.body);
  const avlHandler = new AVLHandler(document.body);

  function clearContainerAndRedraw() {
    treeContainer.innerHTML = '<svg id="tree-svg"></svg>';
    // Cập nhật lại tham chiếu svg cho handler vì ta vừa xóa nó
    currentHandler.svg = treeContainer.querySelector("#tree-svg");
    currentHandler.draw();
  }

  function switchHandler() {
    if (bstRadio.checked) {
      currentHandler = bstHandler;
      title.textContent = "Binary Search Tree Visualization";
      detailsModalLabel.textContent = "Details of Binary Search Tree";
    } else {
      currentHandler = avlHandler;
      title.textContent = "AVL Tree Visualization";
      detailsModalLabel.textContent = "Details of AVL Tree";
    }

    // Cập nhật trạng thái các nút dựa trên cây hiện tại
    const hasRoot = currentHandler.tree.root;
    deleteBtn.disabled = !hasRoot;
    searchBtn.disabled = !hasRoot;
    detailsBtn.disabled = !hasRoot;
    resetBtn.disabled = !hasRoot;

    clearContainerAndRedraw();
  }

  function handleReset() {
    currentHandler.reset();
    // Sau khi reset, cập nhật lại trạng thái các nút
    deleteBtn.disabled = true;
    searchBtn.disabled = true;
    detailsBtn.disabled = true;
    resetBtn.disabled = true;
  }

  // --- Gán sự kiện một lần duy nhất ---
  bstRadio.addEventListener("change", switchHandler);
  avlRadio.addEventListener("change", switchHandler);

  insertBtn.addEventListener("click", () => currentHandler.handleInsert());
  deleteBtn.addEventListener("click", () => currentHandler.handleDelete());
  searchBtn.addEventListener("click", () => currentHandler.handleSearch());
  detailsBtn.addEventListener("click", () => currentHandler.showDetails());
  resetBtn.addEventListener("click", handleReset);

  window.addEventListener("resize", () => {
    if (currentHandler && !currentHandler.isAnimating) {
      currentHandler.draw();
    }
  });

  // --- Khởi tạo lần đầu ---
  switchHandler();
});
