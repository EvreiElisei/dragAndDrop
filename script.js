const selectors = {
	dragItem: "[data-js-dnd]",
	placeholders: "[data-js-placeholders]",
};

const dragItems = document.querySelectorAll(selectors.dragItem);
const placeholders = document.querySelectorAll(selectors.placeholders);
let dragItem = null;

placeholders.forEach((placeholder) => {
	placeholder.addEventListener("dragover", dragOver);
	placeholder.addEventListener("dragenter", dragEnter);
	placeholder.addEventListener("dragleave", dragLeave);
	placeholder.addEventListener("drop", dragDrop);
});

dragItems.forEach((item) => {
	item.addEventListener("dragstart", dragStart);
	item.addEventListener("dragend", dragEnd);
});

function dragStart(event) {
	dragItem = event.target.closest(selectors.dragItem);
	if (!dragItem) return;

	dragItem.classList.add("hold");
	setTimeout(() => dragItem.classList.add("hide"), 0);
}

function dragEnd() {
	if (dragItem) {
		dragItem.classList.remove("hold", "hide");
	}
	dragItem = null;
}

function dragOver(event) {
	event.preventDefault();
}

function isPlaseholder(placeholder) {
	return placeholder.target.closest(selectors.placeholders);
}

function dragEnter(event) {
	const placeholder = isPlaseholder(event);
	if (placeholder && !placeholder.contains(dragItem)) {
		placeholder.classList.add("hovered");
	}
}

function dragLeave(event) {
	const placeholder = isPlaseholder(event);
	if (placeholder) {
		placeholder.classList.remove("hovered");
	}
}

function dragDrop(event) {
	event.preventDefault();
	const targetPlaceholder = isPlaseholder(event);
	if (targetPlaceholder) {
		targetPlaceholder.classList.remove("hovered");
	}
	if (dragItem && targetPlaceholder && targetPlaceholder !== dragItem.parentElement) {
		targetPlaceholder.appendChild(dragItem);
	}
}
