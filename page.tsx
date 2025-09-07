import { format } from 'date-fns';

// NOTE: this page is static sample data to keep the starter light.
const entries = [
  { id: 'e1', date: new Date(), account: 'Caixa', memo: 'Venda balcão', type: 'RECEITA', amount: 1500 },
  { id: 'e2', date: new Date(), account: 'Fornecedores', memo: 'Compra insumos', type: 'DESPESA', amount: 500 },
];

export default function Dashboard() {
  const receitas = entries.filter(e => e.type === 'RECEITA').reduce((s, e) => s + e.amount, 0);
  const despesas = entries.filter(e => e.type === 'DESPESA').reduce((s, e) => s + e.amount, 0);

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl shadow">
          <div className="text-sm text-neutral-500">Receitas</div>
          <div className="text-2xl font-semibold">R$ {receitas.toFixed(2)}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow">
          <div className="text-sm text-neutral-500">Despesas</div>
          <div className="text-2xl font-semibold">R$ {despesas.toFixed(2)}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow">
          <div className="text-sm text-neutral-500">Resultado</div>
          <div className={`text-2xl font-semibold ${receitas - despesas >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>R$ {(receitas - despesas).toFixed(2)}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="font-semibold">Últimos lançamentos</h2>
        </div>
        <div className="p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-neutral-500">
                <th className="py-2">Data</th>
                <th>Conta</th>
                <th>Histórico</th>
                <th className="text-right">Valor</th>
              </tr>
            </thead>
            <tbody>
              {entries.map(e => (
                <tr key={e.id} className="border-t">
                  <td className="py-2">{format(e.date, 'dd/MM/yyyy')}</td>
                  <td>{e.account}</td>
                  <td>{e.memo ?? '—'}</td>
                  <td className={`text-right ${e.type === 'DESPESA' ? 'text-red-600' : 'text-emerald-600'}`}>{e.type === 'DESPESA' ? '-' : '+'} R$ {e.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
