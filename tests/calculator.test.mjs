// Runs the real script.js against small stand-ins for the page's inputs. No packages needed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../script.js", import.meta.url), "utf8");

function loadCalculator() {
  const defaults = {
    width: "2400", height: "1600", ratioWidth: "3", ratioHeight: "2",
    preset: "custom", scale: "100", scaleValue: "", currentRatio: "",
    scaledDimensions: "", cropDimensions: "", previewFrame: "", resetScale: "",
  };
  const elements = {};
  for (const [id, value] of Object.entries(defaults)) {
    const handlers = {};
    elements[id] = {
      value, textContent: "", style: {},
      addEventListener: (type, handler) => { handlers[type] = handler; },
      fire: (type) => handlers[type](),
    };
  }
  vm.runInNewContext(source, { document: { getElementById: (id) => elements[id] } });
  const enter = (id, value, type = "input") => {
    elements[id].value = value;
    elements[id].fire(type);
  };
  return { elements, enter };
}

test("cropping 2400 x 1600 to 16:9 gives 2400 x 1350", () => {
  const { elements, enter } = loadCalculator();
  enter("preset", "16:9", "change");
  assert.equal(elements.cropDimensions.textContent, "2400 x 1350");
});

test("typing a ratio switches the preset back to Custom", () => {
  const { elements, enter } = loadCalculator();
  enter("preset", "16:9", "change");
  enter("ratioWidth", "4");
  assert.equal(elements.preset.value, "custom");
});

test("scaling a tiny image never reports 0 pixels", () => {
  const { elements, enter } = loadCalculator();
  enter("width", "4");
  enter("height", "4");
  enter("scale", "10");
  assert.equal(elements.scaledDimensions.textContent, "1 x 1");
});

test("cropping to an extreme ratio never reports 0 pixels", () => {
  const { elements, enter } = loadCalculator();
  enter("width", "100");
  enter("height", "100");
  enter("ratioWidth", "1000");
  enter("ratioHeight", "1");
  assert.equal(elements.cropDimensions.textContent, "100 x 1");
});

test("cropping to an extreme tall ratio never reports 0 pixels", () => {
  const { elements, enter } = loadCalculator();
  enter("width", "100");
  enter("height", "100");
  enter("ratioWidth", "1");
  enter("ratioHeight", "1000");
  assert.equal(elements.cropDimensions.textContent, "1 x 100");
});
