import { NextResponse } from "next/server";

let CLIENTES: any[] = [{ id: "c1", nome: "Cliente Exemplo" }];

export async function GET() {
  return NextResponse.json(CLIENTES);
}

export async function POST(req: Request) {
  const { nome } = await req.json();
  const novo = { id: "c" + (CLIENTES.length + 1), nome };
  CLIENTES.push(novo);
  return NextResponse.json(novo);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  CLIENTES = CLIENTES.filter(c => c.id !== id);
  return NextResponse.json({ ok: true });
}
