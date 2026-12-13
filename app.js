"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;

async function compute([a, b, c, d, e, f, g, h, i]) {
  validModel(b);
  const turns = d
    .split("\n")
    .filter((s) => s.trim())
    .map((line, i) => {
      const m = line.match(/^(user|assistant)\s*[:：]\s*(.+)$/);
      if (!m || !m[2].trim())
        throw Error(`第 ${i + 1} 行需要 user: 或 assistant: 和正文`);
      return { role: m[1], content: m[2] };
    });
  if (turns.at(-1)?.role !== "user") throw Error("最后一条应为 user。");
  const body = { model: b, stream: e === "开启" };
  if (a === "Responses") {
    body.input = turns;
    if (c) body.instructions = c;
  } else body.messages = c ? [{ role: "system", content: c }, ...turns] : turns;
  return [
    a === "Responses" ? "POST /v1/responses" : "POST /v1/chat/completions",
    json(body),
  ];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
