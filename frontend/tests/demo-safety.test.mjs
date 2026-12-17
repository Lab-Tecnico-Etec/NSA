import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("login clearly identifies the demo and does not collect credentials", async () => {
  const login = await readFile(new URL("../src/pages/Login/Login.jsx", import.meta.url), "utf8");
  const context = await readFile(new URL("../src/context/AuthContext.jsx", import.meta.url), "utf8");

  assert.match(login, /Acesse a demonstração/);
  assert.match(login, /Nenhuma conta real é necessária/);
  assert.match(login, /não há autenticação real/i);
  assert.match(login, /Entrar na demonstração/);
  assert.doesNotMatch(login, /type="password"/);
  assert.doesNotMatch(login, /RM, CPF ou e-mail/);
  assert.match(context, /services\/mock\/mockData/);
  assert.match(context, /sessionStorage/);
});

test("prototype does not claim a server-side authorization boundary", async () => {
  const readme = await readFile(new URL("../../README.md", import.meta.url), "utf8");
  assert.match(readme, /autenticação real/i);
  assert.match(readme, /proteção de rotas é somente lógica de interface/i);
  assert.ok(readme.toLowerCase().includes("dados reais de estudantes"));
});
